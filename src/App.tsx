import './App.css';

const products = [
  {
    name: 'Pearl Embellished Kurta',
    price: '$85',
    description: 'Elegant hand-embroidered kurta for festive and wedding events.',
    tag: 'Best seller',
  },
  {
    name: 'Silk Layered Lehenga',
    price: '$180',
    description: 'Satin silk lehenga with contemporary gold accents.',
    tag: 'New arrival',
  },
  {
    name: 'Printed Summer Saree',
    price: '$45',
    description: 'Lightweight saree for daytime parties and brunches.',
    tag: 'Trending',
  },
];

function App() {
  return (
    <div className="app-shell">
      <header className="hero-panel">
        <div>
          <span className="badge">Hetvik Collection</span>
          <h1>Style meets tradition</h1>
          <p>
            Discover curated ethnic wear, modern festive essentials, and designer accessories for every celebration.
          </p>
          <div className="hero-actions">
            <button className="primary-btn">Shop the Collection</button>
            <button className="secondary-btn">Explore Deals</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-card">
            <span>Signature Drop</span>
            <strong>Royal Embroidered Anarkali</strong>
          </div>
        </div>
      </header>

      <section className="sections-grid">
        <article className="feature-card">
          <h2>Designers choice</h2>
          <p>Handpicked ethnic looks made for premium comfort and show-stopping style.</p>
        </article>
        <article className="feature-card highlight-card">
          <h2>Free shipping</h2>
          <p>Enjoy express delivery on orders over $99 across India.</p>
        </article>
        <article className="feature-card">
          <h2>New fabrics</h2>
          <p>Explore breathable linens, rich silks, and season-right premium blends.</p>
        </article>
      </section>

      <section className="products-section">
        <div className="section-header">
          <div>
            <p className="overline">Featured styles</p>
            <h2>Shop curated festive wear</h2>
          </div>
          <button className="text-btn">View all</button>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <div key={product.name} className="product-card">
              <div className="product-badge">{product.tag}</div>
              <div className="product-preview" />
              <div className="product-body">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-footer">
                  <span className="product-price">{product.price}</span>
                  <button className="card-btn">Add to cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="newsletter-section">
        <div>
          <p className="overline">Exclusive preview</p>
          <h2>Stay ahead with new launches</h2>
          <p>Subscribe for early access to collections, style drops, and festive offers.</p>
        </div>
        <form className="newsletter-form" onSubmit={(event) => event.preventDefault()}>
          <input type="email" placeholder="Enter your email" aria-label="Email address" />
          <button className="primary-btn">Subscribe</button>
        </form>
      </section>
    </div>
  );
}

export default App;
