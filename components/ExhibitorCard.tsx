import { useState } from 'react';

interface Company {
  id: string;
  name: string;
  description: string;
}

interface ExhibitorCardProps {
  company: Company;
  note: string;
  onNoteChange: (companyId: string, note: string) => void;
}

export default function ExhibitorCard({ company, note, onNoteChange }: ExhibitorCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showNoteInput, setShowNoteInput] = useState(!!note);

  const hasNote = note && note.trim().length > 0;

  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden border-2 transition-all ${
      hasNote ? 'border-blue-200' : 'border-transparent'
    } hover:shadow-lg`}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-semibold text-gray-900 flex-1">{company.name}</h3>
          {hasNote && (
            <span className="ml-2 px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
              Has Note
            </span>
          )}
        </div>

        {/* Description */}
        <p className={`text-gray-600 text-sm leading-relaxed ${
          !isExpanded && company.description.length > 200 ? 'line-clamp-3' : ''
        }`}>
          {company.description}
        </p>

        {company.description.length > 200 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-2 text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            {isExpanded ? 'Show less' : 'Read more'}
          </button>
        )}

        {/* Notes Section */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          {!showNoteInput && !hasNote ? (
            <button
              onClick={() => setShowNoteInput(true)}
              className="text-sm text-gray-600 hover:text-gray-900 font-medium flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add note
            </button>
          ) : (
            <div className="space-y-2">
              <label htmlFor={`note-${company.id}`} className="block text-sm font-medium text-gray-700">
                Your Notes
              </label>
              <textarea
                id={`note-${company.id}`}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="Add your notes about this exhibitor..."
                value={note}
                onChange={(e) => onNoteChange(company.id, e.target.value)}
              />
              {!hasNote && (
                <button
                  onClick={() => setShowNoteInput(false)}
                  className="text-xs text-gray-500 hover:text-gray-700"
                >
                  Cancel
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

