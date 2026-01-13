'use client';

import { FilterState } from '@/types/property';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { propertyTypes, amenitiesList } from '@/data/properties';

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onApplyFilters: () => void;
}

export function FilterSidebar({ isOpen, onClose, filters, onFiltersChange, onApplyFilters }: FilterSidebarProps) {
  const handlePriceChange = (value: number[]) => {
    onFiltersChange({ ...filters, priceRange: [value[0], value[1]] });
  };

  const handlePropertyTypeToggle = (type: string) => {
    const newTypes = filters.propertyTypes.includes(type)
      ? filters.propertyTypes.filter((t) => t !== type)
      : [...filters.propertyTypes, type];
    onFiltersChange({ ...filters, propertyTypes: newTypes });
  };

  const handleAmenityToggle = (amenity: string) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter((a) => a !== amenity)
      : [...filters.amenities, amenity];
    onFiltersChange({ ...filters, amenities: newAmenities });
  };

  const handleClearAll = () => {
    onFiltersChange({
      priceRange: [0, 1000],
      propertyTypes: [],
      amenities: [],
    });
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-[#2B2B2B]/20 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div
        className={`fixed right-0 top-0 h-full w-[400px] bg-white/95 backdrop-blur-xl shadow-[-8px_0_32px_rgba(0,0,0,0.08)] z-50 transform transition-transform duration-500 ease-[cubic-bezier(0.4,0.0,0.2,1)] overflow-y-auto ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-semibold text-[#2B2B2B]" style={{ fontFamily: 'Fraunces' }}>
              Filters
            </h2>
            <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
              <X className="w-5 h-5 text-[#2B2B2B]" />
            </Button>
          </div>

          {/* Price Range */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-[#2B2B2B] mb-4" style={{ fontFamily: 'Fraunces' }}>
              Price Range
            </h3>
            <div className="mb-4">
              <Slider
                value={filters.priceRange}
                onValueChange={handlePriceChange}
                max={1000}
                step={10}
                className="mb-4"
              />
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#2B2B2B]/60" style={{ fontFamily: 'JetBrains Mono' }}>
                  ${filters.priceRange[0]}
                </span>
                <span className="text-sm text-[#2B2B2B]/60" style={{ fontFamily: 'JetBrains Mono' }}>
                  ${filters.priceRange[1]}
                </span>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#E8E3DB] mb-8" />

          {/* Property Types */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-[#2B2B2B] mb-4" style={{ fontFamily: 'Fraunces' }}>
              Property Type
            </h3>
            <div className="space-y-3">
              {propertyTypes.map((type) => (
                <div key={type} className="flex items-center">
                  <Checkbox
                    id={type}
                    checked={filters.propertyTypes.includes(type)}
                    onCheckedChange={() => handlePropertyTypeToggle(type)}
                    className="border-[#E8E3DB]"
                  />
                  <label
                    htmlFor={type}
                    className="ml-3 text-sm text-[#2B2B2B] cursor-pointer"
                    style={{ fontFamily: 'Manrope' }}
                  >
                    {type}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#E8E3DB] mb-8" />

          {/* Amenities */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-[#2B2B2B] mb-4" style={{ fontFamily: 'Fraunces' }}>
              Amenities
            </h3>
            <div className="space-y-3">
              {amenitiesList.map((amenity) => (
                <div key={amenity} className="flex items-center">
                  <Checkbox
                    id={amenity}
                    checked={filters.amenities.includes(amenity)}
                    onCheckedChange={() => handleAmenityToggle(amenity)}
                    className="border-[#E8E3DB]"
                  />
                  <label
                    htmlFor={amenity}
                    className="ml-3 text-sm text-[#2B2B2B] cursor-pointer"
                    style={{ fontFamily: 'Manrope' }}
                  >
                    {amenity}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 sticky bottom-0 bg-white pt-4 pb-2">
            <Button
              variant="outline"
              onClick={handleClearAll}
              className="flex-1 border-[#E8E3DB] text-[#2B2B2B]"
              style={{ fontFamily: 'Manrope' }}
            >
              Clear All
            </Button>
            <Button
              onClick={() => {
                onApplyFilters();
                onClose();
              }}
              className="flex-1 bg-[#D4A574] hover:bg-[#C69563] text-white"
              style={{ fontFamily: 'Manrope' }}
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
