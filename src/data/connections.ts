export const connections = [
  { from: 'xiabao-01', to: 'xiabao-02', strength: 0.8 },
  { from: 'xiabao-01', to: 'xiabao-03', strength: 0.9 },
  { from: 'xiabao-02', to: 'xiabao-03', strength: 0.7 },
  { from: 'xiabao-03', to: 'xiabao-10', strength: 0.6 },
  { from: 'xiabao-05', to: 'xiabao-10', strength: 0.5 },
  { from: 'xiabao-07', to: 'xiabao-01', strength: 0.4 },
];

export type Connection = typeof connections[0];
