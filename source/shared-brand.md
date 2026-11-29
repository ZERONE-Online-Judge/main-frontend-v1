# ZOJ 공통 웹 디자인

공통 헤더, 서비스 링크, 푸터와 디자인 토큰의 원본은 `dist/assets/zoj-shared/v3/`에 있습니다. Main에서는 원본을 바로 제공하며, 각 서비스는 `public/assets/zoj-shared/v3/`의 사본을 빌드에 포함합니다. 사용자 브라우저는 현재 접속한 서비스에서 파일을 내려받습니다.

```sh
python3 source/sync_shared_brand.py /path/to/contest /path/to/editor /path/to/problems
python3 source/sync_shared_brand.py --check /path/to/contest /path/to/editor /path/to/problems
```

공통 헤더에 서비스 이동 메뉴를 둘 때는 `zoj-site-header.css`와 모듈 `zoj-service-links.js`를 로드하고 헤더의 버튼 영역에 `<zoj-service-links product="home">`을 삽입합니다. 대회는 `contest`, 에디터는 `editor`를 사용합니다.

공통 푸터는 모듈 `/assets/zoj-shared/v3/zoj-site-footer.js`를 로드한 페이지에 `<zoj-site-footer>`로 삽입합니다. 두 컴포넌트의 서비스 이름과 주소는 같은 디렉터리의 `zoj-service-destinations.js`에서 관리합니다. 페이지 테마에 공통 배경색, 강조색, 테두리와 너비를 쓸 때는 같은 경로의 `zoj-brand-tokens.css`를 추가합니다. 공유 자산을 수정하는 릴리스에서는 브라우저 캐시를 위해 버전 디렉터리와 문서·태그의 호출 경로를 함께 올립니다.
