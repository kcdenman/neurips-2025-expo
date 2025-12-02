interface TierFilterProps {
  tiers: string[];
  selectedTiers: string[];
  setSelectedTiers: (tiers: string[]) => void;
  showOnlyWithNotes: boolean;
  setShowOnlyWithNotes: (show: boolean) => void;
  notesCount: number;
}

export default function TierFilter({ 
  tiers, 
  selectedTiers, 
  setSelectedTiers,
  showOnlyWithNotes,
  setShowOnlyWithNotes,
  notesCount
}: TierFilterProps) {
  const toggleTier = (tier: string) => {
    if (selectedTiers.includes(tier)) {
      setSelectedTiers(selectedTiers.filter(t => t !== tier));
    } else {
      setSelectedTiers([...selectedTiers, tier]);
    }
  };

  const clearFilters = () => {
    setSelectedTiers([]);
    setShowOnlyWithNotes(false);
  };

  const hasActiveFilters = selectedTiers.length > 0 || showOnlyWithNotes;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-gray-700">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-xs text-blue-600 hover:text-blue-800 font-medium"
          >
            Clear all
          </button>
        )}
      </div>
      
      {/* Has Note Filter */}
      <div className="mb-4">
        <button
          onClick={() => setShowOnlyWithNotes(!showOnlyWithNotes)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
            showOnlyWithNotes
              ? 'bg-green-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <svg 
            className="w-4 h-4" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" 
            />
          </svg>
          Has Note {notesCount > 0 && `(${notesCount})`}
        </button>
      </div>

      {/* Tier Filters */}
      <div className="flex flex-wrap gap-2">
        {tiers.map((tier) => (
          <button
            key={tier}
            onClick={() => toggleTier(tier)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedTiers.includes(tier)
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {tier}
          </button>
        ))}
      </div>
    </div>
  );
}

