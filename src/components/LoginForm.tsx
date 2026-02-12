import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { loginSchema, type LoginFormData } from "@/utils/validators";

import styles from "./LoginForm.module.css";

interface LoginFormProps {
  onSuccess: () => void;
}

const LoginForm = ({ onSuccess }: LoginFormProps) => {
  const { login, isLoading, error: apiError } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data);
      onSuccess();
    } catch (error) {
      // El error se gestiona a través del estado de useAuth y se muestra en el UI
      console.error("Login failed:", error);
    }
  };

  return (
    <div className={styles.formContainer}>
      <h2 className={styles.title}>Iniciar Sesión</h2>
      <p className={styles.subtitle}>Introduce tus credenciales para acceder</p>

      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        {apiError && <div className={styles.generalError}>{apiError}</div>}

        <Input
          label="Email"
          type="email"
          placeholder="ejemplo@empresa.com"
          error={errors.email?.message}
          {...register("email")}
        />

        <Input
          label="Contraseña"
          type="password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register("password")}
        />

        <Button
          type="submit"
          loading={isLoading}
          style={{ marginTop: "0.5rem" }}
        >
          Iniciar Sesión
        </Button>
      </form>
    </div>
  );
};

export default LoginForm;
