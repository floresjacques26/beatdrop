import { X, ShoppingCart, Trash2, CreditCard } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Cart() {
  const { cart, cartOpen, setCartOpen, removeFromCart, cartTotal } = useApp();

  if (!cartOpen) return null;

  return (
    <>
      <div className="cart-overlay" onClick={() => setCartOpen(false)} />
      <div className="cart-drawer">
        <div className="cart-header">
          <div className="cart-title">
            <ShoppingCart size={20} />
            <span>Carrinho ({cart.length})</span>
          </div>
          <button className="cart-close" onClick={() => setCartOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <ShoppingCart size={48} strokeWidth={1} />
              <p>Seu carrinho está vazio</p>
              <span>Adicione beats para comprar</span>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.key} className="cart-item">
                <img src={item.cover} alt={item.title} />
                <div className="cart-item-info">
                  <span className="cart-item-title">{item.title}</span>
                  <span className="cart-item-producer">{item.producer}</span>
                  <span className="cart-item-license">{item.license.name} — {item.license.desc}</span>
                </div>
                <div className="cart-item-right">
                  <span className="cart-item-price">R$ {item.license.price.toFixed(2)}</span>
                  <button className="cart-remove" onClick={() => removeFromCart(item.key)}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <span className="cart-total-value">R$ {cartTotal.toFixed(2)}</span>
            </div>
            <button className="btn-checkout">
              <CreditCard size={18} />
              Finalizar Compra
            </button>
            <div className="cart-payment-methods">
              <span>💳 Cartão</span>
              <span>⚡ PIX</span>
              <span>📄 Boleto</span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
