import React from 'react';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 28px 5%;
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(8, 8, 8, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
`;

const NavLinks = styled.nav`
  display: flex;
  gap: 32px;
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
`;

const StyledNavLink = styled(NavLink)`
  color: var(--dim);
  transition: color 0.2s;

  &:hover,
  &.active {
    color: var(--white);
  }

  &.active {
    border-bottom: 1px solid var(--red);
    padding-bottom: 2px;
  }
`;

const Logo = styled(NavLink)`
  font-family: 'DM Serif Display', serif;
  font-size: 1.2rem;
  color: var(--white);
  letter-spacing: 1px;
`;

const Nav: React.FC = () => {
  return (
    <Header>
      <Logo to="/">KD</Logo>
      <NavLinks>
        <StyledNavLink to="/">Info</StyledNavLink>
        <StyledNavLink to="/work">Work</StyledNavLink>
        <StyledNavLink to="/skills">Skills</StyledNavLink>
        <StyledNavLink to="/resources">Resources</StyledNavLink>
        <StyledNavLink to="/setup">Setup</StyledNavLink>
      </NavLinks>
    </Header>
  );
};

export default Nav;
