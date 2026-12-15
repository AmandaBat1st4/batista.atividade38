import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

function CookieLogoMark() {
  return (
    <span className="brand-logo__mark" aria-hidden="true">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12C2.5 17.25 6.75 21.5 12 21.5C17.25 21.5 21.5 17.25 21.5 12C20.1 12 19 10.9 19 9.5C19 9.15 19.08 8.8 19.2 8.5C17.8 8.4 16.7 7.25 16.7 5.85C16.7 5.35 16.85 4.88 17.1 4.48C15.65 3.24 13.9 2.5 12 2.5Z"
          fill="#3B2418"
        />
        <circle cx="8.5" cy="9" r="1.4" fill="#F3E9D7" />
        <circle cx="13.5" cy="8" r="1.2" fill="#F3E9D7" />
        <circle cx="15" cy="14" r="1.5" fill="#F3E9D7" />
        <circle cx="9.2" cy="15" r="1.35" fill="#F3E9D7" />
        <circle cx="12" cy="11.8" r="1" fill="#C58B52" />
      </svg>
    </span>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, openCart } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/' && location.hash !== '#contato';
  const isProducts = location.pathname.startsWith('/produtos');
  const isContact = location.pathname === '/' && location.hash === '#contato';

  const handleContactClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById('contato');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      navigate('/#contato', { replace: true });
    } else {
      navigate('/#contato');
    }
  };

  const handleHomeClick = () => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand-logo" onClick={handleHomeClick}>
          <CookieLogoMark />
          <span className="brand-logo__text">
            <span className="brand-logo__name">Cookie House</span>
            <span className="brand-logo__tag">Confeitaria Artesanal</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Navegação principal">
          <Link
            to="/"
            onClick={handleHomeClick}
            className={`site-nav__link ${isHome ? 'site-nav__link--active' : ''}`}
          >
            Início
          </Link>
          <Link
            to="/produtos"
            className={`site-nav__link ${isProducts ? 'site-nav__link--active' : ''}`}
          >
            Produtos
          </Link>
          <a
            href="/#contato"
            onClick={handleContactClick}
            className={`site-nav__link ${isContact ? 'site-nav__link--active' : ''}`}
          >
            Contato
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="cart-trigger"
            onClick={openCart}
            aria-label={`Abrir carrinho com ${totalItems} itens`}
          >
            <ShoppingBag size={18} />
            <span className="cart-trigger__label">Carrinho</span>
            <span className="cart-trigger__count">{totalItems}</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mobile-nav" aria-label="Navegação mobile">
          <Link
            to="/"
            onClick={handleHomeClick}
            className={isHome ? 'active' : ''}
          >
            Início
          </Link>
          <Link
            to="/produtos"
            onClick={() => setMobileOpen(false)}
            className={isProducts ? 'active' : ''}
          >
            Produtos
          </Link>
          <a
            href="/#contato"
            onClick={handleContactClick}
            className={isContact ? 'active' : ''}
          >
            Contato
          </a>
        </nav>
      )}
    </header>
  );
}
