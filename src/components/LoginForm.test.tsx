jest.mock("@/hooks/useAuth", () => ({
  useAuth: jest.fn(),
}));

import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useAuth } from "@/hooks/useAuth";
import LoginForm from "./LoginForm";

const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>;

const mockLogin = jest.fn();
const defaultProps = { onSuccess: jest.fn() };

describe("LoginForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseAuth.mockReturnValue({
      login: mockLogin,
      isLoading: false,
      user: null,
      token: null,
      isAuthenticated: false,
      logout: jest.fn(),
      error: null,
    });
  });

  // 1. Render básico
  it("renderiza todos los campos correctamente", () => {
    render(<LoginForm {...defaultProps} />);

    expect(
      screen.getByRole("heading", { name: /iniciar sesión/i }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/contraseña/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /iniciar sesión/i }),
    ).toBeInTheDocument();
  });

  // 2. Validación de campos
  it("muestra error si el email no es válido", async () => {
    const user = userEvent.setup();
    render(<LoginForm {...defaultProps} />);

    const emailInput = screen.getByLabelText(/email/i);
    await user.type(emailInput, "not-an-email");
    await user.click(screen.getByRole("button", { name: /iniciar sesión/i }));

    expect(
      await screen.findByText(/introduce un email válido/i),
    ).toBeInTheDocument();
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it("muestra error si el password tiene menos de 8 caracteres", async () => {
    const user = userEvent.setup();
    render(<LoginForm {...defaultProps} />);

    const passwordInput = screen.getByLabelText(/contraseña/i);
    await user.type(passwordInput, "1234567");
    await user.click(screen.getByRole("button", { name: /iniciar sesión/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/la contraseña debe tener al menos 8 caracteres/i),
      ).toBeInTheDocument();
    });
    expect(mockLogin).not.toHaveBeenCalled();
  });

  // 3. Happy path
  it("llama a login y onSuccess con los datos correctos", async () => {
    const user = userEvent.setup();
    mockLogin.mockResolvedValueOnce(undefined);
    render(<LoginForm {...defaultProps} />);

    await user.type(screen.getByLabelText(/email/i), "test@example.com");
    await user.type(screen.getByLabelText(/contraseña/i), "password123");
    await user.click(screen.getByRole("button", { name: /iniciar sesión/i }));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith({
        email: "test@example.com",
        password: "password123",
      });
      expect(defaultProps.onSuccess).toHaveBeenCalled();
    });
  });

  // 4. Estado de carga
  it("deshabilita el botón de submit mientras se procesa", () => {
    mockUseAuth.mockReturnValue({
      login: mockLogin,
      isLoading: true,
      user: null,
      token: null,
      isAuthenticated: false,
      logout: jest.fn(),
      error: null,
    });

    render(<LoginForm {...defaultProps} />);
    const submitBtn = screen.getByRole("button", { name: /iniciar sesión/i });
    expect(submitBtn).toBeDisabled();
    expect(
      screen.getByRole("status", { name: /cargando/i }),
    ).toBeInTheDocument();
  });

  // 5. Error de API
  it("muestra el mensaje de error si la llamada a la API falla", async () => {
    const errorMessage = "Credenciales inválidas";
    // Simulamos que el hook devuelve un error tras el fallo
    mockUseAuth.mockReturnValue({
      login: mockLogin,
      isLoading: false,
      user: null,
      token: null,
      isAuthenticated: false,
      logout: jest.fn(),
      error: errorMessage,
    });

    render(<LoginForm {...defaultProps} />);

    expect(screen.getByText(errorMessage)).toBeInTheDocument();
  });
});
