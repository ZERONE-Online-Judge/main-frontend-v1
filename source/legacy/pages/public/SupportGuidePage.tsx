import InterfaceIcon from '@/components/common/InterfaceIcon';
import PublicHero from '@/components/common/PublicHero';
import { createElement, useState } from 'react';
import {
  Link,
  useLocation,
  useSearchParams,
} from 'react-router-dom';
import {
  ExperienceArrow,
  ExperienceReveal,
} from '@/components/common/PublicExperience';
import './PublicExperience.css';
import {
  supportSections,
  type SupportTabId,
} from '@/data/supportGuideContent';
import { useFrontendUpdateBlocker } from '@/shared/hooks/useFrontendUpdateBlocker';

export default function SupportGuidePage() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const requestedTab =
    location.pathname.split('/')[2] || searchParams.get('tab');
  const initialTab = supportSections.some(
    (section) => section.id === requestedTab,
  )
    ? (requestedTab as SupportTabId)
    : 'help';
  const activeTab = initialTab;
  const [contactState, setContactState] = useState({ dirty: false, pending: false });
  const activeSection =
    supportSections.find((section) => section.id === activeTab) ??
    supportSections[0];
  const privacy = activeTab === 'privacy';
  const contact = activeTab === 'contact';
  const heroTags = privacy ? ['수집 항목', '이용 목적', '보관 기준']
    : contact ? ['서비스 선택', '문의 작성', '이메일 답변'] : ['로그인', '서비스 이동', '문의'];
  useFrontendUpdateBlocker(activeTab === 'contact' && contactState.dirty);
  useFrontendUpdateBlocker(activeTab === 'contact' && contactState.pending, 'operation');

  return (
    <div className="public-experience support-experience">
      <PublicHero className="support-hero">
        <div className="experience-hero-grid">
          <div className="experience-hero-copy">
            <p className="experience-eyebrow">{privacy ? 'PRIVACY' : contact ? 'CONTACT' : 'ZOJ'}</p>
            <h1>{privacy || contact ? activeSection.title : 'ZOJ 도움말'}</h1>
            <p className="experience-lead">
              {privacy || contact ? activeSection.description : '공통 계정과 서비스 이용 방법을 확인하고, 도움이 필요하면 문의를 남겨 주세요.'}
            </p>
            <a className="experience-button is-lime" href="#support-content">
              {privacy ? '개인정보 처리 기준 살펴보기' : contact ? '문의 작성하기' : '필요한 안내 찾아보기'} <ExperienceArrow />
            </a>
          </div>
          <div className="support-art" aria-hidden="true">
            <div className="support-art-orbit" />
            <div className="support-art-card back">
              <span>{privacy ? 'ZOJ PRIVACY' : contact ? 'ZOJ CONTACT' : 'ZOJ HELP'}</span>
              <i />
              <i />
              <i />
            </div>
            <div className="support-art-card front">
              <span className="support-art-mark">{privacy ? <InterfaceIcon name="diamond" /> : contact ? <InterfaceIcon name="mail" /> : '?'}</span>
              <strong>{privacy || contact ? activeSection.title : 'ZOJ 도움말'}</strong>
              <p>{heroTags.join(' · ')}</p>
              <div>
                {heroTags.map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>
            </div>
            <div className="support-art-ticket">
              <span>
                <InterfaceIcon name="check" />
              </span>
              <div>
                {privacy ? '개인정보 처리 기준을 확인하세요.' : contact ? '서비스를 선택하고 문의를 남겨 주세요.' : '어떤 도움이 필요하신가요?'}
              </div>
              <span>
                <InterfaceIcon name="arrowUpRight" />
              </span>
            </div>
            <i className="support-spark">
              <InterfaceIcon name="asterisk" />
            </i>
          </div>
        </div>
      </PublicHero>

      <article
        className={`experience-container experience-section support-content${contact ? ' support-contact-content' : ''}`}
        id="support-content"
      >
        <section
          aria-labelledby="support-section-title"
          id={`support-panel-${activeTab}`}
        >
          <ExperienceReveal key={activeTab}>
            <div className="support-section-intro">
              <p className="experience-eyebrow">{activeSection.eyebrow}</p>
              <h2 id="support-section-title">{contact ? '문의 내용' : activeSection.title}</h2>
              <p>{activeSection.description}</p>
            </div>

            {contact ? createElement('zoj-contact-form', {
              'heading-hidden': '',
              style: { '--zoj-contact-padding': '0' },
              'onzoj:contact-state': (event: CustomEvent<{ dirty: boolean; pending: boolean }>) =>
                setContactState(event.detail),
            }) : activeTab === 'help' ? (
              <div className="support-faq-layout">
                <aside className="home-service-help">
                  <span className="support-large-mark" aria-hidden="true">
                    ?
                  </span>
                  <h3>
                    궁금한 점을
                    <br />
                    하나씩 풀어볼까요?
                  </h3>
                  <p>대회 참가나 문제 제작에 관한 질문은 각 서비스 도움말에서 확인할 수 있습니다.</p>
                  <div className="home-service-help-links">
                    <a className="experience-text-link" href="https://contest.zoj.kr/support/help">
                      대회 도움말 <ExperienceArrow />
                    </a>
                    <a className="experience-text-link" href="https://editor.zoj.kr/help">
                      에디터 도움말 <ExperienceArrow />
                    </a>
                  </div>
                </aside>
                <div className="support-faq">
                  {activeSection.groups.map((group, i) => (
                    <details key={group.title}>
                      <summary>
                        <span>{String(i + 1).padStart(2, '0')}</span>
                        <h3>{group.title}</h3>
                        <i aria-hidden="true">+</i>
                      </summary>
                      <div>
                        {group.items.map((item) => (
                          <p key={item}>{item}</p>
                        ))}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ) : (
              <div className="support-privacy">
                <aside>
                  <span className="support-large-mark" aria-hidden="true">
                    <InterfaceIcon name="diamond" />
                  </span>
                  <h3>개인정보 처리 기준</h3>
                  <nav aria-label="개인정보처리방침 목차">
                    {activeSection.groups.map((group, i) => (
                      <a key={group.title} href={`#privacy-${i + 1}`}>
                        0{i + 1} <span>{group.title}</span>
                      </a>
                    ))}
                  </nav>
                  <a
                    className="experience-text-link"
                    href="mailto:zoj.service@gmail.com"
                  >
                    개인정보 문의 <InterfaceIcon name="arrowUpRight" />
                  </a>
                </aside>
                <div>
                  {activeSection.groups.map((group, i) => (
                    <section id={`privacy-${i + 1}`} key={group.title}>
                      <span className="experience-eyebrow">0{i + 1}</span>
                      <h3>{group.title}</h3>
                      <ul>
                        {group.items.map((item) => (
                          <li key={item}>
                            {item.includes('zoj.service@gmail.com') ? (
                              <a href="mailto:zoj.service@gmail.com">
                                서비스 문의: zoj.service@gmail.com
                              </a>
                            ) : (
                              item
                            )}
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </div>
            )}
          </ExperienceReveal>
        </section>
      </article>
      {!contact && <section className="experience-soft-section">
        <div className="experience-container support-bottom">
          <div>
            <p className="experience-eyebrow">LET’S FIGURE IT OUT</p>
            <h2>찾는 답이 없었나요?</h2>
            <p>서비스 이용 중 궁금한 점을 남겨 주세요.</p>
          </div>
          <Link
            className="experience-button is-dark"
            onClick={() => {
              document
                .getElementById('support-content')
                ?.scrollIntoView({ block: 'start' });
            }}
            to="/support/contact"
          >
            문의 남기기 <ExperienceArrow />
          </Link>
        </div>
      </section>}
    </div>
  );
}
