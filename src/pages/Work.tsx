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

const ProjectGrid = styled.div`
  display: grid;
  gap: 48px;
`;

const ProjectCard = styled.article`
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
  background: var(--card-bg);
  transition: border-color 0.2s;

  &:hover {
    border-color: var(--red);
  }
`;

const ProjectThumb = styled.div<{ $color: string }>`
  width: 100%;
  height: 220px;
  background: ${(props) => props.$color};
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--dim);
`;

const ProjectInfo = styled.div`
  padding: 28px;
`;

const ProjectTitle = styled.h3`
  font-family: 'DM Serif Display', serif;
  font-size: 1.5rem;
  margin-bottom: 12px;
  color: var(--white);
`;

const ProjectDesc = styled.p`
  color: var(--dim);
  font-size: 0.95rem;
  line-height: 1.7;
  margin-bottom: 20px;
`;

const TechList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
`;

const TechTag = styled.span`
  font-family: 'DM Mono', monospace;
  font-size: 10px;
  letter-spacing: 1px;
  text-transform: uppercase;
  padding: 4px 10px;
  border: 1px solid var(--border);
  border-radius: 4px;
  color: var(--dim);
`;

const ProjectLink = styled.a`
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--red);
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.7;
  }
`;

const projects = [
  {
    title: 'UI Garden Component Library',
    description:
      'A React + TypeScript UI component library built with Storybook. Includes 13 reusable components with default and disabled states, styled with styled-components, tested with Jest, and deployed via Docker. Features Prettier, ESLint, and Husky pre-commit hooks with a full GitHub Actions CI/CD pipeline.',
    tech: [
      'React',
      'TypeScript',
      'Storybook',
      'styled-components',
      'Jest',
      'Docker',
      'GitHub Actions',
    ],
    link: 'https://github.com/KD-RRC/depeazer_khalil_ui_garden',
    color: '#0d0d1a',
    label: 'React + TypeScript',
  },
  {
    title: 'Melodigm Music — PHP CMS',
    description:
      'A PHP-based Content Management System using the AMP stack and PDO database connections. Features CRUD functionality with an admin dashboard and WYSIWYG editor, a MySQL relational database, and a responsive Bootstrap frontend. Deployed to a live hosting environment with Git version control.',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'Bootstrap', 'Git'],
    link: '#',
    color: '#0d1a0d',
    label: 'PHP / MySQL',
  },
  {
    title: 'ER Diagram Database Design',
    description:
      'Analyzed business requirements and developed entity relationships, cardinalities, and business rules for a tourism database. Implemented the schema using SQL with tables, relationships, constraints, and queries to support tourism and community data management.',
    tech: ['SQL', 'MySQL', 'PostgreSQL', 'Data Modelling'],
    link: '#',
    color: '#1a0d0d',
    label: 'SQL / Database',
  },
];

const Work: React.FC = () => {
  return (
    <PageWrapper>
      <Eyebrow>Selected Projects</Eyebrow>
      <PageTitle>Work</PageTitle>
      <ProjectGrid>
        {projects.map((project) => (
          <ProjectCard key={project.title}>
            <ProjectThumb $color={project.color}>{project.label}</ProjectThumb>
            <ProjectInfo>
              <ProjectTitle>{project.title}</ProjectTitle>
              <ProjectDesc>{project.description}</ProjectDesc>
              <TechList>
                {project.tech.map((t) => (
                  <TechTag key={t}>{t}</TechTag>
                ))}
              </TechList>
              {project.link !== '#' && (
                <ProjectLink
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub →
                </ProjectLink>
              )}
            </ProjectInfo>
          </ProjectCard>
        ))}
      </ProjectGrid>
    </PageWrapper>
  );
};

export default Work;
