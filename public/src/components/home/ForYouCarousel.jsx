import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ForYouCarousel = ({ items }) => {
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = direction === 'left' ? -300 : 300;
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  return (
    <div className="relative group">
      {/* Section Title */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-secondary">
          Untuk Kamu
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            className="p-2 rounded-lg bg-white border border-gray-200 
                     hover:border-primary hover:bg-primary/5 
                     transition-all duration-200 shadow-soft"
            aria-label="Scroll ke kiri"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 rounded-lg bg-white border border-gray-200 
                     hover:border-primary hover:bg-primary/5 
                     transition-all duration-200 shadow-soft"
            aria-label="Scroll ke kanan"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Carousel Container */}
      <div
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            className="flex-shrink-0 w-[300px] md:w-[400px] group/item cursor-pointer"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-medium 
                          hover:shadow-strong transition-all duration-300 
                          hover:-translate-y-1">
              {/* Image */}
              <div className="relative h-48 md:h-56 overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 
                           group-hover/item:scale-110"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x250?text=Featured+Job';
                  }}
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t 
                              from-black/70 via-black/30 to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="badge bg-white/90 backdrop-blur-sm text-secondary 
                                 font-semibold shadow-sm">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <h3 className="font-bold text-lg md:text-xl mb-1 
                             drop-shadow-lg group-hover/item:text-primary-100 
                             transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-gray-100 drop-shadow-md 
                            line-clamp-2">
                  {item.subtitle}
                </p>

                {/* Explore Button - appears on hover */}
                <button className="mt-3 btn-primary text-sm py-2 px-4 
                                 opacity-0 group-hover/item:opacity-100 
                                 transform translate-y-2 group-hover/item:translate-y-0
                                 transition-all duration-300">
                  Jelajahi
                </button>
              </div>

              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-primary/20 
                            transform rotate-45 translate-x-10 -translate-y-10 
                            opacity-0 group-hover/item:opacity-100 
                            transition-opacity duration-300" />
            </div>
          </div>
        ))}
      </div>

      {/* Scroll Indicators (Dots) */}
      <div className="flex justify-center gap-2 mt-4">
        {items.map((_, index) => (
          <div
            key={index}
            className="h-1.5 rounded-full bg-gray-200 transition-all duration-300"
            style={{ width: index === 0 ? '24px' : '8px' }}
          />
        ))}
      </div>
    </div>
  );
};

export default ForYouCarousel;