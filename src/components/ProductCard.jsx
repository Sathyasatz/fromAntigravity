import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <div className="image-wrapper">
        <img src={product.image} alt={product.name} loading="lazy" />
        <button
          className="add-btn"
          onClick={() => addToCart(product)}
          aria-label="Add to cart"
        >
          <Plus size={20} />
        </button>
      </div>
      <div className="product-info">
        <span className="category-tag">{product.category}</span>
        <h3>{product.name}</h3>
        <div className="flex-center" style={{ justifyContent: 'space-between' }}>
          <p className="price">${product.price.toFixed(2)}</p>
          <span className="age-tag">{product.ageGroup} yrs</span>
        </div>
      </div>

      <style>{`
        .product-card {
          background: var(--white);
          border-radius: var(--radius-md);
          overflow: hidden;
          transition: var(--transition);
          box-shadow: var(--shadow-sm);
        }

        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
        }

        .image-wrapper {
          position: relative;
          aspect-ratio: 3/4;
          overflow: hidden;
          background: var(--light);
        }

        .image-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .product-card:hover .image-wrapper img {
          transform: scale(1.05);
        }

        .add-btn {
          position: absolute;
          bottom: 1rem;
          right: 1rem;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--white);
          color: var(--dark);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-md);
          transform: translateY(100px);
          transition: var(--transition);
        }

        .product-card:hover .add-btn {
          transform: translateY(0);
        }

        .add-btn:hover {
          background: var(--primary);
          color: var(--white);
        }

        .product-info {
          padding: 1.25rem;
        }

        .category-tag {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--gray);
          margin-bottom: 0.5rem;
          display: block;
        }

        .product-info h3 {
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
          color: var(--dark);
        }

        .price {
          font-weight: 700;
          color: var(--primary);
          font-size: 1.2rem;
        }

        .age-tag {
          font-size: 0.8rem;
          background: var(--light);
          padding: 0.25rem 0.5rem;
          border-radius: var(--radius-sm);
          color: var(--dark);
        }
      `}</style>
    </div>
  );
};

export default ProductCard;
