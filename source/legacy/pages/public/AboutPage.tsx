import InterfaceIcon from '@/components/common/InterfaceIcon';
import PublicHero from '@/components/common/PublicHero';
import CodingTestIntroduction from '@/components/public/CodingTestIntroduction';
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

const strengths = [
  {
    title: '만든 문제를 대회에 바로 활용',
    description: 'Editor에서 검증한 지문, 테스트케이스, 채점 파일을 패키지로 묶어 Contest에 등록할 수 있습니다. 출제부터 대회 진행까지 같은 문제 자료를 이어서 사용합니다.',
  },
  {
    title: '대회 방식에 맞춘 운영과 결과 발표',
    description: '참가팀과 운영 권한을 설정하고, ICPC 방식이나 서브태스크 점수제로 채점합니다. 스코어보드 프리즈와 순위 공개를 대회 진행에 맞게 운영할 수 있습니다.',
  },
  {
    title: '통합 계정과 호환되는 문제 자료',
    description: '하나의 ZOJ 계정으로 대회와 에디터를 이용합니다. Editor는 Polygon 패키지를 가져오고 내보낼 수 있어 다른 플랫폼에서도 문제 자료를 활용할 수 있습니다.',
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

      <section className="about-section" aria-labelledby="about-strengths-heading">
        <div className="about-container">
          <div className="about-section-heading" data-reveal>
            <div>
              <h2 id="about-strengths-heading">ZOJ의 강점</h2>
            </div>
          </div>
          <div className="about-use-grid">
            {strengths.map(({ title, description }) => (
              <article key={title} data-reveal>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
