'use client';
import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Search, Compass, Loader2 } from 'lucide-react';

interface Suggestion {
  display_name: string;
  lat: string;
  lon: string;
}

interface AddressAutocompleteProps {
  value: string;
  onChange: (val: string) => void;
  placeholder: string;
  label: string;
  onSelect: (address: string, lat: number, lon: number) => void;
  required?: boolean;
}

const POPULAR_LOCATIONS: Suggestion[] = [
  { display_name: "274 Thạch Lam, Phú Thạnh, Tân Phú, TP.HCM", lat: "10.781878", lon: "106.632297" },
  { display_name: "46 Lê Thánh Tôn, Bến Nghé, Quận 1, TP.HCM", lat: "10.778132", lon: "106.701886" },
  { display_name: "120 Đường Võ Văn Kiệt, Nguyễn Thái Bình, Quận 1, TP.HCM", lat: "10.771239", lon: "106.697486" },
  { display_name: "Landmark 81, 720A Điện Biên Phủ, Bình Thạnh, TP.HCM", lat: "10.797587", lon: "106.721471" },
  { display_name: "Chợ Bến Thành, Lê Lợi, Bến Thành, Quận 1, TP.HCM", lat: "10.772517", lon: "106.698007" },
  { display_name: "Sân bay Tân Sơn Nhất, Trường Sơn, Tân Bình, TP.HCM", lat: "10.818463", lon: "106.664137" },
  { display_name: "Đại học Bách Khoa TP.HCM, 268 Lý Thường Kiệt, Quận 10, TP.HCM", lat: "10.772654", lon: "106.657805" },
  { display_name: "Aeon Mall Tân Phú, 30 Bờ Bao Tân Thắng, Tân Phú, TP.HCM", lat: "10.801878", lon: "106.616239" },
  { display_name: "Khu công nghệ cao TP.HCM, Quận 9, TP. Thủ Đức, TP.HCM", lat: "10.841578", lon: "106.810239" },
  { display_name: "Chợ Lớn (Chợ Bình Tây), 57 Tháp Mười, Quận 6, TP.HCM", lat: "10.750247", lon: "106.652136" }
];

export default function AddressAutocomplete({
  value,
  onChange,
  placeholder,
  label,
  onSelect,
  required = false
}: AddressAutocompleteProps) {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Fetch suggestions with debouncing
  const fetchSuggestions = (query: string) => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    if (!query || query.trim().length < 2) {
      // Show popular locations instead
      setSuggestions(POPULAR_LOCATIONS);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    debounceTimer.current = setTimeout(async () => {
      try {
        // Filter local popular ones first
        const matchedPopular = POPULAR_LOCATIONS.filter(item =>
          item.display_name.toLowerCase().includes(query.toLowerCase())
        );

        // Fetch from Nominatim API for general addresses in Vietnam
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query + ', TP.HCM')}&format=json&limit=5&countrycodes=vn`
        );
        const data = await res.json();

        const apiSuggestions: Suggestion[] = data.map((item: any) => ({
          display_name: item.display_name,
          lat: item.lat,
          lon: item.lon
        }));

        // Merge matches, giving preference to local matches first, then API suggestions
        const merged = [...matchedPopular];
        apiSuggestions.forEach(apiItem => {
          if (!merged.some(m => m.display_name.toLowerCase() === apiItem.display_name.toLowerCase())) {
            merged.push(apiItem);
          }
        });

        setSuggestions(merged.slice(0, 6));
      } catch (error) {
        console.error('Failed to fetch autocomplete suggestions:', error);
        // Fallback to local filtering on error
        const matchedPopular = POPULAR_LOCATIONS.filter(item =>
          item.display_name.toLowerCase().includes(query.toLowerCase())
        );
        setSuggestions(matchedPopular);
      } finally {
        setIsLoading(false);
      }
    }, 400); // 400ms debounce
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    onChange(val);
    setIsOpen(true);
    fetchSuggestions(val);
  };

  const handleFocus = () => {
    setIsOpen(true);
    if (!value || value.trim().length === 0) {
      setSuggestions(POPULAR_LOCATIONS);
    } else {
      fetchSuggestions(value);
    }
  };

  const handleSelectSuggestion = (item: Suggestion) => {
    onChange(item.display_name);
    setIsOpen(false);
    onSelect(item.display_name, parseFloat(item.lat), parseFloat(item.lon));
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">{label}</label>
      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          onFocus={handleFocus}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-3 text-sm text-slate-800 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-red-600 focus:bg-white rounded-xl focus:outline-none transition-all duration-200"
          required={required}
        />
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
          <MapPin className="w-4 h-4" />
        </div>
        {isLoading && (
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-red-600 animate-spin">
            <Loader2 className="w-4 h-4" />
          </div>
        )}
      </div>

      {/* Suggestion Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 mt-2 bg-white/95 backdrop-blur-md rounded-xl border border-slate-100 shadow-xl z-50 overflow-hidden max-h-60 overflow-y-auto animate-fadeIn transition-all duration-200">
          <div className="p-1.5">
            {suggestions.map((item, idx) => {
              const isPopular = POPULAR_LOCATIONS.some(p => p.display_name === item.display_name);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectSuggestion(item)}
                  className="w-full text-left px-3.5 py-2.5 hover:bg-slate-50 rounded-lg flex items-start space-x-3 transition-colors duration-150 group"
                >
                  <div className={`mt-0.5 p-1 rounded-md shrink-0 transition-colors ${isPopular ? 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100' : 'bg-red-50 text-red-600 group-hover:bg-red-100'}`}>
                    {isPopular ? <Compass className="w-3.5 h-3.5" /> : <Search className="w-3.5 h-3.5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-700 truncate group-hover:text-slate-900 leading-snug">{item.display_name.split(',')[0]}</p>
                    <p className="text-xs text-slate-400 truncate mt-0.5 font-medium">{item.display_name}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
