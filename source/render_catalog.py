"""Render the static Main pages from the shared public catalog."""

import argparse
from html import escape
import json
from pathlib import Path
import re
from urllib.parse import urlsplit

from render_public import public_asset_url, render_public


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "source"
DEFAULT_CATALOG = ROOT.parent / "main_backend_v1" / "zoj_main" / "catalog.json"
SERVICE_IDS = {"contest", "editor", "problems"}


def template(filename, values):
    text = (SOURCE / filename).read_text(encoding="utf-8")
    return re.sub(r"\{\{(\w+)\}\}", lambda match: values[match[1]], text)


def navigation(current, *, mobile=False):
    paths = (
        ("/about/", "about", "ZOJ 소개"),
        ("/services/contest/", "contest", "대회 소개"),
        ("/services/editor/", "editor", "에디터 소개"),
        ("/services/problems/", "problems", "문제집 소개"),
        ("/notices/", "notices", "공지사항"),
        ("/support/help/", "help", "도움말"),
        ("/support/contact/", "contact", "문의"),
        ("/support/privacy/", "privacy", "개인정보처리방침"),
    )
    links = []
    for path, page, label in paths:
        active = ' aria-current="page"' if page == current else ""
        link = f'<a href="{path}" class="zoj-header__item"{active}>{label}</a>'
        links.append(f"          {link}" if mobile else f"          <li>{link}</li>")
    return "\n".join(links)


def layout(*, title, description, head, body, current=None, legacy=False):
    page_styles = ['legacy-base.css', 'legacy-public.css'] if legacy else ['styles.css']
    stylesheet_urls = [
        public_asset_url(SOURCE, style) if style == 'legacy-public.css' else f'/assets/{style}'
        for style in page_styles
    ]
    return template("layout.html", {
        "title": escape(f"ZOJ Home | {title}" if title else "ZOJ Home"),
        "description": escape(description),
        "head": f"  {head}" if head else "",
        "pageStyles": "\n".join(f'  <link rel="stylesheet" href="{url}">' for url in stylesheet_urls),
        "bodyClass": ' class="zoj-product legacy-public-page"' if legacy else "",
        "body": body.rstrip(),
        "navigation": navigation(current),
        "mobileNavigation": navigation(current, mobile=True),
        "footer": '  <zoj-site-footer product="home"></zoj-site-footer>',
    })


def service_intro(service, introduction):
    if service["id"] == "problems" and service["status"] == "in_preparation":
        service = dict(service, status="available", url="https://problems.zoj.kr/problems", action="문제 풀기")
    if service["id"] == "problems" and service["status"] == "in_preparation":
        service = dict(service, status="available", url="https://problems.zoj.kr/problems", action="문제 풀기")
    if service["status"] == "in_preparation":
        action = '<span class="hub-intro-status">준비 중</span>'
    else:
        link = urlsplit(service["url"])
        if link.scheme != "https" or not link.hostname or link.username or link.password:
            raise ValueError(f'Invalid public URL for {service["id"]}')
        action = (
            f'<a class="experience-button is-lime" href="{escape(service["url"])}">'
            f'{escape(service["action"])} <span aria-hidden="true">↗</span></a>'
        )
    preview = "\n".join(
        f'                <li><strong>{escape(title)}</strong><p>{escape(detail)}</p></li>'
        for title, detail in introduction["preview"]
    )
    sections = []
    for section in introduction["sections"]:
        heading = escape(section["id"] + "-heading")
        cards = "\n".join(
            f'          <article><h3>{escape(title)}</h3><p>{escape(detail)}</p></article>'
            for title, detail in section["features"]
        )
        sections.append(
            f'      <section class="experience-container experience-section hub-intro-section" '
            f'id="{escape(section["id"])}" aria-labelledby="{heading}">\n'
            f'        <div class="experience-section-heading">\n'
            f'          <h2 id="{heading}">{escape(section["title"])}</h2>\n'
            f'          <p>{escape(section["description"])}</p>\n'
            f'        </div>\n'
            f'        <div class="hub-intro-features">\n{cards}\n        </div>\n'
            f'      </section>'
        )
    return template("service.html", {
        "brand": escape(service["name"].upper()),
        "title": escape(introduction["title"]),
        "introduction": escape(introduction["introduction"]),
        "action": action,
        "featurePreview": preview,
        "sections": "\n".join(sections),
    })


def render(catalog):
    services = catalog["services"]
    if {service["id"] for service in services} != SERVICE_IDS or len(services) != len(SERVICE_IDS):
        raise ValueError("Catalog must contain the three ZOJ services")
    if any(service["status"] not in {"available", "in_preparation"} for service in services):
        raise ValueError("Invalid service status")
    home = (SOURCE / "index.html").read_text(encoding="utf-8")
    pages = {"index.html": layout(
        title=None,
        description="대회, 에디터와 문제집을 둘러보고 공통 공지사항을 확인하세요.",
        head='<link rel="stylesheet" href="/assets/original-home.css?v=13">\n  <script type="module" src="/assets/original-home.js?v=13"></script>\n  <script type="module" src="/assets/zoj-shared/v5/zoj-public-notices.js"></script>',
        body=home,
    )}
    introductions = json.loads((SOURCE / "introductions.json").read_text(encoding="utf-8"))
    for service in services:
        service_id = service["id"]
        if service_id in {"contest", "editor"}:
            continue
        introduction = introductions[service_id]
        pages[f"services/{service_id}/index.html"] = layout(
            title=introduction["title"],
            description=introduction["introduction"],
            head='<link rel="stylesheet" href="/assets/service-introduction.css">',
            body=service_intro(service, introduction),
            current=service_id,
            legacy=True,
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
