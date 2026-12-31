import { previousPrivacyPolicy } from '@/data/supportGuideContent';
import './PrivacyPolicy.css';

const retention = [
  ['계정 정보와 가입 동의 기록', '회원 탈퇴 시까지'],
  ['통합 로그인 접속·계정 활동 기록, 개발자 API 요청 및 앱 로그인 이벤트', '기록 시점부터 90일'],
  ['새 IP 확인용 해시값', '해당 IP에서 마지막으로 로그인한 날부터 365일'],
  ['로그인 세션 쿠키 / 기기 확인 쿠키', '각각 발급 후 14일 / 365일'],
  ['ZOJ의 봇 방어 진단 기록(추가 확인·차단 등)', '발생일로부터 7일'],
  ['ZOJ의 메일 발송 결과 기록', '발송 처리 완료 후 30일'],
  ['상세 이용 통계와 브라우저의 방문 식별자', '최대 395일'],
  ['대회 운영·감사 및 채점에 필요한 제출 기록과 채점 로그', '필요한 경우 서비스 운영 기간 동안'],
];

// Preserve the original five fragment links when inserting new topics.
const sections = [
  {
    id: 'privacy-1',
    title: '계정과 인증 정보',
    content: (
      <>
        <p>ZOJ는 회원 가입, 본인 인증, 통합 로그인과 필수 안내를 위해 이메일, 계정 식별자, 아이디(핸들), 표시 이름, 인증 및 동의 기록을 처리합니다. 접속 IP와 브라우저 정보는 장애 대응과 부정 이용 방지에도 사용합니다.</p>
        <p>이메일로 인증할 때는 등록한 주소로 인증번호를 보냅니다. 비밀번호를 설정하면 해시값을, 패스키를 등록하면 자격 증명 식별자와 공개 키를 저장합니다.</p>
        <p>필수 정보의 수집·이용에 동의하지 않으면 가입과 로그인이 필요한 기능을 사용할 수 없습니다. 프로필 사진 등록이나 외부 계정 연동은 선택할 수 있습니다.</p>
      </>
    ),
  },
  {
    id: 'privacy-2',
    title: '서비스별 수집 항목과 이용 목적',
    content: (
      <dl>
        <dt>문제집</dt>
        <dd>문제 번호, 제출 코드와 언어, 제출 시각, 실행 기록과 채점 결과를 처리해 채점하고 풀이 이력, 레이팅, 순위와 연속 풀이 일수를 계산합니다.</dd>
        <dt>대회</dt>
        <dd>참가자나 대회 운영자가 등록한 이름, 이메일, 팀명, 참가 유형과 역할을 이용해 초대와 공지를 보내고 참가 권한을 확인합니다. 대회 운영자는 대회 진행에 필요한 참가 정보, 제출·채점 기록과 질문·답변을 확인할 수 있습니다.</dd>
        <dt>에디터</dt>
        <dd>공동 출제와 검수를 위해 프로젝트 구성원과 권한, 작성한 지문과 파일, 테스트 데이터, 코드와 실행 결과를 저장하고 권한에 따라 구성원에게 보여 줍니다.</dd>
        <dt>커뮤니티와 알림</dt>
        <dd>게시글, 댓글, 좋아요, 신고 내용과 운영 조치 사유를 게시판 운영과 신고 처리에 사용합니다. 답글, 채점 결과, 운영 조치 등을 알리기 위해 계정별로 알림과 읽음 상태를 기록합니다.</dd>
        <dt>문의와 신청</dt>
        <dd>문의자가 입력한 이름, 이메일, 대상 서비스, 제목과 내용, 추가 문의 및 답변을 처리합니다. 대회 개최·인증 신청이나 API 사용 신청은 담당자가 신청 내용과 관련 계정 정보를 검토하고 결과를 안내합니다.</dd>
      </dl>
    ),
  },
  {
    id: 'privacy-3',
    title: '통합 로그인과 보안',
    content: (
      <>
        <p>ZOJ는 하나의 계정과 로그인 세션으로 각 서비스에서 사용자를 확인합니다. 대회 참가, 에디터 프로젝트, 관리자 기능 등은 해당 서비스에서 권한을 따로 확인합니다.</p>
        <p>로그인 시각과 결과, IP, 기기 및 브라우저 정보를 기록합니다. 새 IP인지 확인할 때는 IP를 해시한 값과 이전 로그인 기록을 비교합니다.</p>
        <p><a href="https://sso.zoj.kr/account#my-activity">내 활동</a>에서 로그인 기록과 연결된 앱을 확인하고, 기기별로 또는 한 번에 모든 기기에서 로그아웃할 수 있습니다.</p>
      </>
    ),
  },
  {
    id: 'profile',
    title: '프로필과 활동의 공개 범위',
    content: (
      <>
        <p>핸들, 프로필 사진, 배너, 상태 메시지, 공개한 소속, 문제 풀이 전적과 순위 등은 다른 이용자가 볼 수 있습니다. 대회 결과와 수상 기록은 대회와 프로필에 표시될 수 있습니다.</p>
        <p>제출 현황에 표시되는 채점 결과와 제출 코드의 공개 범위는 다릅니다. 문제집에서는 이미 제출한 코드도 공개 범위를 바꿀 수 있습니다. 채점과 대회 운영에 필요한 담당자는 권한에 따라 코드를 확인할 수 있습니다.</p>
        <p><a href="https://sso.zoj.kr/account#profile">프로필 설정</a>에서 사진, 배너, 상태 메시지와 이메일 검색 허용 여부를 변경할 수 있습니다. 게시글, 코드 등 공개하는 내용에 연락처나 비밀번호가 포함되지 않도록 주의해 주세요.</p>
      </>
    ),
  },
  {
    id: 'solved-ac',
    title: 'solved.ac 계정 연동',
    content: (
      <>
        <p>연동에 동의하면 ZOJ와 solved.ac가 계정을 연결하고 공개 문제 풀이 기록을 동기화합니다. 연동하지 않아도 ZOJ 문제를 풀 수 있습니다.</p>
        <dl>
          <dt>solved.ac에 보내는 정보</dt>
          <dd>ZOJ 아이디와 연동 식별자, 공개 문제 번호, 최고점과 사용 언어, 최초 만점 및 최근 제출 시각을 보냅니다. 0점인 시도도 포함됩니다. 이메일, 제출 코드, 비공개 문제와 대회 제출은 보내지 않습니다.</dd>
          <dt>ZOJ가 불러오는 정보</dt>
          <dd>solved.ac 계정 식별자와 핸들, 티어, 레이팅을 확인하고 전적을 표시하기 위해 클래스, 푼 문제 수, 현재·최장 스트릭 등 풀이 통계를 불러옵니다. 공개한 학교·회사 등 소속 정보는 불러오기를 끌 수 있습니다.</dd>
          <dt>프로필 사진과 배너</dt>
          <dd>처음 연동할 때나 프로필 설정에서 사진과 배너를 각각 선택해 ZOJ에 복사할 수 있습니다. 저장한 이미지는 연동을 해제해도 ZOJ 프로필에 남습니다. 프로필 설정에서 바꾸거나 기본 이미지로 초기화할 수 있습니다.</dd>
        </dl>
        <p><a href="https://sso.zoj.kr/account#solved-ac">solved.ac 연동 설정</a>에서 연결을 해제하면 해당 계정으로 로그인하는 기능과 기록 전송이 중단됩니다. ZOJ의 제출 기록과 이미 solved.ac에 전송한 기록은 남습니다. 계정 간 기록이 섞이지 않도록 기존 연동 식별자를 보관합니다.</p>
      </>
    ),
  },
  {
    id: 'developer',
    title: '외부 앱 로그인과 개발자 API',
    content: (
      <dl>
        <dt>ZOJ로 로그인</dt>
        <dd>동의 화면에 표시된 앱에 사용자 구분을 위한 앱별 고유 ID를 제공합니다. 핸들과 프로필 사진은 공유에 동의한 경우에만 제공합니다. 공유가 필수인 앱은 이를 거절하면 로그인할 수 없습니다. 이메일과 비밀번호는 앱에 제공하지 않습니다.</dd>
        <dt>앱 연결 해제</dt>
        <dd>내 활동에서 연결을 해제하면 앱의 ZOJ 접근 권한이 만료됩니다. 앱 자체의 로그인은 해당 사이트에서 종료해 주세요. 이미 제공한 정보의 보관 기간과 삭제 방법은 해당 앱의 개인정보처리방침을 확인해 주세요.</dd>
        <dt>개발자 API를 통한 조회</dt>
        <dd>외부 서비스는 허용된 범위에서 공개 프로필, 순위, 제출 현황 등을 조회할 수 있습니다. 별도 승인을 받은 앱은 solved.ac 연동 여부와 핸들, 티어, 레이팅, 순위, 공개 소속 등을 조회할 수 있습니다. 이메일 검색을 허용한 경우 해당 권한을 승인받은 앱이 정확한 이메일을 입력하면 ZOJ 핸들을 반환합니다.</dd>
        <dt>개발자 앱 관리</dt>
        <dd>앱 등록과 사용량 관리, 장애 추적을 위해 개발자 계정, 앱 이름과 아이콘, 콜백 주소, 키 발급·폐기 이력, 이용량을 관리합니다. 요청 시각, 앱과 키 식별자, IP, 접속 환경, 처리 결과와 앱 로그인 계정 등도 기록합니다.</dd>
      </dl>
    ),
  },
  {
    id: 'providers',
    title: '처리 위탁과 국외 처리',
    content: (
      <>
        <p>ZOJ는 메일 발송과 자동화된 요청 탐지에 아래 외부 서비스를 사용합니다. 이 과정에서 정보가 국외로 전송될 수 있습니다.</p>
        <dl>
          <dt>메일 발송 · Resend (Plus Five Five, Inc.)</dt>
          <dd>인증번호, 필수 공지, 문의 답변 등을 발송할 때 서버가 수신 이메일 주소, 제목, 본문과 발송 정보를 API로 전송합니다. <a href="https://resend.com/legal/privacy-policy">Resend의 방침</a>은 미국 내 처리를 안내합니다. <a href="https://resend.com/legal/dpa">데이터 처리 약정</a>에 따르면 계약 기간에 정보를 처리하며, ZOJ가 서비스 이용을 종료하면 90일 이내에 고객 데이터를 삭제합니다. 문의는 <a href="mailto:privacy@resend.com">privacy@resend.com</a>으로 보낼 수 있습니다.</dd>
          <dt>봇 방지 · Cloudflare, Inc.</dt>
          <dd>보안 확인이 필요한 화면에서 브라우저가 <a href="https://www.cloudflare.com/turnstile-privacy-policy/">Cloudflare Turnstile</a>에 IP, 브라우저 정보, TLS 연결 특성, 사이트 키와 접속한 사이트 주소를 전송합니다. <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare의 방침</a>에 따르면 미국과 유럽경제지역 등에서 정보를 처리하며, 처리 목적을 달성하고 법적 의무를 이행하는 데 필요한 기간 동안 보관합니다. 문의처는 <a href="mailto:dpo@cloudflare.com">dpo@cloudflare.com</a>입니다.</dd>
        </dl>
        <p>국외 처리 관련 문의나 거부 요청은 ZOJ 운영팀에 보낼 수 있습니다. 전송을 거부하면 이메일 인증이나 보안 확인이 필요한 기능을 사용하기 어려울 수 있습니다.</p>
      </>
    ),
  },
  {
    id: 'cookies',
    title: '쿠키와 이용 통계',
    content: (
      <>
        <p>로그인 유지와 기기 확인에는 쿠키를 사용합니다. 언어·테마 설정과 저장을 선택한 이메일 또는 아이디는 브라우저에 보관될 수 있습니다. 브라우저 설정에서 쿠키를 차단하거나 사이트 데이터를 지울 수 있습니다. 이 경우 로그인이 풀리거나 설정이 초기화될 수 있습니다.</p>
        <p>서비스 개선을 위해 방문 시각, 대회와 화면 종류, 화면을 본 시간, 기기·브라우저 구분, 유입 경로, 무작위 방문 식별자, 로그인 여부와 역할을 수집합니다. 통계용 계정 식별자는 해시 처리하며, 서비스 관리자만 통계를 열람합니다. 검색어, 인증 토큰, 제출 코드와 문의 내용은 통계에 저장하지 않습니다.</p>
        <p>브라우저에서 추적 거부(DNT) 또는 개인정보 보호 신호(GPC)를 켜면 이용 통계를 수집하지 않습니다. 로그인과 보안에 필요한 기록은 계속 처리됩니다.</p>
      </>
    ),
  },
  {
    id: 'privacy-4',
    title: '보관 기간과 파기',
    content: (
      <>
        <table aria-label="ZOJ의 개인정보 항목별 보관 기간">
          <thead>
            <tr><th scope="col">항목</th><th scope="col">보관 기간</th></tr>
          </thead>
          <tbody>
            {retention.map(([name, period]) => (
              <tr key={name}><th scope="row">{name}</th><td>{period}</td></tr>
            ))}
          </tbody>
        </table>
        <p>ZOJ는 보관 기간이 지나거나 처리 목적을 달성해 더 이상 필요하지 않은 개인정보를 지체 없이 파기합니다. 전자 기록은 복구할 수 없도록 삭제합니다. 법령에 따라 보존해야 하는 경우에는 해당 기간 동안 접근을 제한해 보관합니다.</p>
        <p>서비스별로 담당자의 접근 권한을 제한하고 인증 기록과 운영 감사 로그를 관리합니다. 반복되는 요청과 인증 실패를 감지하면 추가 확인을 요청하거나 접근을 일시적으로 제한할 수 있습니다.</p>
      </>
    ),
  },
  {
    id: 'privacy-5',
    title: '권리 행사와 문의',
    content: (
      <>
        <p>이용자와 법정대리인은 개인정보 열람, 정정·삭제, 처리정지, 동의 철회와 회원 탈퇴를 요청할 수 있습니다. ZOJ 운영팀은 본인이나 대리 권한을 확인한 뒤 처리 결과를 안내합니다. 법령에 따라 요청이 제한되는 경우에는 그 사유를 안내합니다.</p>
        <p>개인정보 관련 요청이나 불편 사항은 <a href="/support/contact/">서비스 문의</a> 또는 ZOJ 운영팀 이메일 <a href="mailto:zoj.service@gmail.com">zoj.service@gmail.com</a>로 보내 주세요. 비밀번호나 인증번호는 보내지 마세요.</p>
        <p>외부 기관의 도움이 필요하면 <a href="https://privacy.kisa.or.kr/">개인정보침해 신고센터</a>에 신고하거나 <a href="https://www.kopico.go.kr/">개인정보 분쟁조정위원회</a>에 분쟁 조정을 신청할 수 있습니다.</p>
      </>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <article className="privacy-policy" id="support-panel-privacy">
      <header id="support-content">
        <h1>개인정보처리방침</h1>
        <p>ZOJ 통합 계정과 문제집, 대회, 에디터, 커뮤니티, 개발자 플랫폼에 적용됩니다.</p>
        <p className="privacy-revision">최종 수정일 <time dateTime="2026-12-31">2026년 12월 31일</time></p>
      </header>
      <div className="privacy-body">
        <nav aria-label="개인정보처리방침 목차">
          <ol>
            {sections.map(({ id, title }) => (
              <li key={id}><a href={`#${id}`}>{title}</a></li>
            ))}
          </ol>
          <a href="#previous-policy">이전 방침 보기</a>
        </nav>
        <div>
          {sections.map(({ id, title, content }) => (
            <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-title`}>
              <h2 id={`${id}-title`}>{title}</h2>
              {content}
            </section>
          ))}
          <div id="previous-policy">
            <h2>변경 이력</h2>
            <p>2026년 12월 31일에 서비스별 처리 항목과 공개 범위, 외부 연동, 보관 기간 및 권리 행사 방법을 구체화했습니다.</p>
            <details>
              <summary>이전 개인정보처리방침</summary>
              <p>{previousPrivacyPolicy.description}</p>
              {previousPrivacyPolicy.groups.map(({ title, items }) => (
                <div key={title}>
                  <h3>{title}</h3>
                  {items.map(item => <p key={item}>{item}</p>)}
                </div>
              ))}
            </details>
          </div>
          <a className="privacy-top" href="#support-content">목차로 돌아가기 ↑</a>
        </div>
      </div>
    </article>
  );
}
