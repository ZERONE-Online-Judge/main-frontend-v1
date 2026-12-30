"""Render the static Main pages from the shared public catalog."""

import argparse
from functools import cache
from html import escape
import json
from pathlib import Path
import re

from render_public import public_asset_url, render_public


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "source"
DEFAULT_CATALOG = ROOT.parent / "main_backend_v1" / "zoj_main" / "catalog.json"
SERVICE_IDS = {"contest", "editor", "problems"}


def template(filename, values):
    text = (SOURCE / filename).read_text(encoding="utf-8")
    return re.sub(r"\{\{(\w+)\}\}", lambda match: values[match[1]], text)


@cache
def navigation_bootstrap():
    # Register the shared element before the parser reaches the static header.
    asset = ROOT / "dist/assets/zoj-shared/v15/zoj-navigation.js"
    script = asset.read_text(encoding="utf-8").strip()
    if "</script" in script.lower():
        raise ValueError("Navigation asset contains a script closing tag")
    return f'<script data-source="/assets/zoj-shared/v15/zoj-navigation.js">\n(() => {{\n"use strict";\n{script}\n}})();\n</script>'


def layout(*, title, description, head, body, legacy=False):
    page_styles = ['legacy-base.css', 'legacy-public.css'] if legacy else ['styles.css']
    stylesheet_urls = [
        public_asset_url(SOURCE, style)
        for style in page_styles
    ]
    return template("layout.html", {
        "title": escape(f"ZOJ Home | {title}" if title else "ZOJ Home"),
        "description": escape(description),
        "head": f"  {head}" if head else "",
        "pageStyles": "\n".join(f'  <link rel="stylesheet" href="{url}">' for url in stylesheet_urls),
        "bodyClass": ' class="zoj-product legacy-public-page"' if legacy else "",
        "body": body.rstrip(),
        "navigationBootstrap": navigation_bootstrap(),
        "localeScript": public_asset_url(SOURCE, "page-locale.js"),
        "sessionScript": public_asset_url(SOURCE, "site-session.js"),
        "navigationStyles": public_asset_url(SOURCE, "zoj-shared/v15/zoj-navigation.css"),
        "footer": '  <zoj-site-footer product="home"></zoj-site-footer>',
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
        head=(f'<link rel="stylesheet" href="{public_asset_url(SOURCE, "original-home.css")}">\n'
              f'  <script type="module" src="{public_asset_url(SOURCE, "original-home.js")}"></script>\n'
              f'  <script type="module" src="{public_asset_url(SOURCE, "zoj-shared/v16/zoj-public-notices.js")}"></script>'),
        body=home,
    )}
    pages.update(render_public(SOURCE, layout))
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
