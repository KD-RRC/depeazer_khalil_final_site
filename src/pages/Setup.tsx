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

const SetupItem = styled.div`
  margin-bottom: 24px;
`;

const ItemTitle = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  color: var(--white);
  margin-bottom: 6px;
`;

const ItemDesc = styled.p`
  color: var(--dim);
  font-size: 0.9rem;
  line-height: 1.7;
`;

const Code = styled.code`
  font-family: 'DM Mono', monospace;
  font-size: 0.85rem;
  background: var(--card-bg);
  border: 1px solid var(--border);
  padding: 2px 8px;
  border-radius: 4px;
  color: var(--red);
`;

const ExtensionList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ExtensionItem = styled.li`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Setup: React.FC = () => {
  return (
    <PageWrapper>
      <Eyebrow>My Environment</Eyebrow>
      <PageTitle>Developer Setup</PageTitle>

      <Section>
        <SectionLabel>Editor — VS Code</SectionLabel>
        <Divider />
        <SetupItem>
          <ItemTitle>Editor Font</ItemTitle>
          <ItemDesc>
            <Code>Fira Code</Code> — a monospace font with programming
            ligatures. Makes arrows, comparisons, and other operators visually
            cleaner and easier to scan at a glance.
          </ItemDesc>
        </SetupItem>
        <SetupItem>
          <ItemTitle>Theme</ItemTitle>
          <ItemDesc>
            <Code>One Dark Pro</Code> — dark background with high-contrast
            syntax highlighting. Easy on the eyes during long coding sessions.
          </ItemDesc>
        </SetupItem>
        <SetupItem>
          <ItemTitle>VS Code Extensions</ItemTitle>
          <ItemDesc>
            <ExtensionList>
              <ExtensionItem>
                <strong style={{ color: 'var(--white)' }}>ESLint</strong>
                <span>
                  Real-time linting feedback inline in the editor as you type.
                </span>
              </ExtensionItem>
              <ExtensionItem>
                <strong style={{ color: 'var(--white)' }}>Prettier</strong>
                <span>
                  Auto-formats on save so code style is always consistent
                  without manual effort.
                </span>
              </ExtensionItem>
              <ExtensionItem>
                <strong style={{ color: 'var(--white)' }}>GitLens</strong>
                <span>
                  Inline Git blame, history, and comparison tools directly in
                  the editor.
                </span>
              </ExtensionItem>
              <ExtensionItem>
                <strong style={{ color: 'var(--white)' }}>
                  GitHub Actions
                </strong>
                <span>
                  View and manage workflow runs directly from VS Code without
                  switching to the browser.
                </span>
              </ExtensionItem>
              <ExtensionItem>
                <strong style={{ color: 'var(--white)' }}>
                  Auto Rename Tag
                </strong>
                <span>
                  Automatically renames the matching closing HTML/JSX tag when
                  you rename an opening tag.
                </span>
              </ExtensionItem>
            </ExtensionList>
          </ItemDesc>
        </SetupItem>
      </Section>

      <Section>
        <SectionLabel>Terminal</SectionLabel>
        <Divider />
        <SetupItem>
          <ItemTitle>Windows PowerShell</ItemTitle>
          <ItemDesc>
            Primary terminal for running npm scripts, Git commands, and Docker.
            Used with the VS Code integrated terminal for a seamless workflow
            without switching windows.
          </ItemDesc>
        </SetupItem>
        <SetupItem>
          <ItemTitle>Key Commands Used Daily</ItemTitle>
          <ItemDesc>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                marginTop: '8px',
              }}
            >
              <div>
                <Code>npm start</Code> — start the development server
              </div>
              <div>
                <Code>npm test</Code> — run the Jest test suite
              </div>
              <div>
                <Code>npm run build</Code> — create production build
              </div>
              <div>
                <Code>npm run lint</Code> — run ESLint checks
              </div>
              <div>
                <Code>npm run format</Code> — auto-fix Prettier formatting
              </div>
              <div>
                <Code>{'git add . && git commit -m ""'}</Code> — stage and
                commit (triggers Husky)
              </div>
              <div>
                <Code>git push</Code> — push to GitHub (triggers Actions)
              </div>
            </div>
          </ItemDesc>
        </SetupItem>
      </Section>

      <Section>
        <SectionLabel>Preferred Stack</SectionLabel>
        <Divider />
        <SetupItem>
          <ItemTitle>Frontend</ItemTitle>
          <ItemDesc>React + TypeScript + styled-components</ItemDesc>
        </SetupItem>
        <SetupItem>
          <ItemTitle>Testing</ItemTitle>
          <ItemDesc>Jest + React Testing Library</ItemDesc>
        </SetupItem>
        <SetupItem>
          <ItemTitle>CI/CD</ItemTitle>
          <ItemDesc>Husky pre-commit hooks + GitHub Actions</ItemDesc>
        </SetupItem>
        <SetupItem>
          <ItemTitle>Deployment</ItemTitle>
          <ItemDesc>Docker + serve (static file server)</ItemDesc>
        </SetupItem>
      </Section>
    </PageWrapper>
  );
};

export default Setup;
