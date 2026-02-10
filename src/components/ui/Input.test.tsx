import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';
import { createRef } from 'react';

describe('Input', () => {
  describe('Render', () => {
    it('renderiza correctamente con label', () => {
      render(<Input label="Email" />);

      expect(screen.getByLabelText('Email')).toBeInTheDocument();
    });

    it('renderiza con placeholder', () => {
      render(<Input label="Email" placeholder="tu@email.com" />);

      expect(screen.getByPlaceholderText('tu@email.com')).toBeInTheDocument();
    });

    it('renderiza tipo text por defecto', () => {
      render(<Input label="Nombre" />);

      expect(screen.getByRole('textbox')).toHaveAttribute('type', 'text');
    });

    it('renderiza tipo email cuando se especifica', () => {
      render(<Input label="Email" type="email" />);

      expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email');
    });

    it('renderiza tipo password cuando se especifica', () => {
      render(<Input label="Contraseña" type="password" />);

      // Password inputs no tienen role textbox por seguridad
      expect(screen.getByLabelText('Contraseña')).toHaveAttribute('type', 'password');
    });

    it('muestra mensaje de error cuando se proporciona', () => {
      render(<Input label="Email" error="Email inválido" />);

      expect(screen.getByText('Email inválido')).toBeInTheDocument();
    });

    it('muestra helper text cuando se proporciona', () => {
      render(<Input label="Email" helperText="Usaremos tu email para notificaciones" />);

      expect(screen.getByText('Usaremos tu email para notificaciones')).toBeInTheDocument();
    });

    it('prioriza error sobre helper text', () => {
      render(
        <Input label="Email" error="Email inválido" helperText="Texto de ayuda" />
      );

      expect(screen.getByText('Email inválido')).toBeInTheDocument();
      expect(screen.queryByText('Texto de ayuda')).not.toBeInTheDocument();
    });
  });

  describe('Interacción', () => {
    it('permite escribir texto', async () => {
      const user = userEvent.setup();
      render(<Input label="Nombre" />);

      const input = screen.getByRole('textbox');
      await user.type(input, 'María García');

      expect(input).toHaveValue('María García');
    });

    it('ejecuta onChange cuando se escribe', async () => {
      const handleChange = jest.fn();
      const user = userEvent.setup();

      render(<Input label="Nombre" onChange={handleChange} />);

      await user.type(screen.getByRole('textbox'), 'a');

      expect(handleChange).toHaveBeenCalled();
    });

    it('permite focus con ref', () => {
      const ref = createRef<HTMLInputElement>();
      render(<Input label="Nombre" ref={ref} />);

      ref.current?.focus();

      expect(screen.getByRole('textbox')).toHaveFocus();
    });
  });

  describe('Accesibilidad', () => {
    it('tiene role textbox para tipos text y email', () => {
      render(<Input label="Email" type="email" />);

      expect(screen.getByRole('textbox')).toBeInTheDocument();
    });

    it('tiene aria-invalid=true cuando hay error', () => {
      render(<Input label="Email" error="Email inválido" />);

      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    });

    it('tiene aria-invalid=false cuando no hay error', () => {
      render(<Input label="Email" />);

      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'false');
    });

    it('el mensaje de error tiene role alert', () => {
      render(<Input label="Email" error="Email inválido" />);

      expect(screen.getByRole('alert')).toHaveTextContent('Email inválido');
    });

    it('el input está asociado con el label mediante htmlFor', () => {
      render(<Input label="Email corporativo" />);

      const input = screen.getByLabelText('Email corporativo');
      expect(input).toBeInTheDocument();
    });

    it('aria-describedby apunta al mensaje de error cuando existe', () => {
      render(<Input label="Email" error="Email inválido" />);

      const input = screen.getByRole('textbox');
      const errorId = input.getAttribute('aria-describedby');

      expect(errorId).toBeTruthy();
      expect(document.getElementById(errorId!)).toHaveTextContent('Email inválido');
    });
  });

  describe('Estilos', () => {
    it('aplica estilos de error cuando hay error', () => {
      render(<Input label="Email" error="Error" />);

      expect(screen.getByRole('textbox')).toHaveStyle({ borderColor: '#dc2626' });
    });
  });
});
