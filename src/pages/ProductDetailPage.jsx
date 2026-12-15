import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Cookie,
  MapPin,
  Scale,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatBRL } from '../utils/format';
import { QuantitySelector } from '../components/QuantitySelector';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';

export function ProductDetailPage() {
  const { slug } = useParams();
  const { addItem, openCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = PRODUCTS.find((item) => item.slug === slug);

  useEffect(() => {
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!product) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <Cookie size={46} color="#C58B52" style={{ margin: '0 auto' }} />
            <h3>Produto não encontrado</h3>
            <p>
              O cookie que você procurou não está disponível no momento ou foi
              movido.
            </p>
            <Link to="/produtos" className="btn btn--primary">
              <ArrowLeft size={16} />
              Voltar para listagem de produtos
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const relatedProducts = PRODUCTS.filter(
    (item) => item.id !== product.id
  ).slice(0, 3);

  const handleAddToCart = () => {
    addItem(product, quantity);
    openCart();
  };

  return (
    <section className="section">
      <div className="container">
        <div className="detail-back-row">
          <Link to="/produtos" className="btn btn--outline btn--sm">
            <ArrowLeft size={16} />
            Voltar para a listagem de produtos
          </Link>
        </div>

        <div className="detail-grid">
          <div className="detail-media">
            <img src={product.image} alt={product.name} />
          </div>

          <div>
            <div className="detail-info__badges">
              <span className="tag-pill">{product.category}</span>
              {product.badge && (
                <span className="tag-pill">
                  <Sparkles size={13} />
                  {product.badge}
                </span>
              )}
            </div>

            <h1 className="detail-info__title">{product.name}</h1>

            <div className="detail-info__price">{formatBRL(product.price)}</div>

            <p className="detail-info__description">
              {product.fullDescription}
            </p>

            <div className="detail-specs">
              <div className="spec-box">
                <div className="spec-box__label">
                  <Scale size={14} />
                  Peso
                </div>
                <div className="spec-box__value">{product.weight}</div>
              </div>

              <div className="spec-box">
                <div className="spec-box__label">
                  <MapPin size={14} />
                  Origem
                </div>
                <div className="spec-box__value">{product.origin}</div>
              </div>
            </div>

            <div className="detail-characteristics">
              <h3>Características do Cookie</h3>
              <ul className="characteristics-list">
                {product.characteristics.map((trait) => (
                  <li key={trait}>
                    <Check size={17} />
                    <span>{trait}</span>
                  </li>
                ))}
              </ul>
              <p
                style={{
                  margin: '1rem 0 0',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid rgba(59, 36, 24, 0.12)',
                  fontSize: '0.84rem',
                  color: 'rgba(59, 36, 24, 0.72)',
                }}
              >
                <strong>Alergênicos:</strong> {product.allergens} ·{' '}
                <strong>Preparo:</strong> {product.bakingNotes}.
              </p>
            </div>

            <div className="detail-purchase">
              <QuantitySelector
                value={quantity}
                onChange={setQuantity}
                label="Selecionar quantidade"
              />

              <button
                type="button"
                className="btn btn--primary"
                onClick={handleAddToCart}
                style={{ flex: '1 1 220px' }}
              >
                <ShoppingBag size={18} />
                Adicionar ao carrinho —{' '}
                {formatBRL(product.price * quantity)}
              </button>
            </div>
          </div>
        </div>

        <div className="related-section">
          <div className="section-header">
            <span className="section-eyebrow">Continue provando</span>
            <h2 className="section-title">Você também pode gostar</h2>
          </div>

          <div className="products-grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
