import RadarChart from '../components/RadarChart';
import StatusPanel from '../components/StatusPanel';
import Heatmap from '../components/Heatmap';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Header */}
      <header className="border-b border-gray-700 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-4xl">🦞</div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                  Lobster Radar
                </h1>
                <p className="text-sm text-gray-400">龙虾军团实时雷达</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                实时同步
              </div>
              <a 
                href="https://github.com/JlmDoc/lobster-radar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.308-.494-1.055-1.205-1.338-1.205-1.338-.99-.678.075-.665.075-.665 1.093.076 1.668 1.12 1.668 1.12.982 1.668 2.576 1.187 3.2.907.1-.775.384-1.187.699-1.447-2.445-.278-5.016-1.224-5.016-5.447 0-1.204.43-2.188 1.136-2.957-.114-.278-.493-1.4.108-2.917 0 0 .928-.297 3.04 1.127.882-.246 1.828-.369 2.768-.369.94 0 1.886.123 2.768.369 2.112-1.424 3.04-1.127 3.04-1.127.601 1.517.222 2.639.108 2.917.707.769 1.136 1.753 1.136 2.957 0 4.234-2.575 5.166-5.029 5.442.395.34.743 1.012.743 2.043 0 1.475-.014 2.661-.014 3.025 0 .268.18.579.688.48C19.138 20.193 22 16.433 22 12.017 22 6.484 17.523 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Status Panel */}
        <StatusPanel />

        {/* Radar and Heatmap Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Radar Chart */}
          <div className="lg:col-span-2 bg-gray-900/50 rounded-xl p-4 border border-gray-700">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              🎯 协作雷达
            </h2>
            <RadarChart />
          </div>

          {/* Heatmap */}
          <div className="lg:col-span-1">
            <Heatmap />
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>🦞 龙虾帝国 - Lobster Empire | 实时协作可视化平台</p>
        </div>
      </main>
    </div>
  );
}
