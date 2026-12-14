import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { EXPLORING_NODES } from '../data/portfolioData';

export function ExploringSection() {
  const [activeId, setActiveId] = useState<string>('agentic');

  const activeNode = useMemo(
    () => EXPLORING_NODES.find((n) => n.id === activeId) ?? EXPLORING_NODES[0],
    [activeId]
  );

  // Deduplicated undirected edge list
  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: { from: (typeof EXPLORING_NODES)[number]; to: (typeof EXPLORING_NODES)[number] }[] = [];

    for (const node of EXPLORING_NODES) {
      for (const targetId of node.connections) {
        const key = [node.id, targetId].sort().join('--');
        if (seen.has(key)) continue;
        seen.add(key);
        const target = EXPLORING_NODES.find((n) => n.id === targetId);
        if (target) list.push({ from: node, to: target });
      }
    }
    return list;
  }, []);

  return (
    <section id="exploring" className="relative border-b border-white/[0.08] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono-tech text-xs tracking-[0.22em] text-[#60A5FA] uppercase">
              05 // Learning Trajectory
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.025em] text-[#F4F6FA] uppercase sm:text-5xl">
              WHAT I&apos;M EXPLORING NEXT.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9CA3B4]">
            Active areas of curiosity and ongoing study — select any node on the map to inspect how
            these AI engineering directions connect.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Connected Technology Map */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="glass-editorial relative overflow-hidden p-5 sm:p-8 lg:col-span-7"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#646D80] uppercase">
                Connected Learning Topology
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#60A5FA]">
                <Compass className="h-3.5 w-3.5" />
                <span>Interactive Map</span>
              </span>
            </div>

            {/* Desktop / Tablet Topology Canvas */}
            <div className="relative hidden h-[440px] w-full border border-white/[0.06] bg-[#07080B]/80 sm:block">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {edges.map(({ from, to }) => {
                  const isHighlighted =
                    from.id === activeNode.id || to.id === activeNode.id;
                  return (
                    <line
                      key={`${from.id}-${to.id}`}
                      x1={from.position.x}
                      y1={from.position.y}
                      x2={to.position.x}
                      y2={to.position.y}
                      stroke={isHighlighted ? '#3B82F6' : 'rgba(226, 232, 240, 0.12)'}
                      strokeWidth={isHighlighted ? '0.45' : '0.22'}
                      strokeDasharray={isHighlighted ? 'none' : '1.2 1.2'}
                    />
                  );
                })}
              </svg>

              {EXPLORING_NODES.map((node) => {
                const isActive = node.id === activeNode.id;
                const isConnected = activeNode.connections.includes(node.id);

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    onMouseEnter={() => setActiveId(node.id)}
                    style={{
                      left: `${node.position.x}%`,
                      top: `${node.position.y}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 border px-3 py-1.5 text-left transition-all duration-200 ${
                      isActive
                        ? 'z-20 border-[#60A5FA] bg-[#3B82F6]/20 text-white shadow-[0_0_24px_rgba(59,130,246,0.35)]'
                        : isConnected
                          ? 'z-10 border-[#3B82F6]/45 bg-[#0D1017] text-[#F4F6FA]'
                          : 'border-white/12 bg-[#0B0D12]/90 text-[#9CA3B4] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <span className="block font-mono-tech text-[9px] tracking-[0.14em] text-[#60A5FA]">
                      {node.shortCode}
                    </span>
                    <span className="block max-w-[168px] text-xs leading-snug font-medium">
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Interactive Selector Grid */}
            <div className="grid grid-cols-1 gap-2.5 sm:hidden">
              {EXPLORING_NODES.map((node) => {
                const isActive = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    className={`flex items-center justify-between border px-4 py-3 text-left transition-colors ${
                      isActive
                        ? 'border-[#60A5FA] bg-[#3B82F6]/15 text-white'
                        : 'border-white/10 bg-[#07080B]/70 text-[#9CA3B4]'
                    }`}
                  >
                    <span className="text-sm font-medium">{node.label}</span>
                    <span className="font-mono-tech text-[10px] text-[#60A5FA]">
                      {node.shortCode}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Active Node Inspector & Full 8-Topic Index */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="glass-editorial p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs text-[#60A5FA]">
                  {activeNode.shortCode}
                </span>
                <span className="border border-white/12 px-2.5 py-0.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#9CA3B4] uppercase">
                  Active Learning Interest
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#F4F6FA] sm:text-3xl">
                {activeNode.label}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#D4D8E0] sm:text-base">
                {activeNode.summary}
              </p>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#646D80] uppercase">
                  Connected Directions
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeNode.connections.map((connId) => {
                    const target = EXPLORING_NODES.find((n) => n.id === connId);
                    if (!target) return null;
                    return (
                      <button
                        key={target.id}
                        type="button"
                        onClick={() => setActiveId(target.id)}
                        className="border border-white/12 bg-white/[0.03] px-3 py-1 font-mono-tech text-xs text-[#D4D8E0] transition-colors hover:border-[#3B82F6] hover:text-[#60A5FA]"
                      >
                        → {target.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Complete topic index for quick scan */}
            <div className="border border-white/[0.08] bg-[#0B0D12]/60 p-6">
              <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#646D80] uppercase">
                All Exploration Tracks (08)
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {EXPLORING_NODES.map((node) => {
                  const isActive = node.id === activeNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveId(node.id)}
                      className={`border px-2.5 py-1 font-mono-tech text-[11px] transition-colors ${
                        isActive
                          ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-[#60A5FA]'
                          : 'border-white/10 text-[#9CA3B4] hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {node.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
