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

const Name = styled.h1`
  font-family: 'DM Serif Display', serif;
  font-size: clamp(3rem, 8vw, 6rem);
  line-height: 1.05;
  margin-bottom: 32px;
  color: var(--white);
`;

const Bio = styled.p`
  font-size: 1.1rem;
  color: var(--dim);
  max-width: 560px;
  line-height: 1.8;
  margin-bottom: 48px;
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid var(--border);
  margin: 48px 0;
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 32px;
  margin-bottom: 48px;
`;

const ContactItem = styled.div`
  h4 {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--dim);
    margin-bottom: 8px;
  }

  a {
    color: var(--white);
    transition: color 0.2s;

    &:hover {
      color: var(--red);
    }
  }
`;

const Home: React.FC = () => {
  return (
    <PageWrapper>
      <Eyebrow>Portfolio — 2026</Eyebrow>
      <Name>
        Khalil
        <br />
        Depeazer
      </Name>
      <Bio>
        Full Stack Web Development student at Red River College Polytechnic.
        Building clean, efficient, user-centric web apps from backend systems in
        PHP and Ruby to modern frontends in React and TypeScript.
      </Bio>

      <Divider />

      <ContactGrid>
        <ContactItem>
          <h4>Get In Touch</h4>
          <a href="mailto:khalildepeazer@gmail.com">khalildepeazer@gmail.com</a>
        </ContactItem>
        <ContactItem>
          <h4>Location</h4>
          <p style={{ color: 'var(--white)' }}>Winnipeg, MB</p>
        </ContactItem>
        <ContactItem>
          <h4>Find Me Online</h4>
          <div style={{ display: 'flex', gap: '8px' }}>
            <a
              href="https://www.linkedin.com/in/khalil-depeazer-725028408/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <span style={{ color: 'var(--dim)' }}>/</span>
            <a
              href="https://github.com/KD-RRC"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </ContactItem>
        <ContactItem>
          <h4>Education</h4>
          <p style={{ color: 'var(--white)' }}>
            RRC Polytech — Full Stack Web Dev
          </p>
        </ContactItem>
      </ContactGrid>
    </PageWrapper>
  );
};

export default Home;
