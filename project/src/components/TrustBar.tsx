import React from 'react';
import { Award, Users, Clock } from 'lucide-react';

const TrustBar = () => {
  const stats = [
    { icon: Users, value: '+500', label: 'Mașini Detailate' },
    { icon: Award, value: '98%', label: 'Satisfacție Clienți' },
    { icon: Clock, value: '10+', label: 'Ani Experiență' },
  ];

  const certifications = [
    'Ceramic Pro Certified',
    'CARLEXX Certified',
    "Meguiar's Professional",
  ];

  return (
    <section className="bg-dark-card py-16">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <IconComponent className="w-8 h-8 text-primary" />
                </div>
                <div className="font-poppins font-bold text-3xl text-primary mb-2">
                  {stat.value}
                </div>
                <div className="font-inter text-text-muted">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Certifications */}
        <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
          {certifications.map((cert, index) => (
            <div key={index} className="text-text-muted font-inter text-sm">
              {cert}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;