import { Outlet, Link } from 'react-router-dom';
import './Layout.scss';

export function Layout() {
  return (
    <div className="esqueleto">
      <header className="esqueleto__cabecalho">
        <div className="esqueleto__contentor">
          <Link to="/" className="esqueleto__logotipo">
            TechSolutions
          </Link>
          <nav className="esqueleto__navegacao">
            <Link to="/" className="esqueleto__ligacao">
              Painel de Controlo
            </Link>
          </nav>
        </div>
      </header>
      <main className="esqueleto__principal">
        <div className="esqueleto__contentor">
          <Outlet />
        </div>
      </main>
      <footer className="esqueleto__rodape">
        <div className="esqueleto__contentor">
          <p>TechSolutions — Gestão de Projetos © 2026</p>
        </div>
      </footer>
    </div>
  );
}
