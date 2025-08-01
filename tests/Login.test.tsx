import React from 'react';
import { render, screen } from '@testing-library/react';
import Login from '../src/pages/Login';

describe('Login page', () => {
  it('renders login form', () => {
    render(<Login />);
    expect(screen.getByRole('heading', { name: /Login/i })).toBeInTheDocument();
  });
});
