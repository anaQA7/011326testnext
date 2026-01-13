'use client';

import { Property } from '@/types/property';
import { Heart, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface PropertyCardProps {
  property: Property;
  onToggleSave: (id: string) => void;
  isSaved: boolean;
  delay?: number;
}

export function PropertyCard({ property, onToggleSave, isSaved, delay = 0 }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isHeartAnimating, setIsHeartAnimating] = useState(false);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? property.images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === property.images.length - 1 ? 0 : prev + 1));
  };

  const handleToggleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsHeartAnimating(true);
    onToggleSave(property.id);
    setTimeout(() => setIsHeartAnimating(false), 300);
  };

  return (
    <div
      className="group cursor-pointer animate-in fade-in duration-500 ease-[cubic-bezier(0.4,0.0,0.2,1)]"
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`transition-all duration-300 ease-[cubic-bezier(0.4,0.0,0.2,1)] ${
          isHovered ? 'transform translate-y-[-4px] shadow-[0_8px_32px_rgba(0,0,0,0.12)]' : 'shadow-[0_4px_24px_rgba(0,0,0,0.06)]'
        }`}
      >
        {/* Image Container */}
        <div className="relative overflow-hidden rounded-2xl bg-[#E8E3DB] aspect-[4/3]">
          <img
            src={property.images[currentImageIndex]}
            alt={property.title}
            className={`w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.4,0.0,0.2,1)] ${
              isHovered ? 'scale-[1.02]' : 'scale-100'
            }`}
          />

          {/* Image Navigation */}
          {property.images.length > 1 && isHovered && (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={handlePrevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white p-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              >
                <ChevronLeft className="w-4 h-4 text-[#2B2B2B]" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleNextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white p-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              >
                <ChevronRight className="w-4 h-4 text-[#2B2B2B]" />
              </Button>
            </>
          )}

          {/* Image Dots */}
          {property.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {property.images.map((_, index) => (
                <div
                  key={index}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    index === currentImageIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Heart Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleToggleSave}
            className={`absolute top-3 right-3 h-9 w-9 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white p-0 transition-all duration-200 ${
              isHeartAnimating ? 'animate-bounce' : ''
            }`}
          >
            <Heart
              className={`w-4 h-4 transition-all duration-200 ${
                isSaved ? 'fill-[#D4A574] text-[#D4A574] scale-110' : 'text-[#2B2B2B] hover:text-[#D4A574]'
              } ${isHovered && !isSaved ? 'animate-pulse' : ''}`}
            />
          </Button>
        </div>

        {/* Content */}
        <div className="pt-4 pb-2">
          <div className="flex items-start justify-between mb-1">
            <h3
              className="text-lg font-semibold text-[#2B2B2B] line-clamp-1"
              style={{ fontFamily: 'Fraunces' }}
            >
              {property.title}
            </h3>
            <div className="flex items-center gap-1 flex-shrink-0 ml-2">
              <Star className="w-4 h-4 fill-[#2B2B2B] text-[#2B2B2B]" />
              <span className="text-sm font-medium text-[#2B2B2B]" style={{ fontFamily: 'Manrope' }}>
                {property.rating}
              </span>
            </div>
          </div>

          <p className="text-sm text-[#2B2B2B]/60 mb-2" style={{ fontFamily: 'Manrope' }}>
            {property.location}
          </p>

          <div className="flex items-center gap-2 text-xs text-[#2B2B2B]/50 mb-3" style={{ fontFamily: 'Manrope' }}>
            <span>{property.beds} beds</span>
            <span>•</span>
            <span>{property.baths} baths</span>
            <span>•</span>
            <span>{property.guests} guests</span>
          </div>

          <div className="flex items-baseline gap-1">
            <span className="text-xl font-semibold text-[#2B2B2B]" style={{ fontFamily: 'JetBrains Mono' }}>
              ${property.price}
            </span>
            <span className="text-sm text-[#2B2B2B]/60" style={{ fontFamily: 'Manrope' }}>
              / night
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
