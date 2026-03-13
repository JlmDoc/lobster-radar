'use client';

import { motion } from 'framer-motion';
import { lobsters } from '../data/lobsters';

export default function Heatmap() {
  // Create a 7x24 heatmap (7 days, 24 hours)
  const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  const hours = Array.from({ length: 24 }, (_, i) => i);
  
  // Generate mock activity data
  const generateActivity = (day: number, hour: number) => {
    // Simulate higher activity during work hours (9-18) on weekdays
    if (day < 5 && hour >= 9 && hour <= 18) {
      return Math.random() * 0.5 + 0.5;
    }
    // Lower activity at night
    if (hour >= 0 && hour < 6) {
      return Math.random() * 0.2;
    }
    return Math.random() * 0.4;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="bg-gray-900/50 rounded-xl p-4 border border-gray-700"
    >
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        🔥 任务热力图
      </h3>
      
      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          {/* Hour labels */}
          <div className="flex mb-1">
            <div className="w-12" />
            {hours.map(hour => (
              <div 
                key={hour} 
                className="w-4 text-center text-xs text-gray-500"
                style={{ display: hour % 6 === 0 ? 'block' : 'none' }}
              >
                {hour}
              </div>
            ))}
          </div>
          
          {/* Heatmap grid */}
          {days.map((day, dayIndex) => (
            <div key={day} className="flex items-center mb-1">
              <div className="w-12 text-xs text-gray-400 text-right pr-2">{day}</div>
              <div className="flex gap-0.5">
                {hours.map(hour => {
                  const activity = generateActivity(dayIndex, hour);
                  return (
                    <motion.div
                      key={hour}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        delay: 0.8 + (dayIndex * 24 + hour) * 0.001,
                        duration: 0.2 
                      }}
                      className="w-3 h-3 rounded-sm"
                      style={{
                        backgroundColor: `rgba(34, 197, 94, ${activity})`,
                      }}
                      title={`${day} ${hour}:00 - 活动强度: ${Math.round(activity * 100)}%`}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Legend */}
      <div className="flex items-center justify-end gap-2 mt-4 text-xs text-gray-400">
        <span>少</span>
        <div className="flex gap-0.5">
          {[0.1, 0.3, 0.5, 0.7, 0.9].map((opacity, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: `rgba(34, 197, 94, ${opacity})` }}
            />
          ))}
        </div>
        <span>多</span>
      </div>

      {/* Activity by lobster */}
      <div className="mt-6">
        <h4 className="text-sm font-medium text-gray-300 mb-3">各龙虾今日活动</h4>
        <div className="space-y-2">
          {lobsters.map((lobster, index) => (
            <motion.div
              key={lobster.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + index * 0.05 }}
              className="flex items-center gap-3"
            >
              <span className="text-lg">{lobster.emoji}</span>
              <span className="text-sm text-gray-400 w-20">{lobster.name}</span>
              <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${lobster.load}%` }}
                  transition={{ delay: 1.2 + index * 0.05, duration: 0.5 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: lobster.color }}
                />
              </div>
              <span className="text-sm text-gray-400 w-12 text-right">{lobster.tasksToday} 任务</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
