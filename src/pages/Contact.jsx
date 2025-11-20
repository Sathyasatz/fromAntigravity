import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { config } from '../config';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <div className="container section" style={{ marginTop: '2rem' }}>
      <div className="contact-grid">
        <div className="contact-info">
          <h1>Get in Touch</h1>
          <p style={{ marginBottom: '2rem', color: 'var(--gray)' }}>
            Have questions about sizing or shipping? We&apos;re here to help!
          </p>

          <div className="info-item">
            <div className="icon-box"><Mail size={20} /></div>
            <div>
              <p>We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.</p>
            </div>
          </div>

          <div className="info-item">
            <div className="icon-box"><Phone size={20} /></div>
            <div>
              <h4>Call Us</h4>
              <p>{config.contact.phone}</p>
              <p style={{ fontSize: '0.9rem', color: 'var(--gray)', marginTop: '0.5rem' }}>
                CEO: {config.contact.ceo}
              </p>
            </div>
          </div>

          <div className="info-item">
            <div className="icon-box"><MapPin size={20} /></div>
            <div>
              <h4>Visit Us</h4>
              <p>{config.contact.address}</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input type="text" required placeholder="Your name" />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" required placeholder="Your email" />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea rows="5" required placeholder="How can we help?"></textarea>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Send Message <Send size={18} />
          </button>
        </form>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }

        .info-item {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          align-items: center;
        }

        .icon-box {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: var(--light);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .contact-form {
          background: var(--white);
          padding: 2rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .form-group input, .form-group textarea {
          width: 100%;
          padding: 0.75rem;
          border: 2px solid var(--light);
          border-radius: var(--radius-sm);
          font-family: var(--font-main);
          transition: var(--transition);
        }

        .form-group input:focus, .form-group textarea:focus {
          border-color: var(--primary);
          outline: none;
        }

        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Contact;
