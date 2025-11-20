import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { config } from '../config';
import ProductCard from '../components/ProductCard';

const Products = () => {
    const [searchParams] = useSearchParams();
    const [activeCategory, setActiveCategory] = useState('all');
    const [products, setProducts] = useState(config.products);

    useEffect(() => {
        const category = searchParams.get('category');
        if (category) {
            setActiveCategory(category);
            setProducts(config.products.filter(p => p.category === category));
        } else {
            setActiveCategory('all');
            setProducts(config.products);
        }
    }, [searchParams]);

    const filterProducts = (category) => {
        setActiveCategory(category);
        if (category === 'all') {
            setProducts(config.products);
        } else {
            setProducts(config.products.filter(p => p.category === category));
        }
    };

    return (
        <div className="container section" style={{ marginTop: '2rem' }}>
            <div className="header text-center" style={{ marginBottom: '3rem' }}>
                <h1>Our Collection</h1>
                <p style={{ color: 'var(--gray)', maxWidth: '600px', margin: '1rem auto' }}>
                    Explore our latest arrivals for every occasion. From school days to play dates.
                </p>
            </div>

            {/* Filters */}
            <div className="filters flex-center" style={{ marginBottom: '3rem', flexWrap: 'wrap' }}>
                <button
                    className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
                    onClick={() => filterProducts('all')}
                >
                    All Items
                </button>
                {config.categories.map(cat => (
                    <button
                        key={cat.id}
                        className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                        onClick={() => filterProducts(cat.id)}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>

            {/* Product Grid */}
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {products.length === 0 && (
                <div className="text-center" style={{ padding: '4rem' }}>
                    <h3>No products found in this category.</h3>
                </div>
            )}

            <style>{`
        .filter-btn {
          padding: 0.75rem 1.5rem;
          border-radius: var(--radius-full);
          background: var(--white);
          border: 1px solid var(--light);
          color: var(--gray);
          font-weight: 600;
          transition: var(--transition);
        }

        .filter-btn:hover, .filter-btn.active {
          background: var(--dark);
          color: var(--white);
          border-color: var(--dark);
        }
      `}</style>
        </div>
    );
};

export default Products;
