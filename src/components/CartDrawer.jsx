import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatBRL } from '../utils/format';
import { QuantitySelector } from './QuantitySelector';

export function CartDrawer() {
  const {
    items,
    subtotal,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const [orderDone, setOrderDone] = useState(false);

  if (!isOpen) return null;

  const freeShippingThreshold = 150;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleCheckout = () => {
    setOrderDone(true);
    clearCart();
  };

  const handleClose = () => {
    setOrderDone(false);
    closeCart();
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de compras"
      onClick={handleClose}
    >
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-drawer__header">
          <h2>Seu Carrinho</h2>
          <button
            type="button"
            className="icon-btn"
            onClick={handleClose}
            aria-label="Fechar carrinho"
          >
            <X size={18} />
          </button>
        </div>

        <div className="cart-drawer__body">
          {orderDone ? (
            <div className="empty-state">
              <CheckCircle2 size={44} color="#C58B52" style={{ margin: '0 auto' }} />
              <h3>Pedido recebido!</h3>
              <p>
                Sua seleção especial da Cookie House foi registrada. Nossa equipe
                preparará sua fornada fresca com todo cuidado.
              </p>
              <Link
                to="/produtos"
                className="btn btn--primary"
                onClick={handleClose}
              >
                Continuar explorando
              </Link>
            </div>
          ) : items.length === 0 ? (
            <div className="empty-state">
              <ShoppingBag size={40} color="#C58B52" style={{ margin: '0 auto' }} />
              <h3>Seu carrinho está vazio</h3>
              <p>
                Escolha seus cookies artesanais favoritos e monte um momento
                especial.
              </p>
              <Link
                to="/produtos"
                className="btn btn--primary"
                onClick={handleClose}
              >
                Conhecer produtos
              </Link>
            </div>
          ) : (
            <>
              <div className="form-feedback">
                <span>
                  {remainingForFreeShipping === 0
                    ? 'Você desbloqueou entrega cortesia na região metropolitana!'
                    : `Faltam ${formatBRL(remainingForFreeShipping)} para entrega cortesia.`}
                </span>
              </div>

              {items.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <div className="cart-item__top">
                      <div>
                        <p className="cart-item__title">{item.name}</p>
                        <small style={{ color: 'rgba(59, 36, 24, 0.7)' }}>
                          {item.weight}
                        </small>
                      </div>
                      <button
                        type="button"
                        className="cart-item__remove"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remover ${item.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="cart-item__bottom">
                      <QuantitySelector
                        size="sm"
                        value={item.quantity}
                        onChange={(qty) => updateQuantity(item.id, qty)}
                      />
                      <strong>{formatBRL(item.price * item.quantity)}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {items.length > 0 && !orderDone && (
          <div className="cart-drawer__footer">
            <div className="cart-summary-row">
              <span>Entrega estimada</span>
              <span>
                {remainingForFreeShipping === 0 ? 'Cortesia' : formatBRL(14.9)}
              </span>
            </div>
            <div className="cart-summary-row cart-summary-row--total">
              <span>Total</span>
              <span>
                {formatBRL(
                  subtotal + (remainingForFreeShipping === 0 ? 0 : 14.9)
                )}
              </span>
            </div>
            <button
              type="button"
              className="btn btn--primary btn--full"
              onClick={handleCheckout}
            >
              Finalizar pedido
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
