import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Register } from '../pages/Register.jsx';

describe('Register', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.pushState({}, '', '/registro');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('uses the app message instead of native validation text', () => {
    const { container } = render(<Register />);
    const form = container.querySelector('.register-form');

    expect(form).toHaveAttribute('novalidate');
    fireEvent.submit(form);

    expect(screen.getByText('Completa los datos para crear la cuenta.')).toBeInTheDocument();
  });

  it('shows the created state after a successful local registration', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Failed to fetch'));
    const { container } = render(<Register />);
    const form = container.querySelector('.register-form');
    const field = (name) => container.querySelector(`[name="${name}"]`);

    fireEvent.change(field('name'), { target: { value: 'Laura Bernal' } });
    fireEvent.change(field('email'), { target: { value: 'laura-creada@test.com' } });
    fireEvent.change(field('accountType'), { target: { value: 'Tienda' } });
    fireEvent.change(field('businessName'), { target: { value: 'Papeleria Creada' } });
    fireEvent.change(field('phone'), { target: { value: '3001234567' } });
    fireEvent.change(field('city'), { target: { value: 'Usme' } });
    fireEvent.change(field('password'), { target: { value: '123456' } });
    fireEvent.change(field('passwordConfirmation'), { target: { value: '123456' } });
    fireEvent.submit(form);

    await waitFor(() => expect(screen.getByText('Cuenta creada. Entrando a tu panel...')).toBeInTheDocument());
    expect(screen.getByRole('button', { name: 'Cuenta creada' })).toBeDisabled();
  });
});
