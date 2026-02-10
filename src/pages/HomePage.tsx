import { AppLayout } from '../components/layout/AppLayout';
import { Button } from '../components/ui/Button';

const containerStyles: React.CSSProperties = {
  maxWidth: '800px',
  margin: '0 auto',
};

const heroStyles: React.CSSProperties = {
  textAlign: 'center',
  marginBottom: '3rem',
};

const titleStyles: React.CSSProperties = {
  fontSize: '2.5rem',
  fontWeight: 700,
  color: '#111827',
  marginBottom: '1rem',
};

const subtitleStyles: React.CSSProperties = {
  fontSize: '1.125rem',
  color: '#6b7280',
  marginBottom: '2rem',
};

const cardGridStyles: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '1.5rem',
};

const cardStyles: React.CSSProperties = {
  backgroundColor: '#ffffff',
  borderRadius: '0.5rem',
  padding: '1.5rem',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
};

const cardTitleStyles: React.CSSProperties = {
  fontSize: '1.125rem',
  fontWeight: 600,
  color: '#111827',
  marginBottom: '0.5rem',
};

const cardDescStyles: React.CSSProperties = {
  fontSize: '0.875rem',
  color: '#6b7280',
  marginBottom: '1rem',
};

export function HomePage() {
  return (
    <AppLayout>
      <div style={containerStyles}>
        <section style={heroStyles}>
          <h2 style={titleStyles}>Bienvenido al Portal de Gestión</h2>
          <p style={subtitleStyles}>
            Gestiona usuarios, proyectos y recursos desde un único lugar.
          </p>
          <Button variant="primary">Comenzar</Button>
        </section>

        <section style={cardGridStyles}>
          <article style={cardStyles}>
            <h3 style={cardTitleStyles}>Gestión de Usuarios</h3>
            <p style={cardDescStyles}>
              Administra los permisos y accesos de los miembros del equipo.
            </p>
            <Button variant="secondary">Ver usuarios</Button>
          </article>

          <article style={cardStyles}>
            <h3 style={cardTitleStyles}>Proyectos Activos</h3>
            <p style={cardDescStyles}>
              Revisa el estado de los proyectos en curso y sus métricas.
            </p>
            <Button variant="secondary">Ver proyectos</Button>
          </article>

          <article style={cardStyles}>
            <h3 style={cardTitleStyles}>Reportes</h3>
            <p style={cardDescStyles}>
              Genera informes detallados sobre el rendimiento del equipo.
            </p>
            <Button variant="secondary">Ver reportes</Button>
          </article>
        </section>
      </div>
    </AppLayout>
  );
}
