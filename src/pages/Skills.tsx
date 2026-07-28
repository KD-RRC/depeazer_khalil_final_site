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

const Section = styled.section`
  margin-bottom: 56px;
`;

const SectionLabel = styled.h2`
  font-family: 'DM Mono', monospace;
  font-size: 10px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--dim);
  margin-bottom: 8px;
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid var(--border);
  margin-bottom: 28px;
`;

const Description = styled.p`
  color: var(--dim);
  line-height: 1.8;
  margin-bottom: 24px;
  max-width: 640px;
`;

const PillGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const Pill = styled.span`
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  letter-spacing: 1px;
  padding: 8px 16px;
  border: 1px solid var(--border);
  border-radius: 100px;
  color: var(--white);
  background: var(--card-bg);
  transition:
    border-color 0.2s,
    color 0.2s;

  &:hover {
    border-color: var(--red);
    color: var(--red);
  }
`;

const Skills: React.FC = () => {
  return (
    <PageWrapper>
      <Eyebrow>What I Work With</Eyebrow>
      <PageTitle>Skills</PageTitle>

      <Section>
        <SectionLabel>Overview</SectionLabel>
        <Divider />
        <Description>
          Full stack developer comfortable across the entire web development
          stack — from relational databases and REST APIs to modern frontend
          frameworks. Currently specializing in React and TypeScript while
          maintaining strong fundamentals in PHP, SQL, and traditional web
          technologies.
        </Description>
      </Section>

      <Section>
        <SectionLabel>Languages & Frameworks</SectionLabel>
        <Divider />
        <PillGrid>
          {[
            'JavaScript',
            'TypeScript',
            'React',
            'PHP',
            'Python',
            'Ruby',
            'C#',
            'HTML5',
            'CSS3',
            'SQL',
            'Node.js',
            'ASP.NET Core',
          ].map((skill) => (
            <Pill key={skill}>{skill}</Pill>
          ))}
        </PillGrid>
      </Section>

      <Section>
        <SectionLabel>Tools & Platforms</SectionLabel>
        <Divider />
        <PillGrid>
          {[
            'Git',
            'GitHub',
            'VS Code',
            'Docker',
            'Storybook',
            'Jest',
            'ESLint',
            'Prettier',
            'Husky',
            'GitHub Actions',
            'MySQL',
            'PostgreSQL',
            'Postman',
            'Figma',
            'AWS',
          ].map((tool) => (
            <Pill key={tool}>{tool}</Pill>
          ))}
        </PillGrid>
      </Section>

      <Section>
        <SectionLabel>Methodologies</SectionLabel>
        <Divider />
        <PillGrid>
          {[
            'REST API Integration',
            'Object-Oriented Programming',
            'MVC',
            'Responsive Design',
            'CI/CD',
            'Agile',
            'WCAG Accessibility',
          ].map((method) => (
            <Pill key={method}>{method}</Pill>
          ))}
        </PillGrid>
      </Section>
    </PageWrapper>
  );
};

export default Skills;
