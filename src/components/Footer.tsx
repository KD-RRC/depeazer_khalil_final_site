import React from 'react';
import styled from 'styled-components';

const FooterWrapper = styled.footer`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  padding: 32px 5%;
  border-top: 1px solid var(--border);
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  letter-spacing: 1px;
  color: var(--dim);
  margin-top: auto;
`;

const Dot = styled.div`
  width: 4px;
  height: 4px;
  background: var(--red);
  border-radius: 50%;
`;

const Footer: React.FC = () => {
  return (
    <FooterWrapper>
      <span>© 2026 Khalil Depeazer</span>
      <Dot />
      <span>Winnipeg, MB</span>
    </FooterWrapper>
  );
};

export default Footer;
