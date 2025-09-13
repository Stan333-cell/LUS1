import React from 'react';

const CTASection = () => {
  const handleGetQuote = () => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40721930111';
    } else {
      navigator.clipboard.writeText('0721 930 111');
      window.dispatchEvent(new CustomEvent('showToast', { 
        detail: { message: 'Numărul de telefon a fost copiat!' } 
      }));
    }
  };

  return (
    <section className="py-16 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <h2 className="font-poppins font-bold text-3xl md:text-4xl mb-6 text-white">
          Ready to Transform <span className="text-primary">Your Car?</span>
        </h2>
        
        <p className="font-inter text-lg text-text-muted mb-6 max-w-2xl mx-auto">
          Join hundreds of satisfied customers who trust us with their vehicles. Get your free quote today!
        </p>
        
        <button
          onClick={handleGetQuote}
          className="bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-8 py-3 rounded-xl transition-all duration-300 hover:shadow-gold-lg hover:scale-105"
        >
          Get Your Free Quote Now
        </button>
        
        <p className="font-inter text-sm text-text-muted mt-4">
          Response within 2 hours · Free consultation
        </p>
      </div>
    </section>
  );
};

export default CTASection;