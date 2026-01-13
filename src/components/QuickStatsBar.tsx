'use client';

import { SlidersHorizontal, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface QuickStatsBarProps {
  resultCount: number;
  onOpenFilters: () => void;
  onToggleMapView: () => void;
  isMapView: boolean;
  sortBy: string;
  onSortChange: (value: string) => void;
}

export function QuickStatsBar({
  resultCount,
  onOpenFilters,
  onToggleMapView,
  isMapView,
  sortBy,
  onSortChange,
}: QuickStatsBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 py-4 px-2">
      {/* Result Count */}
      <div className="flex items-center gap-3">
        <p className="text-sm text-[#2B2B2B]/60" style={{ fontFamily: 'Manrope' }}>
          <span className="font-semibold text-[#2B2B2B]" style={{ fontFamily: 'JetBrains Mono' }}>
            {resultCount}
          </span>{' '}
          properties available
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {/* Sort */}
        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger className="w-[180px] border-[#E8E3DB] bg-white" style={{ fontFamily: 'Manrope' }}>
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent className="bg-white border-[#E8E3DB]">
            <SelectItem value="recommended" style={{ fontFamily: 'Manrope' }}>
              Recommended
            </SelectItem>
            <SelectItem value="price-low" style={{ fontFamily: 'Manrope' }}>
              Price: Low to High
            </SelectItem>
            <SelectItem value="price-high" style={{ fontFamily: 'Manrope' }}>
              Price: High to Low
            </SelectItem>
            <SelectItem value="rating" style={{ fontFamily: 'Manrope' }}>
              Highest Rated
            </SelectItem>
          </SelectContent>
        </Select>

        {/* Map Toggle */}
        <Button
          variant="outline"
          onClick={onToggleMapView}
          className="border-[#E8E3DB] bg-white hover:bg-[#FAF8F5]"
          style={{ fontFamily: 'Manrope' }}
        >
          <MapPin className="w-4 h-4 mr-2" />
          {isMapView ? 'Show Grid' : 'Show Map'}
        </Button>

        {/* Filters */}
        <Button
          variant="outline"
          onClick={onOpenFilters}
          className="border-[#E8E3DB] bg-white hover:bg-[#FAF8F5]"
          style={{ fontFamily: 'Manrope' }}
        >
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>
    </div>
  );
}
