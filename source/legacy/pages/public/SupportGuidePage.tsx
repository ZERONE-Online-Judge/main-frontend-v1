import PrivacyPolicy from './PrivacyPolicy';
import ServiceHelp from '@/ServiceHelp';
import { createElement, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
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

  return (
    <div className="public-experience support-experience">
      <section
        id="support-content"
        className="zs-guide-heading"
        aria-labelledby="support-title-contact"
      >
        <header className="support-section-intro">
          <h1 id="support-title-contact">문의 내용</h1>
          <p>{activeSection.description}</p>
        </header>
        {createElement('zoj-contact-form', {
          id: 'support-panel-contact',
          'heading-hidden': '',
          style: { '--zoj-contact-padding': '0' },
          'onzoj:contact-state': (
            event: CustomEvent<{ dirty: boolean; pending: boolean }>,
          ) => setContactState(event.detail),
        })}
      </section>
    </div>
  );
}
