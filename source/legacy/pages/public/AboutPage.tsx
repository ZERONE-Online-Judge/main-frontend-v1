import InterfaceIcon from '@/components/common/InterfaceIcon';
import PublicHero from '@/components/common/PublicHero';
import CodingTestIntroduction from '@/components/public/CodingTestIntroduction';
import ExperienceStory, { type Story } from '@/components/public/ExperienceStory';
import { useAboutReveal } from './useAboutReveal';
import './AboutPage.css';

const services = [
  {
    name: '대회',
    description: '프로그래밍 대회에 참가하거나 대회를 열고, 코드 제출과 자동 채점, 스코어보드를 이용합니다.',
    href: '/services/contest/',
  },
  {
    name: '에디터',
    description: '문제 지문과 테스트케이스를 만들고, 여러 풀이를 실행해 문제와 채점 자료를 검증합니다.',
    href: '/services/editor/',
  },
  {
    name: '문제집',
    description: '공개 문제를 풀고 관심 있는 문제를 문제셋으로 모아 연습하는 공간을 준비하고 있습니다.',
    href: '/services/problems/',
    status: '준비 중',
  },
];

const strengths: Story[] = [
  {
    title: '만든 문제를 대회에 그대로',
    description: '에디터에서 지문, 테스트케이스, 채점 파일을 한 문제로 관리하고 실제 채점기로 검증합니다. 검증한 문제는 운영 권한을 가진 대회에 등록해 참가자 제출을 채점할 때 이어 쓸 수 있습니다.',
    previewTitle: '문제를 준비해 대회에 반영하기',
    steps: [
      { title: '작성', detail: '지문, 예제, 생성기와 입력 검증기를 한곳에서 관리', icon: 'code' },
      { title: '검증', detail: '정답 풀이와 오답 후보를 실행해 기대한 판정과 비교', icon: 'check' },
      { title: '대회 등록', detail: '검증한 문제 자료를 권한이 있는 대회에 전달', icon: 'arrowUpRight' },
    ],
    links: [{ href: '/services/editor/', label: '에디터 소개' }],
  },
  {
    title: '대회 방식에 맞춘 운영과 결과 발표',
    description: '대회마다 참가 부문과 팀 구성, 운영진의 역할을 정할 수 있습니다. 해결 수와 페널티를 따지는 ICPC 방식, 서브태스크별로 부분 점수를 받는 IOI 방식에 모두 대응합니다.',
    previewTitle: '운영진이 정하는 대회 규칙',
    steps: [
      { title: '참가와 역할', detail: '부문과 팀을 나누고 운영·출제·검수에 필요한 권한 배정', icon: 'people' },
      { title: '채점과 점수', detail: '대회 규칙에 맞춰 해결 문제와 페널티 또는 부분 점수를 집계', icon: 'list' },
      { title: '스코어보드', detail: '프리즈 시각과 순위 공개 방식을 선택', icon: 'clock' },
    ],
    links: [{ href: '/services/contest/', label: '대회 소개' }],
  },
  {
    title: '계정과 문제 자료를 이어서 사용',
    description: '하나의 ZOJ 계정으로 대회와 에디터에 접속합니다. 에디터에서는 Polygon 패키지를 가져오거나 내보내 문제 자료를 다른 환경에서도 활용할 수 있습니다.',
    previewTitle: '서비스와 작업 환경 간 이동',
    steps: [
      { title: '통합 로그인', detail: '같은 계정과 프로필로 대회와 에디터를 이용', icon: 'people' },
      { title: '문제 자료 호환', detail: 'Polygon 패키지를 가져오고 내보내 기존 출제 자료를 활용', icon: 'exchange' },
    ],
  },
];

export default function AboutPage() {
  const root = useAboutReveal();

  return (
    <div className="public-experience about-page" ref={root}>
      <PublicHero className="about-hero">
        <div className="experience-hero-grid">
          <div className="experience-hero-copy">
            <p className="experience-eyebrow">ZERONE ONLINE JUDGE</p>
            <h1>ZOJ 소개</h1>
            <p className="experience-lead">
              알고리즘 문제를 만들고 검증하며, 프로그래밍 대회를 열거나 참가할 수 있는 플랫폼입니다.
              일상적으로 문제를 풀고 연습할 수 있는 문제집도 준비하고 있습니다.
            </p>
            <div className="experience-actions">
              <a className="experience-button is-lime" href="#about-coding-tests">
                코딩 테스트란? <InterfaceIcon name="arrowDown" />
              </a>
            </div>
          </div>
          <nav className="about-service-overview" aria-label="ZOJ 서비스 소개">
            {services.map(({ name, description, href, status }) => (
              <a href={href} key={name}>
                <div>
                  <h2>{name}{status && <span>{status}</span>}</h2>
                  <p>{description}</p>
                </div>
                <InterfaceIcon name="arrowRight" />
              </a>
            ))}
          </nav>
        </div>
      </PublicHero>

      <CodingTestIntroduction />

      <section className="about-section about-strengths" id="about-strengths" aria-labelledby="about-strengths-heading">
        <div className="about-container">
          <div className="about-section-heading" data-reveal>
            <div>
              <h2 id="about-strengths-heading">ZOJ의 강점</h2>
              <p>출제, 검수, 채점과 대회 운영이 이어지는 방식을 살펴보세요.</p>
            </div>
          </div>
          <div className="experience-stories">
            {strengths.map((story, index) => (
              <ExperienceStory story={story} reversed={index % 2 === 1} key={story.title} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
