'use client';

import { useState, useEffect, useCallback } from 'react';
import { HeroSearchBar } from '@/components/HeroSearchBar';
import { PropertyGrid } from '@/components/PropertyGrid';
import { FilterSidebar } from '@/components/FilterSidebar';
import { QuickStatsBar } from '@/components/QuickStatsBar';
import { MapView } from '@/components/MapView';
import { mockProperties } from '@/data/properties';
import { Property, FilterState } from '@/types/property';

export default function Page() {
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(mockProperties);
  const [savedProperties, setSavedProperties] = useState<Set<string>>(new Set());
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isMapView, setIsMapView] = useState(false);
  const [sortBy, setSortBy] = useState('recommended');
  const [isSearchBarCompact, setIsSearchBarCompact] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 1000],
    propertyTypes: [],
    amenities: [],
  });

  // Handle scroll for sticky search bar
  useEffect(() => {
    const handleScroll = () => {
      setIsSearchBarCompact(window.scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Apply filters
  const applyFilters = useCallback(() => {
    setIsLoading(true);
    
    // Simulate loading delay for smooth transitions
    setTimeout(() => {
      let filtered = [...properties];

      // Filter by price range
      filtered = filtered.filter(
        (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
      );

      // Filter by property types
      if (filters.propertyTypes.length > 0) {
        filtered = filtered.filter((p) => filters.propertyTypes.includes(p.type));
      }

      // Filter by amenities
      if (filters.amenities.length > 0) {
        filtered = filtered.filter((p) =>
          filters.amenities.every((amenity) => p.amenities.includes(amenity))
        );
      }

      setFilteredProperties(filtered);
      setIsLoading(false);
    }, 300);
  }, [properties, filters]);

  // Apply sorting
  useEffect(() => {
    let sorted = [...filteredProperties];

    switch (sortBy) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Recommended - featured first, then by rating
        sorted.sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return b.rating - a.rating;
        });
    }

    setFilteredProperties(sorted);
  }, [sortBy]);

  const handleToggleSave = (id: string) => {
    setSavedProperties((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleSearch = (params: any) => {
    console.log('Search params:', params);
    // In a real app, this would make an API call
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  };

  return (
    <div className="min-h-screen noise-texture">
      {/* Header/Hero Section */}
      <header className="relative">
        <div
          className={`transition-all duration-500 ease-[cubic-bezier(0.4,0.0,0.2,1)] ${
            isSearchBarCompact
              ? 'fixed top-0 left-0 right-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-xl shadow-md'
              : 'pt-16'
          }`}
        >
          <div className="max-w-7xl mx-auto px-8">
            {!isSearchBarCompact && (
              <div className="mb-8 animate-in fade-in duration-700">
                <h1
                  className="text-5xl md:text-6xl font-bold text-[#2B2B2B] mb-4"
                  style={{ fontFamily: 'Fraunces' }}
                >
                  Find your perfect escape
                </h1>
                <p className="text-lg text-[#2B2B2B]/60" style={{ fontFamily: 'Manrope' }}>
                  Discover unique stays and experiences around the world
                </p>
              </div>
            )}
            <div className={isSearchBarCompact ? 'py-3' : 'pb-12'}>
              <HeroSearchBar onSearch={handleSearch} isCompact={isSearchBarCompact} />
            </div>
          </div>
        </div>

        {/* Spacer for fixed header */}
        {isSearchBarCompact && <div className="h-24" />}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-8 py-8">
        {/* Quick Stats Bar */}
        <QuickStatsBar
          resultCount={filteredProperties.length}
          onOpenFilters={() => setIsFilterOpen(true)}
          onToggleMapView={() => setIsMapView(!isMapView)}
          isMapView={isMapView}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {/* Divider */}
        <div className="h-px bg-[#E8E3DB] my-6" />

        {/* Properties Grid or Map */}
        <div className="mt-8 mb-16">
          {isMapView ? (
            <MapView properties={filteredProperties} />
          ) : (
            <PropertyGrid
              properties={filteredProperties}
              savedProperties={savedProperties}
              onToggleSave={handleToggleSave}
              isLoading={isLoading}
            />
          )}
        </div>

        {/* Load More - Infinite Scroll Simulation */}
        {!isMapView && !isLoading && filteredProperties.length > 0 && (
          <div className="text-center py-8">
            <div className="inline-block animate-pulse">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-[#D4A574] rounded-full" />
                <div className="w-2 h-2 bg-[#D4A574] rounded-full" />
                <div className="w-2 h-2 bg-[#D4A574] rounded-full" />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Filter Sidebar */}
      <FilterSidebar
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        filters={filters}
        onFiltersChange={setFilters}
        onApplyFilters={applyFilters}
      />

      {/* Footer */}
      <footer className="border-t border-[#E8E3DB] mt-16">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold text-[#2B2B2B] mb-4" style={{ fontFamily: 'Fraunces' }}>
                Support
              </h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-sm text-[#2B2B2B]/60 hover:text-[#D4A574]" style={{ fontFamily: 'Manrope' }}>
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-[#2B2B2B]/60 hover:text-[#D4A574]" style={{ fontFamily: 'Manrope' }}>
                    Safety Information
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-[#2B2B2B]/60 hover:text-[#D4A574]" style={{ fontFamily: 'Manrope' }}>
                    Cancellation Options
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#2B2B2B] mb-4" style={{ fontFamily: 'Fraunces' }}>
                Community
              </h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-sm text-[#2B2B2B]/60 hover:text-[#D4A574]" style={{ fontFamily: 'Manrope' }}>
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-[#2B2B2B]/60 hover:text-[#D4A574]" style={{ fontFamily: 'Manrope' }}>
                    Forum
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-[#2B2B2B]/60 hover:text-[#D4A574]" style={{ fontFamily: 'Manrope' }}>
                    Travel Guides
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#2B2B2B] mb-4" style={{ fontFamily: 'Fraunces' }}>
                Hosting
              </h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-sm text-[#2B2B2B]/60 hover:text-[#D4A574]" style={{ fontFamily: 'Manrope' }}>
                    List Your Property
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-[#2B2B2B]/60 hover:text-[#D4A574]" style={{ fontFamily: 'Manrope' }}>
                    Host Resources
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-[#2B2B2B]/60 hover:text-[#D4A574]" style={{ fontFamily: 'Manrope' }}>
                    Community Forum
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#2B2B2B] mb-4" style={{ fontFamily: 'Fraunces' }}>
                About
              </h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-sm text-[#2B2B2B]/60 hover:text-[#D4A574]" style={{ fontFamily: 'Manrope' }}>
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-[#2B2B2B]/60 hover:text-[#D4A574]" style={{ fontFamily: 'Manrope' }}>
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-[#2B2B2B]/60 hover:text-[#D4A574]" style={{ fontFamily: 'Manrope' }}>
                    Press
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-[#E8E3DB]">
            <p className="text-sm text-[#2B2B2B]/40 text-center" style={{ fontFamily: 'Manrope' }}>
              © 2024 Property Discovery. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
