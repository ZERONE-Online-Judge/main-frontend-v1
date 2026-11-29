# ZOJ 서비스 홈

`zoj.kr`에서 Contest와 Editor를 안내하는 정적 서비스 포털입니다. Docker 이미지는 [`dist/`](dist/)를 Nginx에서 제공하고 `/api/main/`을 Main API에 전달합니다. 전체 배포 명령은 [Main Backend](https://github.com/ZERONE-Online-Judge/main-backend-v1)에 있습니다.

```sh
python3 -m http.server 8120 --bind 0.0.0.0 --directory dist
```

서비스 링크와 운영 이력의 원본은 Main Backend의 `zoj_main/catalog.json`입니다. 두 저장소를 같은 디렉터리에 `main_frontend_v1`, `main_backend_v1` 이름으로 체크아웃하고, 원본이 바뀌면 아래 명령으로 배포용 HTML도 갱신합니다. 운영 이력은 개최일 최신순으로 정렬됩니다.

```sh
python3 source/render_catalog.py
python3 source/render_catalog.py --check
```

Problems는 공개 시점까지 준비 중으로 표시합니다. 기존 대회·로그인 주소를 이전하는 규칙은 `zoj.kr` 게이트웨이에서 관리합니다.
