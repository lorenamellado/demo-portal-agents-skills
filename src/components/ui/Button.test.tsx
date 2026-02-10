import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

describe('Button', () => {
  describe('Render', () => {
    it('renderiza correctamente con el texto proporcionado', () => {
      render(<Button>Click me</Button>);

      expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
    });

    it('aplica la variante primary por defecto', () => {
      render(<Button>Primary</Button>);

      const button = screen.getByRole('button');
      expect(button).toHaveStyle({ backgroundColor: '#2563eb' });
    });

    it('aplica la variante secondary correctamente', () => {
      render(<Button variant="secondary">Secondary</Button>);

      const button = screen.getByRole('button');
      expect(button).toHaveStyle({ backgroundColor: '#f3f4f6' });
    });

    it('aplica la variante danger correctamente', () => {
      render(<Button variant="danger">Danger</Button>);

      const button = screen.getByRole('button');
      expect(button).toHaveStyle({ backgroundColor: '#dc2626' });
    });
  });

  describe('Interacción', () => {
    it('ejecuta onClick cuando se hace click', async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(<Button onClick={handleClick}>Click me</Button>);

      await user.click(screen.getByRole('button'));

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('no ejecuta onClick cuando está disabled', async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(
        <Button onClick={handleClick} disabled>
          Disabled
        </Button>
      );

      await user.click(screen.getByRole('button'));

      expect(handleClick).not.toHaveBeenCalled();
    });

    it('no ejecuta onClick cuando está en estado loading', async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(
        <Button onClick={handleClick} loading>
          Loading
        </Button>
      );

      await user.click(screen.getByRole('button'));

      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe('Accesibilidad', () => {
    it('es accesible mediante role button', () => {
      render(<Button>Accessible</Button>);

      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('tiene aria-busy=true cuando está loading', () => {
      render(<Button loading>Loading</Button>);

      expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
    });

    it('muestra indicador de carga con role status', () => {
      render(<Button loading>Loading</Button>);

      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('tiene aria-busy=false cuando no está loading', () => {
      render(<Button>Not Loading</Button>);

      expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'false');
    });
  });

  describe('Estados', () => {
    it('aplica estilos de disabled cuando está deshabilitado', () => {
      render(<Button disabled>Disabled</Button>);

      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
      expect(button).toHaveStyle({ opacity: '0.5', cursor: 'not-allowed' });
    });

    it('está deshabilitado cuando loading es true', () => {
      render(<Button loading>Loading</Button>);

      expect(screen.getByRole('button')).toBeDisabled();
    });
  });
});
