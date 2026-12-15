import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { formatBRL } from '../utils/format';
import { useCart } from '../context/CartContext';

export function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <article className="product-card">
      <Link to={`/produtos/${product.slug}`} className="product-card__media">
        <img src={product.image} alt={product.name} />
        {product.badge && (
          <span className="product-card__badge">{product.badge}</span>
        )}
      </Link>

      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <h3 className="product-card__title">
          <Link to={`/produtos/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="product-card__desc">{product.shortDescription}</p>

        <div className="product-card__footer">
          <span className="product-card__price">{formatBRL(product.price)}</span>
          <div className="product-card__actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => addItem(product, 1)}
              aria-label={`Adicionar ${product.name} ao carrinho`}
              title="Adicionar rápido ao carrinho"
            >
              <ShoppingBag size={17} />
            </button>
            <Link
              to={`/produtos/${product.slug}`}
              className="btn btn--primary btn--sm"
            >
              Ver detalhes
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
