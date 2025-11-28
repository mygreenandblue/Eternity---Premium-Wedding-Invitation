import React, { useState } from 'react';
import FadeIn from './FadeIn';
import { Send, CheckCircle } from 'lucide-react';

const RSVP: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    guests: 1,
    attending: 'yes',
    dietary: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="rsvp" className="py-24 bg-wedding-100 relative">
      <div className="max-w-2xl mx-auto px-6 relative z-10">
        <FadeIn className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-wedding-200">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-serif text-wedding-800 mb-2">R.S.V.P</h2>
            <p className="text-wedding-500">Kindly respond by August 1st</p>
          </div>

          {isSubmitted ? (
            <div className="text-center py-12 animate-fade-in-up">
              <CheckCircle className="w-16 h-16 text-sage-500 mx-auto mb-4" />
              <h3 className="text-2xl font-serif text-wedding-800 mb-2">Thank You!</h3>
              <p className="text-wedding-600">Your response has been recorded. We can't wait to see you!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-wedding-700 uppercase tracking-wide mb-2">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  required 
                  className="w-full bg-wedding-50 border border-wedding-200 p-3 rounded focus:outline-none focus:border-wedding-400 focus:ring-1 focus:ring-wedding-400 transition-colors"
                  placeholder="Guest Name"
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-wedding-700 uppercase tracking-wide mb-2">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  required 
                  className="w-full bg-wedding-50 border border-wedding-200 p-3 rounded focus:outline-none focus:border-wedding-400 focus:ring-1 focus:ring-wedding-400 transition-colors"
                  placeholder="name@example.com"
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-wedding-700 uppercase tracking-wide mb-2">Attending?</label>
                  <select 
                    name="attending"
                    className="w-full bg-wedding-50 border border-wedding-200 p-3 rounded focus:outline-none focus:border-wedding-400"
                    onChange={handleChange}
                  >
                    <option value="yes">Joyfully Accepts</option>
                    <option value="no">Regretfully Declines</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-wedding-700 uppercase tracking-wide mb-2">Guests</label>
                  <select 
                    name="guests"
                    className="w-full bg-wedding-50 border border-wedding-200 p-3 rounded focus:outline-none focus:border-wedding-400"
                    onChange={handleChange}
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-wedding-700 uppercase tracking-wide mb-2">Dietary Restrictions</label>
                <textarea 
                  name="dietary"
                  className="w-full bg-wedding-50 border border-wedding-200 p-3 rounded focus:outline-none focus:border-wedding-400 h-24 resize-none"
                  placeholder="Any allergies or special requirements?"
                  onChange={handleChange}
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-wedding-800 text-white font-serif uppercase tracking-widest py-4 rounded hover:bg-wedding-900 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <span>Send Response</span>
                <Send size={16} />
              </button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
};

export default RSVP;