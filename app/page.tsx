'use client';

import { useState, useEffect } from 'react';
import exhibitorsData from '@/data/exhibitors.json';
import ExhibitorCard from '@/components/ExhibitorCard';
import SearchBar from '@/components/SearchBar';
import TierFilter from '@/components/TierFilter';

interface Company {
  id: string;
  name: string;
  description: string;
}

interface Tier {
  tier: string;
  companies: Company[];
}

interface Note {
  [companyId: string]: string;
}

export default function Home() {
  const [notes, setNotes] = useState<Note>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTiers, setSelectedTiers] = useState<string[]>([]);
  const [showOnlyWithNotes, setShowOnlyWithNotes] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load notes from localStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem('exhibitor-notes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
    setIsLoaded(true);
  }, []);

  // Save notes to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('exhibitor-notes', JSON.stringify(notes));
    }
  }, [notes, isLoaded]);

  const handleNoteChange = (companyId: string, note: string) => {
    setNotes(prev => ({
      ...prev,
      [companyId]: note
    }));
  };

  const tiers = exhibitorsData.map((tier: Tier) => tier.tier);

  // Filter exhibitors based on search, tier selection, and notes
  const filteredExhibitors = exhibitorsData
    .filter((tier: Tier) => selectedTiers.length === 0 || selectedTiers.includes(tier.tier))
    .map((tier: Tier) => ({
      ...tier,
      companies: tier.companies.filter((company: Company) => {
        const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          company.description.toLowerCase().includes(searchTerm.toLowerCase());
        const hasNote = notes[company.id] && notes[company.id].trim().length > 0;
        const matchesNoteFilter = !showOnlyWithNotes || hasNote;
        
        return matchesSearch && matchesNoteFilter;
      })
    }))
    .filter((tier: Tier) => tier.companies.length > 0);

  // Count total companies and notes
  const totalCompanies = exhibitorsData.reduce((acc, tier) => acc + tier.companies.length, 0);
  const notesCount = Object.values(notes).filter(note => note.trim().length > 0).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">NeurIPS 2025 Exhibitors</h1>
              <p className="mt-1 text-sm text-gray-600">
                {totalCompanies} exhibitors • {notesCount} notes
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <a
                href="https://neurips.cc/Conferences/2025/Sponsors"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                View Official Site
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <TierFilter 
            tiers={tiers} 
            selectedTiers={selectedTiers} 
            setSelectedTiers={setSelectedTiers}
            showOnlyWithNotes={showOnlyWithNotes}
            setShowOnlyWithNotes={setShowOnlyWithNotes}
            notesCount={notesCount}
          />
        </div>

        {/* Exhibitors List */}
        <div className="space-y-12">
          {filteredExhibitors.map((tier: Tier) => (
            <div key={tier.tier} className="space-y-4">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold text-gray-900">{tier.tier}</h2>
                <span className="px-3 py-1 text-sm font-medium bg-gray-200 text-gray-700 rounded-full">
                  {tier.companies.length}
                </span>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {tier.companies.map((company: Company) => (
                  <ExhibitorCard
                    key={company.id}
                    company={company}
                    note={notes[company.id] || ''}
                    onNoteChange={handleNoteChange}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {filteredExhibitors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No exhibitors found matching your search.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500">
            Data from NeurIPS 2025 • Notes saved locally in your browser
          </p>
        </div>
      </footer>
    </div>
  );
}
