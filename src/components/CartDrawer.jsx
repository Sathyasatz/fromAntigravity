import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    cartTotal
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="cart-overlay">
      <div className="cart-backdrop" onClick={() => setIsCartOpen(false)} />
      <div className="cart-drawer animate-slide-in">
        <div className="cart-header flex-center">
          <h2>Shopping Cart</h2>
          <button onClick={() => setIsCartOpen(false)} className="close-btn">
            <X size={24} />
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart text-center">
              <p>Your cart is empty.</p>
              <button
                className="btn btn-primary"
                onClick={() => setIsCartOpen(false)}
                style={{ marginTop: '1rem' }}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="item-img" />
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <p className="item-price">${item.price.toFixed(2)}</p>
                  <div className="quantity-controls flex-center">
                    <button onClick={() => updateQuantity(item.id, -1)}>
                      <Minus size={16} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="flex-center" style={{ justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span>Subtotal</span>
              <span className="total-price">${cartTotal.toFixed(2)}</span>
            </div>
            <button className="btn btn-primary" style={{ width: '100%' }}>
              Checkout
            </button>
          </div>
        )}
      </div>

      <style>{`
        .cart-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          justify-content: flex-end;
        }

        .cart-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(4px);
        }

        .cart-drawer {
          position: relative;
          width: 100%;
          max-width: 400px;
          background: var(--white);
          height: 100%;
          display: flex;
          flex-direction: column;
          box-shadow: -4px 0 24px rgba(0,0,0,0.1);
        }

        .cart-header {
          padding: 1.5rem;
          border-bottom: 1px solid var(--light);
          justify-content: space-between;
        }

        .cart-items {
          flex: 1;
          overflow-y: auto;
          padding: 1.5rem;
        }

        .cart-item {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--light);
          position: relative;
        }

        .item-img {
          width: 80px;
          height: 80px;
          object-fit: cover;
          border-radius: var(--radius-sm);
        }

        .item-details h4 {
          font-size: 0.9rem;
          margin-bottom: 0.25rem;
        }

        .item-price {
          color: var(--primary);
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .quantity-controls {
          background: var(--light);
          border-radius: var(--radius-full);
          padding: 0.25rem;
          gap: 0.75rem;
          display: inline-flex;
        }

        .quantity-controls button {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--dark);
        }

        .remove-btn {
          position: absolute;
          top: 0;
          right: 0;
          color: var(--gray);
          background: none;
        }

        .remove-btn:hover {
          color: var(--primary);
        }

        .cart-footer {
          padding: 1.5rem;
          border-top: 1px solid var(--light);
          background: var(--light);
        }

        .total-price {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--dark);
        }

        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        .animate-slide-in {
          animation: slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>
    </div>
  );
};

export default CartDrawer;
