import { motion } from 'framer-motion';
import { FaStar, FaMapMarkerAlt, FaHeart } from 'react-icons/fa';

export default function PlaceCard({ place, isTopPick = false }) {
  const typeIcons = {
    cafe: '☕',
    restaurant: '🍽️',
    library: '📚',
    gym: '💪',
    park: '🌳',
    hospital: '🏥',
    spa: '💆',
    bar: '🍸'
  };

  return (
    <motion.div
      className={`bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden
        ${isTopPick ? 'border-2 border-yellow-400' : 'border border-gray-200 dark:border-gray-700'}`}
      whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
      transition={{ duration: 0.2 }}
    >
      {isTopPick && (
        <div className="bg-yellow-400 text-yellow-800 text-xs font-bold px-3 py-1">
          ✨ TOP PICK FOR YOU
        </div>
      )}

      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white">{place.name}</h3>
            <div className="flex items-center mt-1">
              <FaStar className="text-yellow-400 mr-1" />
              <span className="text-sm font-medium">{place.rating}</span>
              <span className="mx-2 text-gray-400">•</span>
              <FaMapMarkerAlt className="text-blue-500 mr-1" />
              <span className="text-sm">{place.distance}m</span>
            </div>
          </div>
          <div className="text-2xl">{typeIcons[place.type] || '📍'}</div>
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">{place.description}</p>

        {place.why && (
          <div className="mt-3 p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
            <p className="text-blue-800 dark:text-blue-200 text-xs font-medium">
              {place.why}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}