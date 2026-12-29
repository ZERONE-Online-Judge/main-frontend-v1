"""Attach the original public pages to the Main document shell."""

import json
from hashlib import sha256


PAGES = {
    "/about/": ("ZOJ 소개", "대회·에디터·문제집과 코딩 테스트의 기본, ZOJ의 강점을 살펴보세요."),
    "/services/contest/": ("대회 소개", "ZOJ Contest의 운영 이력과 대회 운영, 출제·검수 기능을 확인하세요."),
    "/services/editor/": ("에디터 소개", "ZOJ의 알고리즘 문제 제작과 검증을 살펴보세요."),
    "/notices/": ("공지사항", "서비스 업데이트, 점검과 긴급 안내를 확인합니다."),
    "/support/": ("도움말", "ZOJ 서비스와 공통 계정에 관한 도움말입니다."),
    "/support/guide/": ("도움말", "ZOJ 서비스와 공통 계정에 관한 도움말입니다."),
    "/support/help/": ("자주 묻는 질문", "ZOJ 이용 중 자주 묻는 질문을 확인하세요."),
    "/support/privacy/": ("개인정보처리방침", "ZOJ 개인정보처리방침을 안내합니다."),
    "/support/contact/": ("서비스 문의", "ZOJ에 궁금한 점을 문의할 수 있습니다."),
}


def public_asset_url(source, filename):
    content = (source.parent / "dist/assets" / filename).read_bytes()
    return f"/assets/{filename}?v={sha256(content).hexdigest()[:12]}"


def render_public(source, layout):
    rendered = json.loads((source / "legacy/prerendered.json").read_text(encoding="utf-8"))
    pages = {}
    for path, (title, description) in {**PAGES, "/notices/detail.html": PAGES["/notices/"]}.items():
        filename = path.lstrip("/") + ("index.html" if path.endswith("/") else "")
        pages[filename] = layout(
            title=title,
            description=description,
            head=f'<script type="module" src="{public_asset_url(source, "legacy-public.js")}"></script>',
            body=f'    <div id="legacy-public">{rendered[path]}</div>',
            legacy=True,
        )
    return pages
