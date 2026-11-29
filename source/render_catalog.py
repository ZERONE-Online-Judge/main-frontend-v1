"""Render the static Main pages from the shared public catalog."""

import argparse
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


def navigation(current, *, mobile=False):
    paths = (
        ("/about/", "about", "ZOJ 소개"),
        ("/services/contest/", "contest", "대회 소개"),
        ("/services/editor/", "editor", "에디터 소개"),
        ("/services/problems/", "problems", "문제 소개"),
        ("https://contest.zoj.kr/contests", "contests", "대회 목록"),
        ("/notices/", "notices", "공지사항"),
        ("/judge-status/", "judge", "채점 안내"),
        ("/support/", "support", "지원 안내"),
        ("https://editor.zoj.kr/", "editor-shortcut", "에디터 바로가기"),
    )
    links = []
    for path, page, label in paths:
        classes = "zoj-header__item"
        active = ' aria-current="page"' if page == current else ""
        if page == "editor-shortcut":
            classes += " zoj-header__item--shortcut"
            label += ' <span aria-hidden="true">↗</span>'
        link = f'<a href="{path}" class="{classes}"{active}>{label}</a>'
        links.append(f"          {link}" if mobile else f"          <li>{link}</li>")
    return "\n".join(links)


def layout(*, title, description, head, body, current=None, legacy=False):
    page_styles = ['legacy-base.css', 'legacy-public.css'] if legacy else ['styles.css']
    return template("layout.html", {
        "title": escape(title),
        "description": escape(description),
        "head": f"  {head}" if head else "",
        "pageStyles": "\n".join(f'  <link rel="stylesheet" href="/assets/{style}">' for style in page_styles),
        "bodyClass": ' class="zoj-product legacy-public-page"' if legacy else "",
        "body": body.rstrip(),
        "navigation": navigation(current),
        "mobileNavigation": navigation(current, mobile=True),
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
    home = (SOURCE / "index.html").read_text(encoding="utf-8")
    pages = {"index.html": layout(
        title="ZOJ · Zerone Online Judge",
        description="ZOJ Contest, Editor, Problems와 공개 대회를 확인하세요.",
        head='<link rel="stylesheet" href="/assets/original-home.css">\n  <script type="module" src="/assets/original-home.js"></script>',
        body=home,
    )}
    introductions = json.loads((SOURCE / "introductions.json").read_text(encoding="utf-8"))
    for service in services:
        service_id = service["id"]
        if service_id == "editor":
            continue
        introduction = introductions[service_id]
        is_contest = service_id == "contest"
        pages[f"services/{service_id}/index.html"] = layout(
            title=f'{service["name"]} 소개 · ZOJ',
            description=introduction["introduction"],
            head=FEED_SCRIPT if is_contest else "",
            body=service_intro(service, introduction, contests if is_contest else ""),
            current=service_id,
        )
    pages.update(render_public(SOURCE, layout))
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
