# ZOJ 공통 웹 디자인

공통 헤더 메뉴와 계정 버튼은 통합 로그인 저장소의 `zoj_sso/static/zoj-shared/v15/`에서 관리합니다. `python3 tools/sync_site_ui.py --header-only`로 각 프런트엔드에 반영하고 홈에서 `python3 source/render_catalog.py`를 실행합니다. 로고는 항상 `https://zoj.kr/`로 이동합니다. 모바일 메뉴 상단은 각 서비스의 홈으로 연결하며, 서비스별 기능은 데스크톱과 같은 목록에서 분류합니다.

그 밖의 공통 자산의 원본은 `dist/assets/zoj-shared/`에 있습니다. 헤더 스타일시트는 `v6/`에 있으며, 서비스 링크와 디자인 토큰은 `v5/`에 있습니다. 각 서비스는 `public/assets/zoj-shared/`에 같은 버전의 파일을 포함합니다. 브라우저는 현재 접속한 서비스에서 파일을 내려받습니다.

```sh
python3 source/sync_shared_brand.py /path/to/contest /path/to/editor /path/to/problems
python3 source/sync_shared_brand.py --check /path/to/contest /path/to/editor /path/to/problems
```

공통 헤더에 서비스 이동 메뉴를 둘 때는 `zoj-site-header.css`와 모듈 `zoj-service-links.js`를 로드하고 헤더의 버튼 영역에 `<zoj-service-links product="home">`을 삽입합니다. 대회는 `contest`, 에디터는 `editor`를 사용합니다.

관리자 바로가기는 `v15/zoj-admin-shortcut.js`의 `<zoj-admin-shortcut hidden>`을 사용합니다. 홈의 세션 응답과 대회·에디터의 공통 SSO 세션은 `can_access_admin`으로 통합 관리자의 접근 권한을 확인합니다. 대회 내부 역할과 별개이며, 실제 접근 권한은 Admin API에서도 확인합니다. 바로가기는 서비스 메뉴와 계정 사이에 배치하고 공유 헤더의 모바일 크기 규칙을 따릅니다.

로그인·내 정보는 `v15/zoj-header-account.js`와 `<zoj-header-account>`로 표시합니다. `signed-in`이면 드롭다운을 열고 `href`는 그 안의 수정하기에 연결합니다. 로그아웃 상태인 `signed-out`에서는 `href`가 로그인 링크입니다. 프로필은 `v11/zoj-avatar.js`의 공통 렌더러를 사용하며 SSO가 전처리한 `avatar_url` 사진, 이모지, 아이디 첫 글자 순으로 표시합니다. 이미지를 불러오지 못하면 이모지나 첫 글자로 돌아갑니다. `zoj-avatar` 요소는 `avatar-url`, `emoji`, `handle`, `email` 속성을 지원합니다. 프로필과 관리자 바로가기는 같은 계정의 진행 중인 세션 조회를 공유합니다.

Main의 `/api/main/v1/session`은 SSO의 `/api/header-session`에서 로그인 여부와 로그인한 본인의 아이디·이메일·프로필 이모지·사진 주소를 읽습니다. 대회와 에디터는 `profile-url`로 같은 정보를 읽고 `zoj-account-logout` 이벤트에서 기존 서비스 로그아웃 흐름을 실행합니다. 이 SSO 경로를 지원하는 릴리스를 먼저 배포합니다.

`zoj-handle-enrollment.js`와 `zoj-handle-enrollment.css`는 아이디 등록이 필요한 기존 세션을 위한 공통 모달입니다. 서비스별 `client`와 설정된 `sso-origin`을 전달합니다. SSO의 등록 화면에서 중복 검사와 최종 확인을 진행하고, 완료 이벤트 `zoj:handle-enrolled`를 받으면 현재 페이지에서 세션을 다시 읽습니다. 공통 파일 두 개를 같은 버전으로 홈·대회·에디터·문제집·관리자에 적용합니다.

공통 푸터의 서비스 바로가기는 통합 로그인 저장소의 `zoj_sso/static/zoj-shared/v13/zoj-site-footer.js`에서 관리합니다. `python3 tools/sync_site_ui.py --footer-only`로 푸터 파일과 캐시 버전을 동기화한 뒤 홈에서 `python3 source/render_catalog.py`를 실행합니다. `<zoj-site-footer>`의 `product` 속성은 `home`, `contest`, `editor`, `problems`, `admin` 중 하나로 지정합니다. 통합 로그인 단독 화면의 링크는 `zoj_sso/static/login.html`에 있습니다.

각 홈에서 `zoj-public-notices.js`를 로드하고 `<zoj-public-notices>`를 삽입합니다. 같은 출처의 `GET /api/public/service-notices`로 공개 목록을 읽으며, 목록과 본문 링크는 Main으로 연결합니다. 에디터와 문제집은 이 읽기 경로만 Main의 공통 피드에 프록시합니다.

메인 홈은 `v16/zoj-public-notices.js`를 사용합니다. `list-only`로 공통 제목을 숨기고 홈의 대회 이력과 동일한 제목, 목록, 날짜 스타일을 적용합니다. 기존 서비스의 v5 공지 영역은 그대로 유지합니다.

서비스별 문의 화면은 `v10/zoj-contact-form.js`를 로드한 뒤 `<zoj-contact-form>`으로 표시합니다. 문의할 서비스는 필수이며 기존 `?service=` 링크에서 지정한 값만 미리 선택합니다. 접수는 공통 SSO의 `/api/public/contact-inquiries`에서 처리합니다. 프런트엔드 자동 갱신을 사용하는 화면은 `zoj:contact-state`의 작성 및 전송 상태를 활용합니다.

페이지 바깥에 공통 Hero와 제목을 둘 때는 문의 요소에 `heading-hidden`을 지정해 중복 제목을 숨깁니다. 폼에는 접근 가능한 이름이 유지됩니다. 외부 콘텐츠 영역에 맞추려면 `--zoj-contact-padding: 0`을 사용하고 `--zoj-contact-max-width`로 폼의 최대 너비를 조정합니다. 기본 최대 너비는 `48rem`입니다. v8 자산은 기존 화면의 호환성을 위해 보존합니다.

참가 대회 알림은 `v9/zoj-contest-reminder.js`와 스타일시트를 홈·대회·에디터·문제집·관리자에 배포하고, 실제 헤더의 마지막 자식으로 `<zoj-contest-reminder hidden>`을 넣어 표시합니다. 동일한 버전만 복사하려면 동기화 명령에 `--version v9`를 붙입니다. Contest API의 `/api/public/contest-reminders`가 SSO 세션으로 참가 여부를 확인합니다. Contest 헤더는 `product="contest"`로 자체 API를 사용하고 `current-contest-id`로 현재 열고 있는 대회만 숨깁니다. 공통 계정 표시가 없는 화면은 `viewer-state`로 로그인 변경을 전달합니다.

배경색과 강조색 등 공통 토큰은 `zoj-brand-tokens.css`에서 제공합니다. 공유 자산을 수정하는 릴리스에서는 브라우저 캐시를 위해 버전 디렉터리와 호출 경로를 함께 올립니다.
