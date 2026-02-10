import type { ReactNode } from 'react';

interface AppLayoutProps {
  children: ReactNode;
}

const layoutStyles: React.CSSProperties = {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
};

const headerStyles: React.CSSProperties = {
  backgroundColor: '#1e40af',
  color: '#ffffff',
  padding: '1rem 2rem',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const logoStyles: React.CSSProperties = {
  fontSize: '1.25rem',
  fontWeight: 600,
  margin: 0,
};

const navStyles: React.CSSProperties = {
  display: 'flex',
  gap: '1.5rem',
};

const navLinkStyles: React.CSSProperties = {
  color: '#ffffff',
  textDecoration: 'none',
  fontSize: '0.875rem',
  opacity: 0.9,
};

const mainStyles: React.CSSProperties = {
  flex: 1,
  padding: '2rem',
  backgroundColor: '#f9fafb',
};

const footerStyles: React.CSSProperties = {
  backgroundColor: '#374151',
  color: '#9ca3af',
  padding: '1rem 2rem',
  fontSize: '0.75rem',
  textAlign: 'center',
};

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div style={layoutStyles}>
      <header style={headerStyles}>
        <h1 style={logoStyles}>Portal Interno</h1>
        <nav style={navStyles}>
          <a href="/" style={navLinkStyles}>
            Inicio
          </a>
          <a href="/dashboard" style={navLinkStyles}>
            Dashboard
          </a>
          <a href="/usuarios" style={navLinkStyles}>
            Usuarios
          </a>
          <a href="/configuracion" style={navLinkStyles}>
            Configuración
          </a>
        </nav>
      </header>

      <main style={mainStyles}>{children}</main>

      <footer style={footerStyles}>
        <p>&copy; 2024 Equipo Frontend - Portal de Gestión Interna</p>
      </footer>
    </div>
  );
}
