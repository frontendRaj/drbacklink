import { useState } from 'react';
import { User, Mail, Phone, Globe, Send } from 'lucide-react';
import './ContactForm.css';
import { openEmailDraft } from '../utils/email';

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    website: '',
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    openEmailDraft({
      subject: 'New ContactForm Submission',
      lines: [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Phone: ${form.phone}`,
        `Country: ${form.country}`,
        `Website: ${form.website}`,
      ],
    });
  };

  const countries = [
    'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany',
    'France', 'India', 'Netherlands', 'Spain', 'Italy', 'Other',
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-inner">
          <div className="contact-header">
            <h2 className="contact-title">Join the Revolution</h2>
            <p className="contact-subtitle">
              Take control of your business and let your traffic grow.
            </p>
            <div className="contact-ctas">
              <a href="#" className="btn-primary"><Send size={18} /> Sign Up</a>
              <a href="#" className="btn-outline"><Phone size={18} /> Schedule a Call</a>
            </div>
          </div>
          <div className="contact-form-wrapper">
            <h3 className="form-title">Free Consultation</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="input-wrap">
                  <User size={18} className="input-icon" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name *"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                </div>
                <div className="input-wrap">
                  <Mail size={18} className="input-icon" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email *"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
                </div>
              </div>
              <div className="form-row">
                <div className="input-wrap">
                  <Phone size={18} className="input-icon" />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number *"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
                </div>
                <div className="input-wrap input-wrap-select">
                  <Globe size={18} className="input-icon" />
                <select
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Country *</option>
                  {countries.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                </div>
              </div>
              <div className="input-wrap">
                <Globe size={18} className="input-icon" />
                <input
                  type="url"
                  name="website"
                  placeholder="Website URL *"
                value={form.website}
                onChange={handleChange}
                required
              />
              </div>
              <button type="submit" className="btn-submit">
                <Send size={18} /> Request Consultation
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
