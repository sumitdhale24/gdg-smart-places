import { motion } from 'framer-motion';

const moods = [
  { id: 'relax', label: 'Relax ☕', icon: '🧘', color: 'green' },
  { id: 'study', label: 'Study 📚', icon: '📖', color: 'blue' },
  { id: 'eat', label: 'Eat 🍽️', icon: '🍔', color: 'red' },
  { id: 'workout', label: 'Workout 💪', icon: '🏋️', color: 'orange' },
  { id: 'hangout', label: 'Hangout 🎉', icon: '🍹', color: 'purple' }
];

export default function MoodSelector({ selectedMood, onSelect }) {
  return (
    <div className="space-y-3">
      <h2 className="font-bold text-lg text-gray-800 dark:text-gray-200">How are you feeling?</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {moods.map((mood) => (
          <motion.button
            key={mood.id}
            onClick={() => onSelect(mood.id)}
            className={`p-3 rounded-lg flex flex-col items-center justify-center
              ${selectedMood === mood.id
                ? `bg-${mood.color}-500 text-white shadow-lg`
                : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:shadow-md'}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-xl mb-1">{mood.icon}</span>
            <span className="text-sm font-medium">{mood.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}