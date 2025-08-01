import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders navigation menu', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  const groupsMenu = screen.getByText(/알림 그룹/i);
  expect(groupsMenu).toBeInTheDocument();
});
