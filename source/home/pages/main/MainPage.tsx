import { createElement } from 'react';
import InterfaceIcon from '@/components/common/InterfaceIcon';
import HomeHero from './HomeHero';
import { ExperienceArrow, ExperienceReveal } from '@/components/common/PublicExperience';
import './MainPage.css';

const services = [
  {
    title: '대회',
    description: '프로그래밍 대회에 참가하거나 코드 제출, 채점과 순위표를 운영하세요.',
    href: '/services/contest/',
    icon: 'people',
  },
  {
    title: '에디터',
    description: '지문과 테스트를 작성하고 풀이를 검증해 대회에 사용할 문제를 만드세요.',
    href: '/services/editor/',
    icon: 'code',
  },
  {
    title: '문제집',
    description: '알고리즘 문제를 풀고 원하는 문제를 모아 나만의 문제셋을 만들 수 있어요.',
    href: '/services/problems/',
    icon: 'list',
    upcoming: true,
  },
] as const;

export default function MainPage() {
  return (
    <div className="public-experience home-experience">
      <HomeHero />
      <section
        className="experience-container experience-section home-explore"
        id="home-explore"
        aria-labelledby="home-services-title"
      >
        <div className="experience-section-heading">
          <h2 id="home-services-title">ZOJ 서비스</h2>
        </div>
        <ExperienceReveal className="home-shortcuts">
          {services.map((item) => (
            <a key={item.href} href={item.href}>
              <div>
                <i aria-hidden="true"><InterfaceIcon name={item.icon} /></i>
                {'upcoming' in item && <span className="home-service-status">준비 중</span>}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="home-shortcut-arrow"><ExperienceArrow /></span>
            </a>
          ))}
        </ExperienceReveal>
      </section>
      {createElement('zoj-public-notices')}
    </div>
  );
}
