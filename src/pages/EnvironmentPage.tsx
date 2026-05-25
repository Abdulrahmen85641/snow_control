import { Home, Leaf, Zap, Wrench, BarChart3, Check } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import DashboardCard from '@/components/DashboardCard';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedRing from '@/components/AnimatedRing';
import AnimatedBar from '@/components/AnimatedBar';
import NumberCounter from '@/components/NumberCounter';
import { useDashboardData } from '@/contexts/DashboardDataContext';

const roomStatusConfig: Record<string, { label: string; bg: string; color: string }> = {
  clean: { label: 'Clean', bg: '#E6F2EF', color: '#006D62' },
  attention: { label: 'Needs Attention', bg: '#FFF0EE', color: '#FF6B5B' },
  progress: { label: 'In Progress', bg: '#FFF8E6', color: '#D4A000' },
};

export default function EnvironmentPage() {
  const { data, toggleEcoTask } = useDashboardData();

  const completedEco = data.ecoTasks.filter(t => t.done).length;
  const totalLeaves = data.ecoTasks.reduce((a, b) => a + b.impact, 0);
  const earnedLeaves = data.ecoTasks.filter(t => t.done).reduce((a, b) => a + b.impact, 0);

  return (
    <div className="space-y-6">
      {/* Top Stats Row */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-[2]">
          <ScrollReveal>
            <DashboardCard title="Your Spaces" action={<Home size={16} className="text-[#006D62]" />}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
                {data.rooms.map(room => {
                  const status = roomStatusConfig[room.status];
                  return (
                    <div key={room.name} className="flex items-center justify-between p-3 bg-[#FAFAFA] rounded-xl">
                      <div className="flex items-center gap-2">
                        <Home size={16} className="text-[#6B6B6B]" />
                        <span className="text-sm font-medium text-[#121212]">{room.name}</span>
                      </div>
                      <span
                        className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: status.bg, color: status.color }}
                      >
                        {status.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
        <div className="flex-1">
          <ScrollReveal delay={0.08}>
            <DashboardCard title="Sustainability" action={<Leaf size={16} className="text-[#006D62]" />}>
              <div className="flex flex-col items-center py-4">
                <AnimatedRing
                  percentage={88}
                  size={140}
                  color="#006D62"
                  centerContent={
                    <div className="text-center">
                      <span className="text-3xl font-mono text-[#121212] font-bold">88</span>
                      <span className="text-sm text-[#6B6B6B] block">/100</span>
                    </div>
                  }
                />
                <p className="text-sm text-[#006D62] font-medium mt-3">Eco-Friendly</p>
                <p className="text-xs text-[#006D62] mt-1">+12% this month</p>
                <div className="flex justify-center gap-4 mt-4 flex-wrap">
                  {[
                    { label: 'Energy', grade: 'A-', color: '#006D62' },
                    { label: 'Waste', grade: 'B+', color: '#8DB0A4' },
                    { label: 'Water', grade: 'A', color: '#006D62' },
                  ].map(m => (
                    <div key={m.label} className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: m.color }} />
                      <span className="text-xs text-[#6B6B6B]">{m.label}: {m.grade}</span>
                    </div>
                  ))}
                </div>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
      </div>

      {/* Main Content Row */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Energy Usage */}
        <div className="flex-[2]">
          <ScrollReveal>
            <DashboardCard title="Energy Consumption" action={<Zap size={16} className="text-[#006D62]" />}>
              <div className="h-[200px] sm:h-[260px] mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data.energy} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="energyGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#006D62" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#006D62" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="4 4" stroke="#F0F0F0" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
                    <YAxis domain={[15, 30]} tick={{ fontSize: 12, fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ background: '#121212', color: '#fff', borderRadius: 8, border: 'none', padding: '8px 12px', fontSize: 12 }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#006D62" strokeWidth={2} fill="url(#energyGrad)" animationDuration={1500} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-sm font-mono text-[#121212] font-medium">
                  {(data.energy.reduce((a, b) => a + b.value, 0) / data.energy.length).toFixed(1)} kWh/day
                </span>
                <span className="text-xs text-[#006D62]">-8%</span>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>

        {/* Eco Tasks */}
        <div className="flex-1">
          <ScrollReveal delay={0.08}>
            <DashboardCard title="Eco Actions" action={<Leaf size={16} className="text-[#006D62]" />}>
              <div className="space-y-2 pt-2">
                {data.ecoTasks.map((task, ti) => (
                  <button
                    key={task.title}
                    onClick={() => toggleEcoTask(ti)}
                    className="flex items-center gap-2 py-1.5 w-full text-left hover:bg-[#FAFAFA] rounded-lg px-1 transition-colors"
                  >
                    <div
                      className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                        task.done
                          ? 'bg-[#006D62] border-[#006D62]'
                          : 'border-[#D0D0D0]'
                      }`}
                    >
                      {task.done && <Check size={10} className="text-white" />}
                    </div>
                    <span className={`text-sm flex-1 ${task.done ? 'text-[#6B6B6B] line-through' : 'text-[#121212]'}`}>
                      {task.title}
                    </span>
                    <div className="flex gap-0.5">
                      {Array.from({ length: task.impact }).map((_, li) => (
                        <Leaf key={li} size={10} className="text-[#006D62]" fill="#006D62" />
                      ))}
                    </div>
                  </button>
                ))}
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[#6B6B6B]">{completedEco}/{data.ecoTasks.length} completed</span>
                    <span className="text-xs text-[#6B6B6B]">{earnedLeaves}/{totalLeaves} leaves</span>
                  </div>
                  <AnimatedBar percentage={(completedEco / data.ecoTasks.length) * 100} height={6} showLabel={false} />
                </div>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        {/* Monthly Comparison */}
        <ScrollReveal delay={0}>
          <DashboardCard title="vs Last Month" action={<BarChart3 size={16} className="text-[#006D62]" />}>
            <div className="space-y-4 pt-2">
              {data.monthlyComparison.map(item => (
                <div key={item.metric}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-[#121212]">{item.metric}</span>
                    <span className="text-xs text-[#006D62] font-medium">-{item.percent}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-3 bg-[#F0F0F0] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: '60%', backgroundColor: '#F0F0F0' }}
                      />
                    </div>
                    <div className="flex-1 h-3 bg-[#F0F0F0] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: '80%', backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-[10px] text-[#6B6B6B]">{item.previous.toLocaleString()}</span>
                    <span className="text-[10px] text-[#121212] font-medium">{item.current.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>
        </ScrollReveal>

        {/* Home Maintenance */}
        <ScrollReveal delay={0.08}>
          <DashboardCard title="Maintenance Log" action={<Wrench size={16} className="text-[#6B6B6B]" />}>
            <div className="space-y-3 pt-2">
              {data.maintenance.map(item => (
                <div key={item.name} className="pb-3 border-b border-[#F0F0F0] last:border-0">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.dotColor }} />
                    <span className="text-sm font-medium text-[#121212]">{item.name}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-[10px] text-[#6B6B6B]">
                    <span>{item.frequency}</span>
                    <span>Last: {item.lastDone}</span>
                    <span className={item.status === 'overdue' ? 'text-[#FF6B5B]' : item.status === 'due-soon' ? 'text-[#D4A000]' : 'text-[#006D62]'}>
                      {item.nextDue}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>
        </ScrollReveal>

        {/* Nature Connection - Teal gradient card */}
        <ScrollReveal delay={0.16}>
          <DashboardCard
            style={{ background: 'linear-gradient(90deg, #006D62 0%, #8DB0A4 100%)' }}
          >
            <h3 className="text-base font-medium text-white mb-4">Time in Nature</h3>
            <div className="py-2">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-mono text-white font-bold">
                  <NumberCounter end={4.5} decimals={1} className="text-4xl font-mono text-white font-bold" />
                </span>
                <span className="text-sm text-white/80">this week</span>
              </div>
              <p className="text-sm text-white/90 mt-2">Goal: 5h</p>
              <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden mt-2">
                <div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width: '90%' }} />
              </div>
              <div className="space-y-1.5 mt-4">
                {[
                  { label: 'Park walk', hours: '2h' },
                  { label: 'Gardening', hours: '1.5h' },
                  { label: 'Hiking', hours: '1h' },
                ].map(a => (
                  <div key={a.label} className="flex justify-between">
                    <span className="text-xs text-white/80">{a.label}</span>
                    <span className="text-xs text-white">{a.hours}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-white italic mt-4">
                One more 30-min walk to hit your goal!
              </p>
            </div>
          </DashboardCard>
        </ScrollReveal>
      </div>
    </div>
  );
}
