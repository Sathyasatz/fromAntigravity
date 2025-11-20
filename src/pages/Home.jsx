import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { config } from '../config';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const featuredProducts = config.products.slice(0, 4);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content container">
          <div className="hero-text animate-fade-in">
            <h1>{config.hero.title}</h1>
            <p>{config.hero.subtitle}</p>
            <Link to="/products" className="btn btn-primary">
              {config.hero.cta} <ArrowRight size={20} />
            </Link>
          </div>
        </div>
        <div className="hero-image-container">
          <img src={config.hero.image} alt="Kids Fashion" className="hero-img" />
        </div>
      </section>

      {/* Categories */}
      <section className="section container">
        <h2 className="text-center" style={{ marginBottom: '3rem' }}>Shop by Category</h2>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          {config.categories.map(cat => (
            <Link to={`/products?category=${cat.id}`} key={cat.id} className="category-card">
              <img src={cat.image} alt={cat.name} />
              <div className="category-overlay">
                <h3>{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="section container" style={{ background: 'var(--light)', borderRadius: 'var(--radius-lg)', padding: '4rem 2rem' }}>
        <div className="flex-center" style={{ justifyContent: 'space-between', marginBottom: '2rem' }}>
          <h2>Trending Now</h2>
          <Link to="/products" className="btn btn-secondary">View All</Link>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <style>{`
        .hero {
          position: relative;
          min-height: 80vh;
          display: flex;
          align-items: center;
          overflow: hidden;
          background: var(--light);
        }

        .hero-content {
          position: relative;
          z-index: 2;
          width: 100%;
        }

        .hero-text {
          max-width: 600px;
          background: rgba(255,255,255,0.8);
          backdrop-filter: blur(10px);
          padding: 3rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
        }

        .hero h1 {
          font-size: 3.5rem;
          margin-bottom: 1rem;
          color: var(--dark);
        }

        .hero p {
          font-size: 1.25rem;
          color: var(--gray);
          margin-bottom: 2rem;
        }

        .hero-image-container {
          position: absolute;
          top: 0;
          right: 0;
          width: 60%;
          height: 100%;
          z-index: 1;
        }

        .hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          mask-image: linear-gradient(to right, transparent, black 20%);
        }

        .category-card {
          position: relative;
          height: 400px;
          border-radius: var(--radius-md);
          overflow: hidden;
          display: block;
        }

        .category-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .category-card:hover img {
          transform: scale(1.05);
        }

        .category-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.6), transparent);
          display: flex;
          align-items: flex-end;
          padding: 2rem;
        }

        .category-overlay h3 {
          color: white;
          font-size: 2rem;
        }

        @media (max-width: 768px) {
          .hero {
            min-height: auto;
            flex-direction: column;
            padding-top: 80px;
          }
          
          .hero-image-container {
            position: relative;
            width: 100%;
            height: 300px;
            mask-image: none;
          }

          .hero-text {
            background: none;
            box-shadow: none;
            padding: 2rem 1rem;
            text-align: center;
          }

          .hero h1 {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
