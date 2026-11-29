"""Render the static Main pages from the shared public catalog."""

import argparse
from datetime import date
from html import escape
import json
from pathlib import Path
import re
from urllib.parse import urlsplit

from render_public import render_public


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "source"
DEFAULT_CATALOG = ROOT.parent / "main_backend_v1" / "zoj_main" / "catalog.json"
SERVICE_IDS = {"contest", "editor", "problems"}
FEED_SCRIPT = '<script src="/assets/contests.js" defer></script>'


def template(filename, values):
    text = (SOURCE / filename).read_text(encoding="utf-8")
    return re.sub(r"\{\{(\w+)\}\}", lambda match: values[match[1]], text)


def intro_url(service_id):
    return f"/services/{service_id}/"


def service_card(service):
    service_id = service["id"]
    name = escape(service["name"])
    description = escape(service["description"])
    status = '<span class="status">준비 중</span>' if service["status"] == "in_preparation" else ""
    return f'''        <a class="service-card service-card--{service_id}" href="{intro_url(service_id)}" aria-labelledby="card-{service_id}">
          <div class="service-card-top">
            <span class="service-icon symbol symbol-{service_id}" aria-hidden="true"></span>{status}
          </div>
          <h3 id="card-{service_id}">{name}</h3>
          <p>{description}</p>
          <span class="service-card-arrow" aria-hidden="true">→</span>
        </a>'''


def history_item(item):
    day = date.fromisoformat(item["date"])
    team_count = int(item["team_count"])
    return f'''        <li>
          <time datetime="{day.isoformat()}">{day:%Y.%m.%d}</time>
          <div><h3>{escape(item['name'])}</h3><p>{escape(item['organization'])}</p></div>
          <span class="teams">{team_count}팀 참가</span>
        </li>'''


def navigation(services, current):
    links = []
    for service in services:
        service_id = service["id"]
        active = ' aria-current="page"' if service_id == current else ""
        label = escape(service["name"].removeprefix("ZOJ "))
        links.append(f'        <a href="{intro_url(service_id)}"{active}>{label}</a>')
    for path, page, label in (
        ("/notices/", "notices", "공지사항"),
        ("/judge-status/", "judge", "채점 안내"),
        ("/support/", "support", "지원 안내"),
    ):
        active = ' aria-current="page"' if page == current else ""
        links.append(f'        <a href="{path}"{active}>{label}</a>')
    return "\n".join(links)


def layout(*, services, title, description, head, body, current=None):
    return template("layout.html", {
        "title": escape(title),
        "description": escape(description),
        "head": f"  {head}" if head else "",
        "body": body.rstrip(),
        "navigation": navigation(services, current),
        "footer": "  <zoj-site-footer></zoj-site-footer>",
    })


def service_intro(service, introduction, extra):
    service_id = service["id"]
    if service["status"] == "in_preparation":
        action = '<span class="status intro-status">준비 중</span>'
    else:
        link = urlsplit(service["url"])
        if link.scheme != "https" or not link.hostname or link.username or link.password:
            raise ValueError(f"Invalid public URL for {service_id}")
        action = (
            f'<a class="button button-solid" href="{escape(service["url"])}">'
            f'{escape(service["action"])} <span aria-hidden="true">↗</span></a>'
        )
        if detail_url := introduction.get("detailUrl"):
            detail = urlsplit(detail_url)
            if detail_url != "/about/" and (detail.scheme != "https" or not detail.hostname or detail.username or detail.password):
                raise ValueError(f"Invalid introduction URL for {service_id}")
            action = (
                f'<div class="intro-actions">{action}'
                f'<a class="button intro-detail" href="{escape(detail_url)}">'
                '자세한 소개 <span aria-hidden="true">↗</span></a></div>'
            )
    preview = "".join(f"<li>{escape(step)}</li>" for step in introduction["preview"])
    return template("service.html", {
        "id": service_id,
        "name": escape(service["name"]),
        "introduction": escape(introduction["introduction"]),
        "action": action,
        "featurePreview": f'<ol class="service-flow" aria-label="주요 기능">{preview}</ol>',
        "detailsTitle": escape(introduction["detailsTitle"]),
        "features": "\n".join(
            f'        <article><h3>{escape(title)}</h3><p>{escape(detail)}</p></article>'
            for title, detail in introduction["features"]
        ),
        "extra": extra.rstrip(),
    })


def render(catalog):
    services = catalog["services"]
    if {service["id"] for service in services} != SERVICE_IDS or len(services) != len(SERVICE_IDS):
        raise ValueError("Catalog must contain the three ZOJ services")
    if any(service["status"] not in {"available", "in_preparation"} for service in services):
        raise ValueError("Invalid service status")
    contests = (SOURCE / "contests.html").read_text(encoding="utf-8").rstrip()
    history = sorted(catalog["history"], key=lambda item: item["date"], reverse=True)
    home = template("index.html", {
        "services": "\n".join(service_card(service) for service in services),
        "history": "\n".join(history_item(item) for item in history),
        "contests": contests,
    })
    pages = {"index.html": layout(
        services=services,
        title="ZOJ · Zerone Online Judge",
        description="ZOJ Contest, Editor, Problems와 공개 대회를 확인하세요.",
        head='<link rel="stylesheet" href="/assets/home-hero.css">\n  ' + FEED_SCRIPT,
        body=home,
    )}
    introductions = json.loads((SOURCE / "introductions.json").read_text(encoding="utf-8"))
    for service in services:
        service_id = service["id"]
        introduction = introductions[service_id]
        is_contest = service_id == "contest"
        pages[f"services/{service_id}/index.html"] = layout(
            services=services,
            title=f'{service["name"]} 소개 · ZOJ',
            description=introduction["introduction"],
            head=FEED_SCRIPT if is_contest else "",
            body=service_intro(service, introduction, contests if is_contest else ""),
            current=service_id,
        )
    pages.update(render_public(services, template, layout))
    pages["editor/index.html"] = pages["services/editor/index.html"]
    return pages


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--catalog", type=Path, default=DEFAULT_CATALOG)
    parser.add_argument("--check", action="store_true", help="Check that the committed pages match the catalog")
    args = parser.parse_args()
    pages = render(json.loads(args.catalog.read_text(encoding="utf-8")))
    for filename, content in pages.items():
        output = ROOT / "dist" / filename
        if args.check:
            if not output.is_file() or output.read_text(encoding="utf-8") != content:
                parser.exit(1, f"{filename} is out of date. Run python3 source/render_catalog.py.\n")
        else:
            output.parent.mkdir(exist_ok=True, parents=True)
            output.write_text(content, encoding="utf-8")


if __name__ == "__main__":
    main()
