import PrivacyPolicy from './PrivacyPolicy';
import ServiceHelp from '@/ServiceHelp';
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
import { supportSections } from '@/data/supportGuideContent';
import { useFrontendUpdateBlocker } from '@/shared/hooks/useFrontendUpdateBlocker';

export default function SupportGuidePage() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const requestedTab =
    location.pathname.split('/')[2] || searchParams.get('tab');
  const activeSection =
    supportSections.find((section) => section.id === requestedTab) ??
    supportSections[0];
  const [contactState, setContactState] = useState({ dirty: false, pending: false });
  const contact = activeSection.id === 'contact';
  useFrontendUpdateBlocker(contact && contactState.dirty);
  useFrontendUpdateBlocker(contact && contactState.pending, 'operation');

  if (requestedTab === 'privacy') return <PrivacyPolicy />;

  if (!contact) {
    return (
      <ServiceHelp
        title="ZOJ 도움말"
        questions={activeSection.groups}
        contact={<Link to="/support/contact/">서비스 문의</Link>}
      >
        <a href="https://problems.zoj.kr/help">문제집 도움말</a>
        <a href="https://contest.zoj.kr/support/help">대회 도움말</a>
        <a href="https://editor.zoj.kr/help/faq">에디터 도움말</a>
      </ServiceHelp>
    );
  }

  const heroTags = ['서비스 선택', '문의 작성', '이메일 답변'];
  return (
    <div className="public-experience support-experience">
      <PublicHero className="support-hero">
        <div className="experience-hero-grid">
          <div className="experience-hero-copy">
            <p className="experience-eyebrow">CONTACT</p>
            <h1>{activeSection.title}</h1>
            <p className="experience-lead">
              {activeSection.description}
            </p>
            <a className="experience-button is-lime" href="#support-content">
              {'문의 작성하기'} <ExperienceArrow />
            </a>
          </div>
          <div className="support-art" aria-hidden="true">
            <div className="support-art-orbit" />
            <div className="support-art-card back">
              <span>ZOJ CONTACT</span>
              <i />
              <i />
              <i />
            </div>
            <div className="support-art-card front">
              <span className="support-art-mark"><InterfaceIcon name="mail" /></span>
              <strong>{activeSection.title}</strong>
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
                서비스를 선택하고 문의를 남겨 주세요.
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
        className="experience-container experience-section support-content support-contact-content"
        id="support-content"
      >
        <section
          aria-labelledby="support-section-title"
          id="support-panel-contact"
        >
          <ExperienceReveal>
            <div className="support-section-intro">
              <p className="experience-eyebrow">{activeSection.eyebrow}</p>
              <h2 id="support-section-title">문의 내용</h2>
              <p>{activeSection.description}</p>
            </div>

            {createElement('zoj-contact-form', {
              'heading-hidden': '',
              style: { '--zoj-contact-padding': '0' },
              'onzoj:contact-state': (event: CustomEvent<{ dirty: boolean; pending: boolean }>) =>
                setContactState(event.detail),
            })}
          </ExperienceReveal>
        </section>
      </article>
    </div>
  );
}
