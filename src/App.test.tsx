import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders navigation menu', () => {
  render(<App />);
  const groupsMenu = screen.getByText(/알림 그룹/i);
  expect(groupsMenu).toBeInTheDocument();
});
