import { Quote } from 'lucide-react';
import './Testimonials.css';

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="testimonials-title">What our customers say</h2>
        <div className="testimonial-card">
          <Quote className="testimonial-quote-icon" size={40} />
          <p className="testimonial-quote">
            "Dr Backlink is a perfect solution for anyone needing to scale up their outreach. These are quality guest posts on real sites that I'm actually proud to show my clients."
          </p>
          <footer className="testimonial-footer">
            <cite className="testimonial-author">Ryan Stewart</cite>
            <span className="testimonial-role">Webris</span>
          </footer>
        </div>
      </div>
    </section>
  );
}
