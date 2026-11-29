"""Render the shared ZOJ introduction, help and public information pages."""

from datetime import date
from html import escape
import json
from pathlib import Path


SOURCE = Path(__file__).resolve().parent
PUBLIC_STYLES = '<link rel="stylesheet" href="/assets/public-pages.css">'
PUBLIC_SCRIPT = '<script type="module" src="/assets/public-pages.js"></script>'
CONTEST = "https://contest.zoj.kr"


def read_json(filename):
    return json.loads((SOURCE / filename).read_text(encoding="utf-8"))


def about_history():
    records = sorted(read_json("operating-history.json"), key=lambda item: item["date"], reverse=True)
    items = []
    for item in records:
        day = date.fromisoformat(item["date"])
        metrics = (
            ("운영 시간", f"{item['hours']}시간"),
            ("참가팀", f"{item['teams']}팀"),
            ("참가자", f"{item['participants']}명"),
            ("문제", f"{item['problems']}개"),
            ("테스트케이스", f"{item['testCases']}개"),
            (item["submissionScope"], f"{item['submissions']}건"),
        )
        stats = "".join(f"<div><dt>{escape(label)}</dt><dd>{escape(value)}</dd></div>" for label, value in metrics)
        items.append(f'''
        <li id="{escape(item['id'])}">
          <time datetime="{day.isoformat()}">{day:%Y.%m.%d}</time>
          <div class="public-history-entry">
            <h3>{escape(item['title'])}</h3>
            <p>{escape(item['name'])}</p>
            <p class="public-meta">{escape(item['organization'])}</p>
            <dl>{stats}</dl>
          </div>
        </li>''')
    return "\n".join(items)


def support_path(tab):
    return "/support/" if tab == "guide" else f"/support/{tab}/"


def support_group(tab, index, group):
    items = "".join(f"<li>{escape(item)}</li>" for item in group["items"])
    title = escape(group["title"])
    if tab == "help":
        return f"<details><summary>{title}</summary><ul>{items}</ul></details>"
    return f'<section class="public-card" id="{tab}-{index}"><h3>{title}</h3><ul>{items}</ul></section>'


def support_body(section, sections, operators):
    tab = section["id"]
    tabs = []
    for item in sections:
        current = ' aria-current="page"' if item["id"] == tab else ""
        tabs.append(f'<a href="{support_path(item["id"])}"{current}>{escape(item["label"])}</a>')

    content = "".join(
        support_group(tab, index, group)
        for index, group in enumerate(section["groups"], start=1)
    )
    if tab == "guide":
        operator_steps = "".join(
            f"<li><strong>{escape(step['title'])}</strong><p>{escape(step['description'])}</p></li>"
            for step in operators
        )
        content = f'''
        <section class="public-card public-service-help">
          <h3>서비스별 시작하기</h3>
          <div class="public-page-links">
            <a href="{CONTEST}/contests">대회 목록 <span aria-hidden="true">↗</span></a>
            <a href="/services/editor/">문제 제작 안내</a>
            <a href="https://sso.zoj.kr/account">ZOJ 계정 관리 <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        {content}
        <section class="public-card" id="operator-guide">
          <h3>대회 운영 안내</h3>
          <ol class="public-operator-steps">{operator_steps}</ol>
          <a class="text-link" href="/support/contact/">대회 개설 문의</a>
        </section>'''
    elif tab == "rules":
        content += f'<a class="text-link" href="{CONTEST}/support/rules">Contest 참가 규정 <span aria-hidden="true">↗</span></a>'
    elif tab == "help":
        content = f'<div class="public-accordion public-card">{content}</div><a class="text-link" href="/judge-status/">채점 안내</a>'
    elif tab == "privacy":
        toc = "".join(
            f'<a href="#privacy-{index}">{escape(group["title"])}</a>'
            for index, group in enumerate(section["groups"], start=1)
        )
        content = f'<nav class="public-page-links" aria-label="개인정보처리방침 목차">{toc}</nav>{content}'
    elif tab == "contact":
        content = (SOURCE / "contact.html").read_text(encoding="utf-8")
    return {
        "tabs": "".join(tabs),
        "title": escape(section["title"]),
        "description": escape(section["description"]),
        "content": content.strip(),
    }


def judge_values():
    content = read_json("judge-content.json")
    languages = "".join(
        f"<tr><th scope=\"row\">{escape(lang['name'])}</th><td>{escape(lang['version'])}</td><td>{escape(lang['execution'])}</td></tr>"
        for lang in content["languages"]
    )
    verdicts = []
    for verdict in content["verdicts"]:
        illustration = "\n".join(
            line["text"].strip() if isinstance(line, dict) else line for line in verdict["visual"]
        )
        verdicts.append(f'''
          <details>
            <summary><span class="verdict-short">{escape(verdict['short'])}</span> {escape(verdict['title'])}</summary>
            <p>{escape(verdict['description'])}</p>
            <p>{escape(verdict['next'])}</p>
            <pre>{escape(illustration)}</pre>
          </details>''')
    return {
        "languages": languages,
        "verdicts": "".join(verdicts),
    }


def render_public(services, template, layout):
    pages = {}
    def add(path, title, description, filename, values=None, script=False, current=None):
        head = PUBLIC_STYLES + ("\n  " + PUBLIC_SCRIPT if script else "")
        if filename == "judge.html":
            head += '\n  <script type="module" src="/assets/judge-benchmarks.js"></script>'
        pages[path] = layout(
            services=services,
            title=f"{title} · ZOJ",
            description=description,
            head=head,
            body=template(filename, values or {}),
            current=current,
        )

    add("about/index.html", "ZOJ 소개", "ZOJ의 서비스와 프로그래밍 대회 운영 이력을 확인하세요.", "about.html", {"history": about_history()})
    support = read_json("support-content.json")
    for section in support["supportSections"]:
        path = support_path(section["id"]) + "index.html"
        add(path.removeprefix("/"), section["title"], section["description"], "support.html",
            support_body(section, support["supportSections"], support["operatorGuideSteps"]), script=True, current="support")
    pages["support/guide/index.html"] = pages["support/index.html"]
    add("notices/index.html", "공지사항", "ZOJ 서비스 업데이트와 점검, 긴급 안내입니다.", "notices.html", script=True, current="notices")
    add("notices/detail.html", "공지사항", "ZOJ 공지사항 상세입니다.", "notice-detail.html", script=True, current="notices")
    add("judge-status/index.html", "채점 안내", "채점 서버 상태와 지원 언어, 채점과 순위 계산 방식을 확인하세요.", "judge.html", judge_values(), script=True, current="judge")
    return pages
