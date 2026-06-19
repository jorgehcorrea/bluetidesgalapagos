'use client';

import { useState, FormEvent } from 'react';
import { CONTACT } from '@/lib/constants';
import { FaWhatsapp } from 'react-icons/fa';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const msg = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
    const url = `${CONTACT.whatsappLink}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  }

  if (submitted) {
    return (
      <div className="text-center py-8">
        <p className="text-lg font-semibold text-sage mb-2">Message sent!</p>
        <p className="text-gray-600 mb-4">We&apos;ll get back to you shortly via WhatsApp.</p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-ocean hover:text-ocean-dark font-medium"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
        <input
          id="name"
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean focus:border-ocean text-sm"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input
          id="email"
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean focus:border-ocean text-sm"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
        <textarea
          id="message"
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean focus:border-ocean text-sm resize-none"
          placeholder="Tell us about your dream Galápagos trip..."
        />
      </div>
      <button
        type="submit"
        className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors"
      >
        <FaWhatsapp className="w-5 h-5" />
        Send via WhatsApp
      </button>
    </form>
  );
}
