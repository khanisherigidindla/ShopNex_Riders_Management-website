import React, { useState, useEffect } from 'react';
import { useTranslation } from '../../i18n/LanguageContext';
import { api } from '../../lib/api';
import { LocationItem } from '../../lib/types';
import { AreaCard } from '../../components/site/AreaCard';
import { AdSlot } from '../../components/site/AdSlot';
import { Search, MapPin, Filter } from 'lucide-react';

export const Jobs: React.FC = () => {
  const { t } = useTranslation();
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'paused' | 'closed'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getLocations().then((data) => {
      setLocations(data);
      setLoading(false);
    });
  }, []);

  const filteredLocations = locations.filter((loc) => {
    const matchesSearch =
      loc.name_en.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loc.name_te.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loc.city.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || loc.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="w-full py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-2xl mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand bg-brand-soft px-3 py-1 rounded-full">
            <MapPin className="w-3.5 h-3.5" />
            <span>Hyderabad & Beyond</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink">
            {t.navJobs}
          </h1>
          <p className="text-ink-muted text-sm sm:text-base">
            Browse active delivery locations across Hyderabad. Apply free in 2 minutes for verified openings.
          </p>
        </div>

        {/* Search & Status Filter Bar */}
        <div className="bg-surface p-4 rounded-2xl border border-black/8 shadow-soft mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.searchAreaPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-black/10 focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none text-sm transition-all"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            <span className="text-xs font-semibold text-ink-muted mr-1 hidden sm:inline-flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" />
              <span>Filter:</span>
            </span>
            {(['all', 'open', 'paused', 'closed'] as const).map((filter) => {
              const active = statusFilter === filter;
              let label = t.filterAll;
              if (filter === 'open') label = t.filterOpen;
              if (filter === 'paused') label = t.filterPaused;
              if (filter === 'closed') label = t.filterClosed;

              return (
                <button
                  key={filter}
                  onClick={() => setStatusFilter(filter)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-brand text-white shadow-soft'
                      : 'bg-black/5 text-ink-muted hover:text-ink hover:bg-black/10'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* In-feed Ad Banner */}
        <AdSlot slot="jobs_feed" pagePath="/jobs" />

        {/* Area Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-64 rounded-card bg-surface animate-pulse" />
            ))}
          </div>
        ) : filteredLocations.length === 0 ? (
          <div className="text-center py-16 bg-surface rounded-card border border-black/8 p-8 space-y-4">
            <div className="w-14 h-14 rounded-full bg-brand-soft text-brand flex items-center justify-center mx-auto">
              <Search className="w-7 h-7" />
            </div>
            <h3 className="font-heading font-bold text-xl text-ink">
              {t.noAreasFound}
            </h3>
            <p className="text-xs sm:text-sm text-ink-muted max-w-sm mx-auto">
              Try adjusting your search query or reset the filter to view all available locations.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
              }}
              className="px-4 py-2 rounded-full bg-brand text-white text-xs font-semibold hover:bg-brand-hover transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLocations.map((loc) => (
              <AreaCard key={loc.id} location={loc} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
