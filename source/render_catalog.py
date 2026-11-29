"""Render the static Main page from the shared public catalog."""

import argparse
from datetime import date
from html import escape
import json
from pathlib import Path
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parent.parent
DEFAULT_CATALOG = ROOT.parent / "main_backend_v1" / "zoj_main" / "catalog.json"
ICONS = {"contest": "contest", "editor": "editor", "problems": "problems"}


def service_card(service):
    service_id = service["id"]
    icon = ICONS.get(service_id, "problems")
    name = escape(service["name"])
    description = escape(service["description"])
    if service["status"] == "in_preparation":
        return f'''      <article class="upcoming">
        <span class="service-icon symbol symbol-{icon}" aria-hidden="true"></span>
        <div>
          <h3>{name}</h3>
          <p>{description}</p>
        </div>
        <span class="status">준비 중</span>
      </article>'''
    if service["status"] != "available":
        raise ValueError(f"Invalid service status for {service_id}")
    link = urlsplit(service["url"])
    if link.scheme != "https" or not link.hostname or link.username or link.password:
        raise ValueError(f"Invalid public URL for {service_id}")
    card_class = "service-card editor" if service_id == "editor" else "service-card"
    button_class = "button-solid" if service_id == "contest" else "button-outline"
    return f'''        <article class="{card_class}">
          <span class="service-icon symbol symbol-{icon}" aria-hidden="true"></span>
          <div>
            <h3>{name}</h3>
            <p>{description}</p>
          </div>
          <a class="button {button_class}" href="{escape(service['url'])}">{escape(service['action'])}</a>
        </article>'''


def history_item(item):
    day = date.fromisoformat(item["date"])
    team_count = int(item["team_count"])
    return f'''        <li>
          <time datetime="{day.isoformat()}">{day:%Y.%m.%d}</time>
          <div><h3>{escape(item['name'])}</h3><p>{escape(item['organization'])}</p></div>
          <span class="teams">{team_count}팀 참가</span>
        </li>'''


def render(catalog):
    slots = {"available_services": [], "upcoming_services": []}
    for service in catalog["services"]:
        slot = "available_services" if service["status"] == "available" else "upcoming_services"
        slots[slot].append(service_card(service))
    history = sorted(catalog["history"], key=lambda item: item["date"], reverse=True)
    slots["history"] = [history_item(item) for item in history]
    template = (ROOT / "source" / "index.html").read_text(encoding="utf-8")
    for name, cards in slots.items():
        template = template.replace("{{" + name + "}}", "\n".join(cards))
    return template


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--catalog", type=Path, default=DEFAULT_CATALOG)
    parser.add_argument("--check", action="store_true", help="Check that the committed page matches the catalog")
    args = parser.parse_args()
    output = ROOT / "dist" / "index.html"
    rendered = render(json.loads(args.catalog.read_text(encoding="utf-8")))
    if args.check:
        if output.read_text(encoding="utf-8") != rendered:
            parser.exit(1, "The homepage is out of date. Run python3 source/render_catalog.py.\n")
    else:
        output.write_text(rendered, encoding="utf-8")


if __name__ == "__main__":
    main()
