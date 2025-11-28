import React from 'react';
import FadeIn from './FadeIn';

const ThankYou: React.FC = () => {
  return (
    <section className="py-16 bg-wedding-50 text-center px-6">
        <FadeIn>
            <div className="max-w-md mx-auto">
                <h2 className="font-script text-5xl text-wedding-600 mb-6">Thank You!</h2>
                <p className="font-serif text-wedding-800 text-sm leading-relaxed italic">
                    "Sự hiện diện của bạn là niềm vinh hạnh lớn nhất đối với gia đình chúng mình. Cảm ơn bạn đã đến, đã chia sẻ và chúc phúc cho tình yêu này."
                </p>
                <div className="w-24 h-px bg-wedding-300 mx-auto mt-6"></div>
                <p className="mt-4 font-sans text-xs uppercase tracking-widest text-wedding-500 font-bold">
                    Trân trọng
                </p>
                <p className="mt-2 font-script text-2xl text-wedding-800">
                    Khoa & Linh
                </p>
            </div>
        </FadeIn>
    </section>
  );
};

export default ThankYou;