import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  Gift,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import heroBannerImg from '../assets/images/hero-banner.jpg';
import { PRODUCTS, STORE_FEATURES } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';

const FEATURE_ICONS = {
  award: Award,
  flame: Flame,
  sparkles: Sparkles,
  gift: Gift,
};

export function HomePage() {
  const location = useLocation();
  const { showToast } = useCart();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const featuredProducts = PRODUCTS.filter((product) => product.featured).slice(
    0,
    3
  );

  useEffect(() => {
    if (location.hash === '#contato') {
      const el = document.getElementById('contato');
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    }
  }, [location.hash]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      showToast('Preencha todos os campos antes de enviar.');
      return;
    }
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    showToast('Mensagem enviada com sucesso para a Cookie House!');
  };

  return (
    <>
      {/* Banner Principal */}
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <span className="hero__badge">
              <Sparkles size={14} />
              Fornada Artesanal Diária
            </span>

            <h1 className="hero__title">
              Seu momento especial começa com um <span>bom cookie</span>
            </h1>

            <p className="hero__subtitle">
              Cookies altos, macios por dentro e dourados por fora, feitos com
              chocolate belga, manteiga extra e recheios artesanais preparados
              todos os dias na Cookie House.
            </p>

            <div className="hero__actions">
              <Link to="/produtos" className="btn btn--primary">
                Conheça nossos produtos
                <ArrowRight size={18} />
              </Link>
              <a href="#diferenciais" className="btn btn--outline-light">
                Nossos diferenciais
              </a>
            </div>

            <div className="hero__stats">
              <div>
                <span className="hero__stat-value">100%</span>
                <span className="hero__stat-label">Manteiga e cacau nobre</span>
              </div>
              <div>
                <span className="hero__stat-value">160g+</span>
                <span className="hero__stat-label">Por cookie artesanal</span>
              </div>
              <div>
                <span className="hero__stat-value">Diária</span>
                <span className="hero__stat-label">Produção em pequenos lotes</span>
              </div>
            </div>
          </div>

          <div className="hero__media">
            <div className="hero__image-frame">
              <img
                src={heroBannerImg}
                alt="Cookie artesanal Cookie House partido ao meio com chocolate derretido"
              />
            </div>

            <div className="hero__floating-card">
              <span className="hero__floating-icon">
                <Award size={19} />
              </span>
              <div>
                <strong>Receita Exclusiva</strong>
                <span>Textura macia e casquinha dourada</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais da Loja */}
      <section id="diferenciais" className="section features-section">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="section-eyebrow">Por que escolher a Cookie House</span>
            <h2 className="section-title">
              Confeitaria autoral em cada fornada
            </h2>
            <p className="section-subtitle">
              Cuidamos da escolha de cada ingrediente ao ponto exato do forno
              para entregar uma experiência memorável da primeira à última
              mordida.
            </p>
          </div>

          <div className="features-grid">
            {STORE_FEATURES.map((feature) => {
              const Icon = FEATURE_ICONS[feature.icon] || Award;
              return (
                <article key={feature.id} className="feature-card">
                  <div className="feature-card__icon">
                    <Icon size={22} />
                  </div>
                  <h3 className="feature-card__title">{feature.title}</h3>
                  <p className="feature-card__text">{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Produtos em Destaque */}
      <section className="section">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="section-eyebrow">Seleção da Casa</span>
            <h2 className="section-title">Produtos em destaque</h2>
            <p className="section-subtitle">
              Os sabores mais amados pelos nossos clientes, prontos para
              acompanhar seu café ou transformar um presente.
            </p>
          </div>

          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="section-cta">
            <Link to="/produtos" className="btn btn--dark">
              Ver catálogo completo
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Seção de Contato */}
      <section id="contato" className="section contact-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Fale com a gente</span>
            <h2 className="section-title">Encomendas, eventos e contato</h2>
            <p className="section-subtitle">
              Quer montar kits personalizados para sua empresa, evento ou tirar
              alguma dúvida sobre nossos sabores? Envie sua mensagem.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-info-card">
              <h3>Ateliê Cookie House</h3>
              <p>
                Nossa cozinha artesanal funciona de terça a domingo com retirada
                no balcão e entregas programadas.
              </p>

              <div className="contact-list">
                <div className="contact-list__item">
                  <span className="contact-list__icon">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <strong>Endereço</strong>
                    <span>Rua das Palmeiras, 418 — Jardins, São Paulo/SP</span>
                  </div>
                </div>

                <div className="contact-list__item">
                  <span className="contact-list__icon">
                    <Phone size={18} />
                  </span>
                  <div>
                    <strong>Telefone & WhatsApp</strong>
                    <span>(11) 99999-4180</span>
                  </div>
                </div>

                <div className="contact-list__item">
                  <span className="contact-list__icon">
                    <Mail size={18} />
                  </span>
                  <div>
                    <strong>E-mail</strong>
                    <span>ola@cookiehouse.com.br</span>
                  </div>
                </div>

                <div className="contact-list__item">
                  <span className="contact-list__icon">
                    <Clock size={18} />
                  </span>
                  <div>
                    <strong>Horário</strong>
                    <span>Terça a Sábado: 10h às 20h · Domingos: 11h às 18h</span>
                  </div>
                </div>
              </div>
            </div>

            <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="contact-name">Nome completo</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Seu nome"
                    value={formData.name}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormData((prev) => ({ ...prev, name: e.target.value }));
                    }}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">E-mail</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="voce@exemplo.com"
                    value={formData.email}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormData((prev) => ({ ...prev, email: e.target.value }));
                    }}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Mensagem</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Conte sobre seu pedido, evento ou dúvida..."
                    value={formData.message}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormData((prev) => ({ ...prev, message: e.target.value }));
                    }}
                    required
                  />
                </div>

                {submitted && (
                  <div className="form-feedback" role="status">
                    <CheckCircle2 size={18} color="#A9713B" />
                    <span>
                      Recebemos sua mensagem! Responderemos em breve pelo seu
                      e-mail.
                    </span>
                  </div>
                )}

                <button type="submit" className="btn btn--primary">
                  Enviar mensagem
                  <Send size={16} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
