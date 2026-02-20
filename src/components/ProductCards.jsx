import { Package, PenTool, ArrowRight } from 'lucide-react';
import './ProductCards.css';

const products = [
  {
    label: 'ABC Plus',
    icon: Package,
    title: 'Sit Back & Relax',
    description: "Fully custom link building campaigns delivered by Dr Backlink experts",
    link: '#',
    color: 'blue',
  },
  {
    label: 'Guest Post Services',
    icon: PenTool,
    title: 'Advanced Control',
    description: 'Get access to real websites with powerful metrics in your niche.',
    link: '#',
    color: 'purple',
  },
];

export default function ProductCards() {
  return (
    <section className="product-cards">
      <div className="container">
        <div className="product-grid">
          {products.map((product) => {
            const Icon = product.icon;
            return (
            <div key={product.label} className={`product-card product-card--${product.color}`}>
              <div className="product-icon-wrap"><Icon size={28} /></div>
              <span className="product-label">{product.label}</span>
              <h3 className="product-title">{product.title}</h3>
              <p className="product-desc">{product.description}</p>
              <a href={product.link} className="product-link">
                Learn More <ArrowRight size={16} />
              </a>
            </div>
          );
          })}
        </div>
      </div>
    </section>
  );
}
