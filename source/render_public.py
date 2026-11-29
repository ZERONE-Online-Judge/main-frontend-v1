"""Attach the original public pages to the Main document shell."""

import json


PAGES = {
    "/about/": ("ZOJ 소개", "ZOJ의 서비스와 프로그래밍 대회 운영 이력을 확인하세요.", "about"),
    "/services/editor/": ("에디터 소개", "ZOJ의 알고리즘 문제 제작과 검증을 살펴보세요.", "editor"),
    "/notices/": ("공지사항", "서비스 업데이트, 점검과 긴급 안내를 확인합니다.", "notices"),
    "/judge-status/": ("채점 안내", "채점 서버 상태와 지원 언어, 채점과 순위 계산 방식을 확인하세요.", "judge"),
    "/support/": ("지원 안내", "이용 방법, 참가 규정, 자주 묻는 질문과 문의 양식을 제공합니다.", "support"),
    "/support/guide/": ("지원 안내", "ZOJ 참가자와 운영자의 이용 방법입니다.", "support"),
    "/support/rules/": ("참가 규정", "ZOJ 대회 참가 규정을 확인하세요.", "support"),
    "/support/help/": ("자주 묻는 질문", "ZOJ 이용 중 자주 묻는 질문을 확인하세요.", "support"),
    "/support/privacy/": ("개인정보처리방침", "ZOJ 개인정보처리방침을 안내합니다.", "support"),
    "/support/contact/": ("서비스 문의", "ZOJ에 궁금한 점을 문의할 수 있습니다.", "support"),
}


def render_public(source, layout):
    rendered = json.loads((source / "legacy/prerendered.json").read_text(encoding="utf-8"))
    pages = {}
    for path, (title, description, current) in PAGES.items():
        pages[path.lstrip("/") + "index.html"] = layout(
            title=f"{title} · ZOJ",
            description=description,
            head='<script type="module" src="/assets/legacy-public.js"></script>',
            body=f'    <div id="legacy-public">{rendered[path]}</div>',
            current=current,
            legacy=True,
        )
    pages["notices/detail.html"] = pages["notices/index.html"]
    return pages
