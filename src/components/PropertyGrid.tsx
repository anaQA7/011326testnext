'use client';

import { Property } from '@/types/property';
import { PropertyCard } from './PropertyCard';
import { Skeleton } from '@/components/ui/skeleton';

interface PropertyGridProps {
  properties: Property[];
  savedProperties: Set<string>;
  onToggleSave: (id: string) => void;
  isLoading?: boolean;
}

export function PropertyGrid({ properties, savedProperties, onToggleSave, isLoading = false }: PropertyGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="space-y-4">
            <Skeleton className="w-full aspect-[4/3] rounded-2xl" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        ))}
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-xl text-[#2B2B2B]/60" style={{ fontFamily: 'Manrope' }}>
          No properties found matching your criteria.
        </p>
        <p className="text-sm text-[#2B2B2B]/40 mt-2" style={{ fontFamily: 'Manrope' }}>
          Try adjusting your filters or search terms.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {properties.map((property, index) => (
        <PropertyCard
          key={property.id}
          property={property}
          onToggleSave={onToggleSave}
          isSaved={savedProperties.has(property.id)}
          delay={index * 100}
        />
      ))}
    </div>
  );
}
