import React from 'react';
import FadeIn from './FadeIn';
import { Clock, MapPin } from 'lucide-react';
import { TimelineEvent } from '../types';

const events: TimelineEvent[] = [
  {
    id: 1,
    time: '3:00 PM',
    title: 'The Ceremony',
    description: 'Exchange of vows in the garden chapel.',
    icon: 'ring'
  },
  {
    id: 2,
    time: '4:30 PM',
    title: 'Cocktail Hour',
    description: 'Drinks and hors d\'oeuvres on the terrace.',
    icon: 'glass'
  },
  {
    id: 3,
    time: '6:00 PM',
    title: 'Dinner & Reception',
    description: 'A feast of Italian cuisine followed by dancing.',
    icon: 'music'
  },
  {
    id: 4,
    time: '10:00 PM',
    title: 'Sparkler Send-off',
    description: 'Light the way for the newlyweds.',
    icon: 'heart'
  }
];

const Events: React.FC = () => {
  return (
    <section id="events" className="py-24 bg-wedding-50 relative overflow-hidden">
      {/* Decorative bg element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-wedding-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-wedding-800 mb-4">The Wedding Day</h2>
          <p className="text-wedding-600 font-sans tracking-wide">Saturday, September 24th, 2024</p>
        </FadeIn>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-wedding-300 before:to-transparent">
          {events.map((event, index) => (
            <div key={event.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              
              {/* Icon marker */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-wedding-400 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Clock size={16} />
              </div>
              
              {/* Content Card */}
              <FadeIn 
                direction={index % 2 === 0 ? 'right' : 'left'} 
                className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-lg shadow-sm border border-wedding-100 hover:shadow-md transition-shadow ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}
              >
                <div className="flex items-baseline justify-between space-x-4 mb-2">
                  <h3 className="font-serif text-xl text-wedding-800 font-bold">{event.title}</h3>
                  <span className="font-sans text-sm font-bold text-wedding-500">{event.time}</span>
                </div>
                <p className="text-wedding-600/80 text-sm mb-4">{event.description}</p>
              </FadeIn>
              
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
            <FadeIn>
                <div className="bg-white p-8 rounded-xl shadow-lg border border-wedding-200 inline-block max-w-2xl w-full">
                    <h3 className="font-serif text-2xl text-wedding-800 mb-4">Venue</h3>
                    <p className="font-sans text-wedding-600 mb-2 font-bold">Villa Gamberaia</p>
                    <p className="font-sans text-wedding-600 mb-6">Via del Rossellino, 72, 50135 Firenze FI, Italy</p>
                    <a 
                        href="https://maps.google.com" 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-wedding-500 hover:text-wedding-800 transition-colors uppercase text-xs tracking-widest font-bold border-b border-wedding-500 pb-1"
                    >
                        <MapPin size={14} />
                        View on Map
                    </a>
                </div>
            </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Events;