import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import Stats from '../components/Stats';
import Features from '../components/Features';
import Process from '../components/Process';
import Contact from '../components/Contact';
import { useProducts } from '../context/ProductContext';

const Home = () => {
  const { products } = useProducts();

  return (
    <div className="home-page">
      <Hero />



      <Stats />

      <section className="product-section container section-padding" id="boutique">
        <div className="section-header">
          <span className="subtitle text-sans">Curated Collection</span>
          <h2 className="title text-serif">Latest Arrivals</h2>
        </div>

        <div className="product-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </section>

      <Process />
      <Features />
      <Contact />

      <style jsx>{`
        .section-header {
          text-align: center;
          margin-bottom: 60px;
        }
        .subtitle {
          display: block;
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--color-accent);
          margin-bottom: 12px;
        }
        .title {
          font-size: 2.5rem;
          color: var(--color-text-main);
        }
        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 40px 24px;
        }
      `}</style>
    </div>
  );
};

export default Home;
