# ZOJ 서비스 홈

`zoj.kr`에서 Contest, Editor, Problems를 안내하는 서비스 포털입니다. Docker 이미지는 [`dist/`](dist/)를 Nginx에서 제공하고 `/api/main/`을 Main API에 전달합니다. 전체 배포 명령은 [Main Backend](https://github.com/ZERONE-Online-Judge/main-backend-v1)에 있습니다.

```sh
python3 -m http.server 8120 --bind 0.0.0.0 --directory dist
```

홈과 각 서비스 소개는 정적 HTML입니다. 홈과 Contest 소개의 공개 대회 목록은 Main API의 `/api/main/v1/contests`에서 가져옵니다. 정적 미리보기나 API 장애 시에는 Contest의 전체 대회 목록으로 연결합니다.

서비스 링크와 운영 이력의 원본은 Main Backend의 `zoj_main/catalog.json`이고 각 서비스 설명은 [`source/introductions.json`](source/introductions.json)에 있습니다. 두 저장소를 같은 디렉터리에 `main_frontend_v1`, `main_backend_v1` 이름으로 체크아웃하고, 원본이 바뀌면 아래 명령으로 배포용 HTML도 갱신합니다. 운영 이력은 개최일 최신순으로 정렬됩니다.

```sh
python3 source/render_catalog.py
python3 source/render_catalog.py --check
```

Problems 소개에서 준비 중인 기능을 확인할 수 있습니다. `zoj.kr` 게이트웨이는 `/services/`를 Main으로 전달하고 기존 대회·로그인 주소의 전환 규칙을 관리합니다.
