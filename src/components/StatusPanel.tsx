'use client';

import { motion } from 'framer-motion';
import { lobsters } from '../data/lobsters';

export default function StatusPanel() {
  const totalTasks = lobsters.reduce((sum, l) => sum + l.tasksToday, 0);
  const avgLoad = Math.round(lobsters.reduce((sum, l) => sum + l.load, 0) / lobsters.length);
  const onlineCount = lobsters.filter(l => l.status === 'online').length;
  const busyCount = lobsters.filter(l => l.status === 'busy').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Total Tasks */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-blue-900/50 to-blue-800/30 rounded-xl p-4 border border-blue-700/50"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-300 text-sm">今日总任务</p>
            <p className="text-3xl font-bold text-white mt-1">{totalTasks}</p>
          </div>
          <div className="text-4xl">📋</div>
        </div>
      </motion.div>

      {/* Average Load */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 rounded-xl p-4 border border-purple-700/50"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-300 text-sm">平均负载</p>
            <p className={`text-3xl font-bold mt-1 ${
              avgLoad > 70 ? 'text-red-400' : avgLoad > 50 ? 'text-yellow-400' : 'text-green-400'
            }`}>{avgLoad}%</p>
          </div>
          <div className="text-4xl">⚡</div>
        </div>
      </motion.div>

      {/* Online Count */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-br from-green-900/50 to-green-800/30 rounded-xl p-4 border border-green-700/50"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-300 text-sm">在线龙虾</p>
            <p className="text-3xl font-bold text-white mt-1">{onlineCount}</p>
          </div>
          <div className="text-4xl">🟢</div>
        </div>
      </motion.div>

      {/* Busy Count */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-br from-yellow-900/50 to-yellow-800/30 rounded-xl p-4 border border-yellow-700/50"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-yellow-300 text-sm">忙碌中</p>
            <p className="text-3xl font-bold text-white mt-1">{busyCount}</p>
          </div>
          <div className="text-4xl">🔥</div>
        </div>
      </motion.div>

      {/* Lobster List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="col-span-full bg-gray-900/50 rounded-xl p-4 border border-gray-700"
      >
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          🦞 龙虾军团状态
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {lobsters.map((lobster, index) => (
            <motion.div
              key={lobster.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + index * 0.05 }}
              className="bg-gray-800/50 rounded-lg p-3 hover:bg-gray-700/50 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center text-lg"
                  style={{ backgroundColor: lobster.color }}
                >
                  {lobster.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{lobster.name}</p>
                  <p className="text-gray-400 text-xs truncate">{lobster.role}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className={`${
                  lobster.status === 'online' ? 'text-green-400' :
                  lobster.status === 'busy' ? 'text-yellow-400' : 'text-gray-400'
                }`}>
                  {lobster.status === 'online' ? '🟢' :
                   lobster.status === 'busy' ? '🟡' : '⚪'}
                </span>
                <span className={`${
                  lobster.load > 80 ? 'text-red-400' :
                  lobster.load > 50 ? 'text-yellow-400' : 'text-green-400'
                }`}>
                  {lobster.load}%
                </span>
              </div>
              {/* Mini load bar */}
              <div className="mt-2 h-1 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${lobster.load}%` }}
                  transition={{ delay: 0.8 + index * 0.05, duration: 0.5 }}
                  className="h-full rounded-full"
                  style={{ 
                    backgroundColor: lobster.load > 80 ? '#ef4444' : 
                                    lobster.load > 50 ? '#f59e0b' : '#22c55e'
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
