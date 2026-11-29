# ZOJ 서비스 홈

`zoj.kr`에서 Contest, Editor, Problems를 안내하는 서비스 포털입니다. Docker 이미지는 [`dist/`](dist/)를 Nginx에서 제공하고 `/api/main/`을 Main API에 전달합니다. 전체 배포 명령은 [Main Backend](https://github.com/ZERONE-Online-Judge/main-backend-v1)에 있습니다.

```sh
python3 -m http.server 8120 --bind 0.0.0.0 --directory dist
```

홈과 공개 페이지를 빌드 시 HTML로 미리 렌더링합니다. 브라우저에서는 이스터에그, 공통 공지와 공지 검색, 문의 양식을 연결합니다. 대회 목록, 채점 안내와 대회 지원 페이지는 대회 서비스에서 제공합니다.

서비스 카탈로그의 원본은 Main Backend의 `zoj_main/catalog.json`입니다. 공개 페이지는 [`source/legacy/`](source/legacy/)에서 관리합니다. 대회 소개의 운영 이력을 추가할 때는 `source/legacy/data/operatingHistory.ts`에 확인된 대회 기록을 넣어 같은 타임라인과 지표 순서를 사용합니다. 두 저장소를 같은 디렉터리에 `main_frontend_v1`, `main_backend_v1` 이름으로 체크아웃하고, 원본이 바뀌면 아래 명령으로 배포용 HTML도 갱신합니다.

```sh
npm ci
npm run build:home
npm run build:public
python3 source/render_catalog.py
python3 source/render_catalog.py --check
```

기존 홈·ZOJ 소개·에디터 소개·공지사항·채점 안내·지원 안내 컴포넌트와 스타일의 출처는 Contest 프론트엔드 커밋 `5e3446d`입니다. Pretendard v1.3.9와 라이선스는 `dist/assets/fonts/`에 함께 둡니다. 서비스 헤더와 푸터를 수정할 때는 [공통 웹 디자인](source/shared-brand.md)을 참고합니다.

문제집 소개에서 준비 중인 기능을 확인할 수 있습니다. `zoj.kr`의 기존 `/judge-status/` 주소는 `contest.zoj.kr/judge-status`로 연결됩니다. 홈·대회·에디터의 공통 관리자 바로가기는 SSO 세션이 서비스 마스터 권한을 확인할 때 표시합니다. 대시보드의 접근 권한은 Admin API에서 확인합니다.

Nginx는 `/notices/<id>/`에 공지 상세 페이지를 제공합니다. Python 정적 미리보기에서는 해당 레이아웃을 `/notices/detail.html?id=<id>`로 열 수 있습니다. API를 연결한 미리보기에서 공지 목록을 확인할 수 있습니다.
