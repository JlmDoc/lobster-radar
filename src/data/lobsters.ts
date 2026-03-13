export const lobsters = [
  { id: 'xiabao-01', name: '虾宝一号', role: '总台/统帅', emoji: '🦞', color: '#DC2626', status: 'online', load: 75, currentTask: '调度任务', tasksToday: 12 },
  { id: 'xiabao-02', name: '虾宝二号', role: '产品专家', emoji: '🦐', color: '#EA580C', status: 'online', load: 30, currentTask: '需求分析', tasksToday: 5 },
  { id: 'xiabao-03', name: '虾宝三号', role: '工程师', emoji: '🔧', color: '#2563EB', status: 'busy', load: 90, currentTask: '代码开发', tasksToday: 8 },
  { id: 'xiabao-04', name: '虾宝四号', role: '数据分析师', emoji: '📊', color: '#16A34A', status: 'online', load: 45, currentTask: '数据报表', tasksToday: 6 },
  { id: 'xiabao-05', name: '虾宝五号', role: '投资/财务', emoji: '💰', color: '#CA8A04', status: 'idle', load: 15, currentTask: null, tasksToday: 3 },
  { id: 'xiabao-06', name: '虾宝六号', role: '宣传/运营', emoji: '📢', color: '#9333EA', status: 'online', load: 60, currentTask: '内容创作', tasksToday: 7 },
  { id: 'xiabao-07', name: '虾宝七号', role: '搜索/研究', emoji: '🔍', color: '#4F46E5', status: 'online', load: 50, currentTask: '竞品调研', tasksToday: 4 },
  { id: 'xiabao-08', name: '虾宝八号', role: '情感/客服', emoji: '💬', color: '#EC4899', status: 'idle', load: 20, currentTask: null, tasksToday: 2 },
  { id: 'xiabao-09', name: '虾宝九号', role: '自动化', emoji: '⚡', color: '#06B6D4', status: 'online', load: 55, currentTask: '流程优化', tasksToday: 5 },
  { id: 'xiabao-10', name: '虾宝十号', role: '复核/安全', emoji: '🛡️', color: '#6B7280', status: 'online', load: 40, currentTask: '安全审计', tasksToday: 4 },
];

export type Lobster = typeof lobsters[0];
