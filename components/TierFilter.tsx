interface TierFilterProps {
  tiers: string[];
  selectedTiers: string[];
  setSelectedTiers: (tiers: string[]) => void;
}

export default function TierFilter({ tiers, selectedTiers, setSelectedTiers }: TierFilterProps) {
  const toggleTier = (tier: string) => {
    if (selectedTiers.includes(tier)) {
      setSelectedTiers(selectedTiers.filter(t => t !== tier));
    } else {
      setSelectedTiers([...selectedTiers, tier]);
    }
  };

  const clearFilters = () => {
    setSelectedTiers([]);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-gray-700">Filter by Tier</h3>
        {selectedTiers.length > 0 && (
          <button
            onClick={clearFilters}
            className="text-xs text-blue-600 hover:text-blue-800 font-medium"
          >
            Clear all
          </button>
        )}
      </div>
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

