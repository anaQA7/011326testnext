"use client";

import { Search, Calendar, Users } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";

interface HeroSearchBarProps {
  onSearch: (params: {
    location: string;
    checkIn: Date | null;
    checkOut: Date | null;
    guests: number;
  }) => void;
  isCompact?: boolean;
}

export function HeroSearchBar({
  onSearch,
  isCompact = false,
}: HeroSearchBarProps) {
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [guests, setGuests] = useState(1);

  const handleSearch = () => {
    onSearch({ location, checkIn, checkOut, guests });
  };

  return (
    <div
      className={`${
        isCompact
          ? "py-3 px-4 shadow-md"
          : "py-6 px-8 shadow-[0_8px_32px_rgba(0,0,0,0.08)]"
      } bg-white/80 backdrop-blur-xl rounded-2xl flex flex-wrap gap-4 items-center transition-all duration-500 ease-[cubic-bezier(0.4,0.0,0.2,1)]`}
    >
      {/* Location */}
      <div className="flex-1 min-w-[200px]">
        <label
          className="block text-xs font-medium text-[#2B2B2B] mb-1.5"
          style={{ fontFamily: "Manrope" }}
        >
          Where
        </label>
        <div className="relative">
          <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2B2B2B]/50" />
          <Input
            placeholder="Search destinations"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border-0 bg-transparent pl-6 pr-2 text-sm focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-[#2B2B2B]/40"
            style={{ fontFamily: "Manrope" }}
          />
        </div>
      </div>
      {/* Divider */}
      <div className="h-12 w-px bg-[#E8E3DB] hidden lg:block" />
      {/* Check In */}
      <div className="flex-1 min-w-[140px]">
        <label
          className="block text-xs font-medium text-[#2B2B2B] mb-1.5"
          style={{ fontFamily: "Manrope" }}
        >
          Check in
        </label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className="w-full justify-start text-left font-normal border-0 bg-transparent px-0 hover:bg-transparent"
            >
              <Calendar className="mr-2 h-4 w-4 text-[#2B2B2B]/50" />
              <span className="text-sm" style={{ fontFamily: "Manrope" }}>
                {checkIn ? format(checkIn, "MMM dd") : "Add dates"}
              </span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-auto p-0 bg-white border-[#E8E3DB]"
            align="start"
          >
            <CalendarComponent
              mode="single"
              selected={checkIn || undefined}
              onSelect={(date) => setCheckIn(date || null)}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>
      {/* Divider */}
      <div className="h-12 w-px bg-[#E8E3DB] hidden lg:block" />
      {/* Check Out */}
      <div className="flex-1 min-w-[140px]">
        <label
          className="block text-xs font-medium text-[#2B2B2B] mb-1.5"
          style={{ fontFamily: "Manrope" }}
        >
          Check out
        </label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className="w-full justify-start text-left font-normal border-0 bg-transparent px-0 hover:bg-transparent"
            >
              <Calendar className="mr-2 h-4 w-4 text-[#2B2B2B]/50" />
              <span className="text-sm" style={{ fontFamily: "Manrope" }}>
                {checkOut ? format(checkOut, "MMM dd") : "Add dates"}
              </span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-auto p-0 bg-white border-[#E8E3DB]"
            align="start"
          >
            <CalendarComponent
              mode="single"
              selected={checkOut || undefined}
              onSelect={(date) => setCheckOut(date || null)}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>
      {/* Divider */}
      <div className="h-12 w-px bg-[#E8E3DB] hidden lg:block" />
      {/* Guests */}
      <div className="flex-1 min-w-[120px]">
        <label
          className="block text-xs font-medium text-[#2B2B2B] mb-1.5"
          style={{ fontFamily: "Manrope" }}
        >
          Who
        </label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className="w-full justify-start text-left font-normal border-0 bg-transparent px-0 hover:bg-transparent"
            >
              <Users className="mr-2 h-4 w-4 text-[#2B2B2B]/50" />
              <span className="text-sm" style={{ fontFamily: "Manrope" }}>
                {guests} {guests === 1 ? "guest" : "guests"}
              </span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-64 bg-white border-[#E8E3DB]"
            align="start"
          >
            <div className="space-y-4 p-4">
              <div className="flex items-center justify-between">
                <span
                  className="text-sm font-medium"
                  style={{ fontFamily: "Manrope" }}
                >
                  Guests
                </span>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 w-8 rounded-full border-[#E8E3DB]"
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                  >
                    -
                  </Button>
                  <span
                    className="w-8 text-center text-sm"
                    style={{ fontFamily: "JetBrains Mono" }}
                  >
                    {guests}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 w-8 rounded-full border-[#E8E3DB]"
                    onClick={() => setGuests(Math.min(16, guests + 1))}
                  >
                    +
                  </Button>
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
      {/* Search Button */}
      <Button
        onClick={handleSearch}
        className="bg-[#D4A574] hover:bg-[#C69563] text-white rounded-full px-8 py-5 transition-all duration-300 ease-[cubic-bezier(0.4,0.0,0.2,1)]"
        style={{ fontFamily: "Manrope" }}
        variant={"destructive"}
      >
        <Search className="w-4 h-4 mr-2" />
        Search
      </Button>
    </div>
  );
}
