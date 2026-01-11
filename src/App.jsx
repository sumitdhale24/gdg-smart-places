import { useState } from 'react';
import MoodSelector from './MoodSelector';
import { FaSlidersH, FaFilter, FaTimes } from 'react-icons/fa';

export default function Sidebar({ mood, setMood, filters, setFilters }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-20 right-4 z-50 p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg"
      >
        {isOpen ? <FaTimes /> : <FaSlidersH />}
      </button>

      {/* Sidebar */}
      <div className={`fixed md:relative top-0 left-0 h-full bg-white dark:bg-gray-900
        z-40 w-72 md:w-80 p-4 shadow-lg transform transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="mb-6">
          <MoodSelector selectedMood={mood} onSelect={setMood} />
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-6">
          <h2 className="font-bold text-lg mb-3 flex items-center">
            <FaFilter className="mr-2" /> Filters
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Max Distance</label>
              <select
                value={filters.distance}
                onChange={(e) => setFilters({...filters, distance: Number(e.target.value)})}
                className="w-full p-2 border rounded"
              >
                <option value="500">500m</option>
                <option value="1000">1km</option>
                <option value="2000">2km</option>
                <option value="5000">5km</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Minimum Rating</label>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar
                    key={star}
                    className={`cursor-pointer ${star <= filters.minRating ? 'text-yellow-400' : 'text-gray-300'}`}
                    onClick={() => setFilters({...filters, minRating: star})}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="openNow"
                checked={filters.openNow}
                onChange={(e) => setFilters({...filters, openNow: e.target.checked})}
                className="mr-2"
              />
              <label htmlFor="openNow">Open Now Only</label>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <h2 className="font-bold text-lg mb-2">🏆 Top Recommendations</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Your personalized picks will appear here based on your mood and location.
          </p>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
        ></div>
      )}
    </>
  );
}