import { config } from '../config';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 className="footer-logo">{config.siteName}</h3>
            <p className="footer-desc">Premium fashion for the little trendsetters.</p>
          </div>

          <div>
            <h4>Shop</h4>
            <ul className="footer-links">
              <li><a href="/products">All Products</a></li>
              <li><a href="/products?category=school">School Uniforms</a></li>
              <li><a href="/products?category=casual">Casual Wear</a></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul className="footer-links">
              <li>{config.contact.email}</li>
              <li>{config.contact.phone}</li>
              <li>{config.contact.address}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom text-center">
          <p>&copy; {new Date().getFullYear()} {config.siteName}. All rights reserved.</p>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--dark);
          color: var(--white);
          padding: var(--spacing-lg) 0 var(--spacing-md);
          margin-top: auto;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-lg);
        }

        .footer-logo {
          color: var(--primary);
          font-size: 1.5rem;
          margin-bottom: var(--spacing-sm);
        }

        .footer-desc {
          color: var(--gray);
          max-width: 300px;
        }

        h4 {
          margin-bottom: var(--spacing-sm);
          color: var(--white);
        }

        .footer-links {
          list-style: none;
        }

        .footer-links li {
          margin-bottom: 0.5rem;
          color: var(--gray);
        }

        .footer-links a:hover {
          color: var(--primary);
        }

        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: var(--spacing-md);
          color: var(--gray);
          font-size: 0.9rem;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
