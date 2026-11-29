import { useEffect, useRef, type ReactNode } from 'react';
import './ExperienceEntry.css';

export function ExperienceArrow() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  );
}

export function ExperienceEntry({ href, title, description, icon }: {
  href: string;
  title: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <a className="experience-entry" href={href}>
      <span className="experience-entry-icon" aria-hidden="true">{icon}</span>
      <span className="experience-entry-copy">
        <strong>{title}</strong>
        <span>{description}</span>
      </span>
      <ExperienceArrow />
    </a>
  );
}

export function ExperienceReveal({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    element.classList.add('experience-reveal');
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <div className={className} ref={ref}>
      {children}
    </div>
  );
}
