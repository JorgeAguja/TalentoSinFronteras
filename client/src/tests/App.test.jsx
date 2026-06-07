import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../App.jsx';

describe('App', () => {
  it('renders the landing page by default', () => {
    window.history.pushState({}, '', '/');
    render(<App />);
    expect(screen.getByText(/Contacta con tu comunidad/i)).toBeInTheDocument();
  });

  it('renders the create publication page route', () => {
    window.history.pushState({}, '', '/publicar');
    render(<App />);
    expect(screen.getByText(/Inicia sesion para publicar/i)).toBeInTheDocument();
  });
});
