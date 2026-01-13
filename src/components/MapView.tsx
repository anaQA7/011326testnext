'use client';

import { Property } from '@/types/property';
import { MapPin } from 'lucide-react';

interface MapViewProps {
  properties: Property[];
  onPropertyClick?: (property: Property) => void;
}

export function MapView({ properties, onPropertyClick }: MapViewProps) {
  // This is a simplified map representation
  // In a real application, you would use a mapping library like Mapbox or Google Maps
  
  return (
    <div className="relative w-full h-[600px] bg-[#E8E3DB] rounded-2xl overflow-hidden">
      {/* Map Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2B2B2B" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Map Content */}
      <div className="relative z-10 p-8">
        <div className="grid grid-cols-4 gap-4 h-full">
          {properties.map((property, index) => (
            <div
              key={property.id}
              className="relative cursor-pointer group"
              style={{
                gridColumn: `${(index % 4) + 1}`,
                gridRow: `${Math.floor(index / 4) + 1}`,
              }}
              onClick={() => onPropertyClick?.(property)}
            >
              {/* Pin */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white rounded-full px-3 py-1.5 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10">
                    <span className="text-xs font-medium" style={{ fontFamily: 'JetBrains Mono' }}>
                      ${property.price}
                    </span>
                  </div>
                  <div className="bg-[#D4A574] rounded-full p-2 shadow-lg group-hover:scale-110 transition-transform duration-200">
                    <MapPin className="w-4 h-4 text-white fill-white" />
                  </div>
                </div>
              </div>

              {/* Price Label */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-8 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 shadow-md">
                <span className="text-xs font-medium text-[#2B2B2B]" style={{ fontFamily: 'JetBrains Mono' }}>
                  ${property.price}
                </span>
              </div>

              {/* Hover Card */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-4 w-64 bg-white rounded-xl shadow-xl p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-32 object-cover rounded-lg mb-2"
                />
                <h4 className="text-sm font-semibold text-[#2B2B2B] mb-1" style={{ fontFamily: 'Fraunces' }}>
                  {property.title}
                </h4>
                <p className="text-xs text-[#2B2B2B]/60" style={{ fontFamily: 'Manrope' }}>
                  {property.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Map Controls */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-2 flex flex-col gap-1">
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#FAF8F5] rounded text-[#2B2B2B] font-bold">
          +
        </button>
        <div className="h-px bg-[#E8E3DB]" />
        <button className="w-8 h-8 flex items-center justify-center hover:bg-[#FAF8F5] rounded text-[#2B2B2B] font-bold">
          −
        </button>
      </div>
    </div>
  );
}
