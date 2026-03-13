'use client';

import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { motion } from 'framer-motion';
import { lobsters, Lobster } from '../data/lobsters';
import { connections } from '../data/connections';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyNode = any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyLink = any;

export default function RadarChart() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedLobster, setSelectedLobster] = useState<Lobster | null>(null);
  const [isDemo, setIsDemo] = useState(false);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 800;
    const height = 600;
    const centerX = width / 2;
    const centerY = height / 2;

    // Clear previous content
    d3.select(svgRef.current).selectAll('*').remove();

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', [0, 0, width, height]);

    // Add gradient background
    const defs = svg.append('defs');
    
    // Radial gradient for background
    const radialGradient = defs.append('radialGradient')
      .attr('id', 'bg-gradient')
      .attr('cx', '50%')
      .attr('cy', '50%')
      .attr('r', '50%');
    
    radialGradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#1a1a2e');
    
    radialGradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#0f0f1a');

    svg.append('rect')
      .attr('width', width)
      .attr('height', height)
      .attr('fill', 'url(#bg-gradient)');

    // Add radar circles
    const radarCircles = [80, 140, 200, 260];
    radarCircles.forEach((r, i) => {
      svg.append('circle')
        .attr('cx', centerX)
        .attr('cy', centerY)
        .attr('r', r)
        .attr('fill', 'none')
        .attr('stroke', `rgba(100, 200, 255, ${0.1 + i * 0.05})`)
        .attr('stroke-width', 1)
        .attr('stroke-dasharray', i % 2 === 0 ? 'none' : '5,5');
    });

    // Add radar lines
    const numLines = 12;
    for (let i = 0; i < numLines; i++) {
      const angle = (i * 2 * Math.PI) / numLines;
      svg.append('line')
        .attr('x1', centerX)
        .attr('y1', centerY)
        .attr('x2', centerX + 280 * Math.cos(angle))
        .attr('y2', centerY + 280 * Math.sin(angle))
        .attr('stroke', 'rgba(100, 200, 255, 0.1)')
        .attr('stroke-width', 1);
    }

    // Create nodes
    const nodes: AnyNode[] = lobsters.map((l, i) => {
      const angle = (i * 2 * Math.PI) / lobsters.length - Math.PI / 2;
      const radius = 150 + (l.load / 100) * 50;
      return {
        ...l,
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle),
      };
    });

    // Create links
    const links: AnyLink[] = connections.map(c => ({
      source: c.from,
      target: c.to,
      strength: c.strength,
    }));

    // Create simulation
    const simulation = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(links)
        .id((d: AnyNode) => d.id)
        .distance(150)
        .strength((d: AnyLink) => d.strength))
      .force('charge', d3.forceManyBody().strength(-200))
      .force('center', d3.forceCenter(centerX, centerY))
      .force('collision', d3.forceCollide().radius(40));

    // Draw links
    const linkGroup = svg.append('g').attr('class', 'links');
    
    const link = linkGroup.selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke', (d: AnyLink) => {
        const sourceId = typeof d.source === 'string' ? d.source : d.source.id;
        const sourceNode = nodes.find((n: AnyNode) => n.id === sourceId);
        return sourceNode?.color || '#666';
      })
      .attr('stroke-opacity', (d: AnyLink) => d.strength * 0.8)
      .attr('stroke-width', (d: AnyLink) => d.strength * 3);

    // Draw nodes
    const nodeGroup = svg.append('g').attr('class', 'nodes');

    const node = nodeGroup.selectAll('g')
      .data(nodes)
      .join('g')
      .attr('class', 'node')
      .style('cursor', 'pointer');

    // Note: Drag behavior removed to avoid D3.js type complexity in TypeScript strict mode

    // Add glow effect
    node.append('circle')
      .attr('r', 30)
      .attr('fill', (d: AnyNode) => d.color)
      .attr('opacity', 0.3)
      .attr('filter', 'blur(8px)');

    // Add main circle
    node.append('circle')
      .attr('r', 24)
      .attr('fill', (d: AnyNode) => d.color)
      .attr('stroke', '#fff')
      .attr('stroke-width', 2)
      .attr('class', 'main-circle');

    // Add status indicator
    node.append('circle')
      .attr('r', 6)
      .attr('cx', 18)
      .attr('cy', -18)
      .attr('fill', (d: AnyNode) => {
        switch (d.status) {
          case 'online': return '#22c55e';
          case 'busy': return '#f59e0b';
          case 'idle': return '#6b7280';
          default: return '#6b7280';
        }
      })
      .attr('stroke', '#fff')
      .attr('stroke-width', 2);

    // Add emoji
    node.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '0.35em')
      .attr('font-size', '18px')
      .text((d: AnyNode) => d.emoji);

    // Add name label
    node.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', 40)
      .attr('fill', '#fff')
      .attr('font-size', '12px')
      .attr('font-weight', 'bold')
      .text((d: AnyNode) => d.name);

    // Add role label
    node.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', 55)
      .attr('fill', 'rgba(255,255,255,0.6)')
      .attr('font-size', '10px')
      .text((d: AnyNode) => d.role);

    // Add load bar background
    node.append('rect')
      .attr('x', -20)
      .attr('y', 62)
      .attr('width', 40)
      .attr('height', 4)
      .attr('rx', 2)
      .attr('fill', 'rgba(255,255,255,0.2)');

    // Add load bar
    node.append('rect')
      .attr('x', -20)
      .attr('y', 62)
      .attr('width', (d: AnyNode) => (d.load / 100) * 40)
      .attr('height', 4)
      .attr('rx', 2)
      .attr('fill', (d: AnyNode) => {
        if (d.load > 80) return '#ef4444';
        if (d.load > 50) return '#f59e0b';
        return '#22c55e';
      });

    // Click handler
    node.on('click', (event: MouseEvent, d: AnyNode) => {
      event.stopPropagation();
      setSelectedLobster(d);
    });

    // Update positions on tick
    simulation.on('tick', () => {
      link
        .attr('x1', (d: AnyLink) => d.source.x || 0)
        .attr('y1', (d: AnyLink) => d.source.y || 0)
        .attr('x2', (d: AnyLink) => d.target.x || 0)
        .attr('y2', (d: AnyLink) => d.target.y || 0);

      node.attr('transform', (d: AnyNode) => `translate(${d.x || 0},${d.y || 0})`);
    });

    // Demo mode animation
    if (isDemo) {
      let angle = 0;
      const animate = () => {
        angle += 0.02;
        nodes.forEach((node: AnyNode, i: number) => {
          const baseAngle = (i * 2 * Math.PI) / nodes.length - Math.PI / 2;
          const radius = 150 + Math.sin(angle + i) * 30 + (node.load / 100) * 50;
          node.x = centerX + radius * Math.cos(baseAngle + angle * 0.1);
          node.y = centerY + radius * Math.sin(baseAngle + angle * 0.1);
        });
        simulation.alpha(0.3).restart();
        if (isDemo) {
          requestAnimationFrame(animate);
        }
      };
      animate();
    }

    return () => {
      simulation.stop();
    };
  }, [isDemo]);

  return (
    <div className="relative">
      <svg ref={svgRef} className="w-full h-auto" />
      
      {/* Demo Mode Toggle */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsDemo(!isDemo)}
        className={`absolute top-4 right-4 px-4 py-2 rounded-full font-medium transition-colors ${
          isDemo 
            ? 'bg-green-500 text-white' 
            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
        }`}
      >
        {isDemo ? '🚀 演示中' : '▶️ 演示模式'}
      </motion.button>

      {/* Selected Lobster Panel */}
      {selectedLobster && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          className="absolute top-4 left-4 bg-gray-900/90 backdrop-blur-sm rounded-xl p-4 border border-gray-700 min-w-[250px]"
        >
          <button
            onClick={() => setSelectedLobster(null)}
            className="absolute top-2 right-2 text-gray-400 hover:text-white"
          >
            ✕
          </button>
          <div className="flex items-center gap-3 mb-3">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
              style={{ backgroundColor: selectedLobster.color }}
            >
              {selectedLobster.emoji}
            </div>
            <div>
              <h3 className="font-bold text-white">{selectedLobster.name}</h3>
              <p className="text-sm text-gray-400">{selectedLobster.role}</p>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">状态</span>
              <span className={`font-medium ${
                selectedLobster.status === 'online' ? 'text-green-400' :
                selectedLobster.status === 'busy' ? 'text-yellow-400' : 'text-gray-400'
              }`}>
                {selectedLobster.status === 'online' ? '🟢 在线' :
                 selectedLobster.status === 'busy' ? '🟡 忙碌' : '⚪ 空闲'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">负载</span>
              <span className={`font-medium ${
                selectedLobster.load > 80 ? 'text-red-400' :
                selectedLobster.load > 50 ? 'text-yellow-400' : 'text-green-400'
              }`}>
                {selectedLobster.load}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">当前任务</span>
              <span className="text-white">{selectedLobster.currentTask || '无'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">今日任务</span>
              <span className="text-white">{selectedLobster.tasksToday} 个</span>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
