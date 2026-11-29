import InterfaceIcon, { type InterfaceIconName } from '@/components/common/InterfaceIcon';
import { ExperienceReveal } from '@/components/common/PublicExperience';
import './ExperienceStory.css';

export type StoryStep = {
  title: string;
  detail: string;
  icon: InterfaceIconName;
};

export type Story = {
  title: string;
  description: string;
  previewTitle: string;
  steps: readonly StoryStep[];
  links?: readonly { href: string; label: string }[];
};

export default function ExperienceStory({ story, reversed = false }: { story: Story; reversed?: boolean }) {
  return (
    <ExperienceReveal className={`experience-story${reversed ? ' is-reversed' : ''}`}>
      <div className="experience-story-copy">
        <h3>{story.title}</h3>
        <p>{story.description}</p>
        {story.links && (
          <div className="experience-story-links">
            {story.links.map(({ href, label }) => (
              <a href={href} key={href}>
                {label} <InterfaceIcon name="arrowRight" />
              </a>
            ))}
          </div>
        )}
      </div>
      <div className="experience-story-panel">
        <div className="experience-story-toolbar">{story.previewTitle}</div>
        <ul className="experience-story-steps">
          {story.steps.map(({ title, detail, icon }) => (
            <li key={title}>
              <span className="experience-story-icon"><InterfaceIcon name={icon} /></span>
              <div><strong>{title}</strong><p>{detail}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </ExperienceReveal>
  );
}
