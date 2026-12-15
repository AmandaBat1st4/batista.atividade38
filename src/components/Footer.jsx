import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useCart } from '../context/CartContext';

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  const { showToast } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSocialClick = (e, network) => {
    e.preventDefault();
    showToast(`Siga a Cookie House no ${network}: @cookiehouse.oficial`);
  };

  const handleContactAnchor = (e) => {
    e.preventDefault();
    if (location.pathname === '/') {
      document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#contato');
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo">
              <span className="brand-logo__text">
                <span className="brand-logo__name">Cookie House</span>
                <span className="brand-logo__tag">Confeitaria Artesanal</span>
              </span>
            </Link>
            <p className="footer-about">
              Cookies especiais assados diariamente com ingredientes selecionados,
              textura memorável e atenção a cada detalhe para tornar seus momentos
              ainda mais doces.
            </p>
            <div className="social-row">
              <a
                href="#instagram"
                className="social-link"
                aria-label="Instagram Cookie House"
                onClick={(e) => handleSocialClick(e, 'Instagram')}
              >
                <InstagramIcon />
              </a>
              <a
                href="#whatsapp"
                className="social-link"
                aria-label="WhatsApp Cookie House"
                onClick={(e) => handleSocialClick(e, 'WhatsApp')}
              >
                <MessageCircle size={18} />
              </a>
              <a
                href="mailto:ola@cookiehouse.com.br"
                className="social-link"
                aria-label="Enviar e-mail para Cookie House"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Navegação</h3>
            <ul className="footer-links">
              <li>
                <Link to="/">Início</Link>
              </li>
              <li>
                <Link to="/produtos">Nossos Produtos</Link>
              </li>
              <li>
                <Link to="/produtos/kit-degustacao-de-cookie">
                  Kit Degustação
                </Link>
              </li>
              <li>
                <a href="/#contato" onClick={handleContactAnchor}>
                  Contato & Encomendas
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Atendimento</h3>
            <ul className="footer-links">
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <MapPin size={15} color="#C58B52" />
                <span>Rua das Palmeiras, 418 — Jardins, SP</span>
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Phone size={15} color="#C58B52" />
                <a href="tel:+5511999994180">(11) 99999-4180</a>
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Mail size={15} color="#C58B52" />
                <a href="mailto:ola@cookiehouse.com.br">
                  ola@cookiehouse.com.br
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Horário da Fornada</h3>
            <ul className="footer-links">
              <li>Terça a Sexta: 10h às 20h</li>
              <li>Sábados: 10h às 21h</li>
              <li>Domingos e Feriados: 11h às 18h</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Cookie House. Todos os direitos
            reservados.
          </span>
          <span>Feito artesanalmente com chocolate nobre e manteiga extra.</span>
        </div>
      </div>
    </footer>
  );
}
