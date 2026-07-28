import React from 'react';
import styled from 'styled-components';

const PageWrapper = styled.main`
  max-width: 900px;
  margin: 0 auto;
  padding: 80px 5%;
  min-height: calc(100vh - 160px);
`;

const Eyebrow = styled.p`
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--red);
  margin-bottom: 24px;
`;

const PageTitle = styled.h1`
  font-family: 'DM Serif Display', serif;
  font-size: clamp(2rem, 5vw, 3.5rem);
  margin-bottom: 64px;
  color: var(--white);
`;

const ResourceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
`;

const ResourceCard = styled.a`
  display: block;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 28px;
  background: var(--card-bg);
  transition:
    border-color 0.2s,
    transform 0.2s;

  &:hover {
    border-color: var(--red);
    transform: translateY(-2px);
  }
`;

const ResourceIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 16px;
`;

const ResourceTitle = styled.h3`
  font-family: 'DM Serif Display', serif;
  font-size: 1.2rem;
  margin-bottom: 8px;
  color: var(--white);
`;

const ResourceSummary = styled.p`
  color: var(--dim);
  font-size: 0.9rem;
  line-height: 1.6;
`;

const resources = [
  {
    title: 'MDN Web Docs',
    icon: '📖',
    summary:
      'The definitive reference for HTML, CSS, and JavaScript. First stop for any web API or language feature question.',
    link: 'https://developer.mozilla.org',
  },
  {
    title: 'Stack Overflow',
    icon: '💬',
    summary:
      'Community-driven Q&A for programming problems. Invaluable for debugging edge cases and finding real-world solutions.',
    link: 'https://stackoverflow.com',
  },
  {
    title: 'GitHub',
    icon: '🐙',
    summary:
      'Version control, collaboration, and CI/CD. All projects live here with full history, Actions workflows, and documentation.',
    link: 'https://github.com/KD-RRC',
  },
  {
    title: 'FreeCodeCamp',
    icon: '🏕️',
    summary:
      'Free, structured curriculum for web development fundamentals and advanced topics. Great supplementary learning resource.',
    link: 'https://www.freecodecamp.org',
  },
  {
    title: 'styled-components Docs',
    icon: '💅',
    summary:
      'Official documentation for CSS-in-JS styling. Used throughout the UI Garden component library for scoped, dynamic styles.',
    link: 'https://styled-components.com/docs',
  },
  {
    title: 'Storybook Docs',
    icon: '📚',
    summary:
      'Reference for building and documenting UI components in isolation. Powers the component catalog in the UI Garden project.',
    link: 'https://storybook.js.org/docs',
  },
];

const Resources: React.FC = () => {
  return (
    <PageWrapper>
      <Eyebrow>Useful Links</Eyebrow>
      <PageTitle>Resources</PageTitle>
      <ResourceGrid>
        {resources.map((resource) => (
          <ResourceCard
            key={resource.title}
            href={resource.link}
            target="_blank"
            rel="noreferrer"
          >
            <ResourceIcon>{resource.icon}</ResourceIcon>
            <ResourceTitle>{resource.title}</ResourceTitle>
            <ResourceSummary>{resource.summary}</ResourceSummary>
          </ResourceCard>
        ))}
      </ResourceGrid>
    </PageWrapper>
  );
};

export default Resources;
