import React from 'react';

// আপনার ছবিগুলো এখানে ইমপোর্ট করুন
import coffee1 from '../../images/cups/Rectangle 9.png';
import coffee2 from '../../images/cups/Rectangle 10.png';
import coffee3 from '../../images/cups/Rectangle 11.png';
import coffee4 from '../../images/cups/Rectangle 12.png';
import coffee5 from '../../images/cups/Rectangle 13.png';
import coffee6 from '../../images/cups/Rectangle 14.png';
import coffee7 from '../../images/cups/Rectangle 15.png';
import coffee8 from '../../images/cups/Rectangle 16.png';


const images = [
  coffee1, coffee2, coffee3, coffee4, 
  coffee5, coffee6, coffee7, coffee8
];

const InstagramFeed = () => {
  return (
    <section className="pb-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 
          className="text-center text-5xl font-bold text-[#331A15] mb-8" 
          style={{ fontFamily: "'Rancho', cursive" }}
        >
          Follow on Instagram
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <img 
                src={src} 
                alt={`Instagram post ${index + 1}`} 
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;