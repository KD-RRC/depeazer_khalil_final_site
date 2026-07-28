import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders the home page with portfolio eyebrow text', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByText('Portfolio — 2026')).toBeVisible();
});

test('renders navigation links', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByText('Work')).toBeVisible();
  expect(screen.getByText('Skills')).toBeVisible();
  expect(screen.getByText('Resources')).toBeVisible();
  expect(screen.getByText('Setup')).toBeVisible();
});
