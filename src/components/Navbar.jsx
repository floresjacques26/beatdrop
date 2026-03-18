import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Music2, Menu, X, Search, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { cart, setCartOpen, favorites } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Início' },
    { to: '/feed', label: 'Explorar' },
    { to: '/producers', label: 'Produtores' },
    { to: '/playlists', label: 'Playlists' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo">
          <Music2 size={26} />
          <span>BeatDrop</span>
        </Link>

        <ul className="nav-links desktop-only">
          {navLinks.map(l => (
            <li key={l.to}>
              <Link to={l.to} className={location.pathname === l.to ? 'active' : ''}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <Link to="/feed" className="nav-icon-btn desktop-only" title="Buscar">
            <Search size={20} />
          </Link>
          <button className="nav-icon-btn desktop-only" title="Favoritos">
            <Heart size={20} />
            {favorites.length > 0 && <span className="badge">{favorites.length}</span>}
          </button>
          <button className="nav-icon-btn" onClick={() => setCartOpen(true)} title="Carrinho">
            <ShoppingCart size={20} />
            {cart.length > 0 && <span className="badge">{cart.length}</span>}
          </button>
          <Link to="/login" className="btn-outline desktop-only">Entrar</Link>
          <Link to="/register" className="btn-primary desktop-only">Registrar</Link>
          <button className="nav-icon-btn mobile-only" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          {navLinks.map(l => (
            <Link key={l.to} to={l.to} onClick={() => setMenuOpen(false)}>
              {l.label}
            </Link>
          ))}
          <div className="mobile-menu-actions">
            <Link to="/login" className="btn-outline" onClick={() => setMenuOpen(false)}>Entrar</Link>
            <Link to="/register" className="btn-primary" onClick={() => setMenuOpen(false)}>Registrar</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
