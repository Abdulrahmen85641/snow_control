import { Zap, Clock, Target, CheckSquare, BarChart3, Check } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ReferenceLine, Cell,
} from 'recharts';
import DashboardCard from '@/components/DashboardCard';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedBar from '@/components/AnimatedBar';
import NumberCounter from '@/components/NumberCounter';
import { useDashboardData } from '@/contexts/DashboardDataContext';

const priorityColors: Record<string, string> = {
  high: '#FF6B5B',
  medium: '#D4A000',
  low: '#8DB0A4',
};

export default function TimePage() {
  const { data, toggleTaskDone } = useDashboardData();
  const completedTasks = data.todayTasks.filter(t => t.done).length;
  const taskProgress = (completedTasks / data.todayTasks.length) * 100;

  return (
    <div className="space-y-6">
      {/* Top Stats Row */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-[2]">
          <ScrollReveal>
            <DashboardCard title="Productivity Score" action={<Zap size={16} className="text-[#006D62]" />}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 py-4">
                <div>
                  <span className="text-5xl font-mono text-[#121212] font-bold">
                    <NumberCounter end={78} className="text-5xl font-mono text-[#121212] font-bold" />
                  </span>
                  <span className="text-sm text-[#6B6B6B] ml-1">/100</span>
                  <p className="text-sm text-[#006D62] font-medium mt-2">Productive Day</p>
                  <p className="text-xs text-[#6B6B6B] mt-1">+15% vs average</p>
                </div>
                <div className="flex-1 grid grid-cols-2 gap-4">
                  {[
                    { label: 'Deep Work', pct: '45%', color: '#006D62' },
                    { label: 'Meetings', pct: '25%', color: '#8DB0A4' },
                    { label: 'Breaks', pct: '15%', color: '#F0F0F0' },
                    { label: 'Other', pct: '15%', color: '#D0D0D0' },
                  ].map(s => (
                    <div key={s.label} className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                      <span className="text-xs text-[#6B6B6B]">{s.label} {s.pct}</span>
                    </div>
                  ))}
                </div>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
        <div className="flex-1">
          <ScrollReveal delay={0.08}>
            <DashboardCard title="Today's Hours" action={<Clock size={16} className="text-[#006D62]" />}>
              <div className="py-4 space-y-4">
                {/* Stacked bar */}
                <div className="w-full h-4 rounded-full overflow-hidden flex">
                  {data.timeSegments.map(s => (
                    <div
                      key={s.name}
                      style={{ width: `${s.percent}%`, backgroundColor: s.color }}
                      className="h-full"
                      title={`${s.name}: ${s.hours}h (${s.percent}%)`}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                  {data.timeSegments.map(s => (
                    <div key={s.name} className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                      <span className="text-xs text-[#6B6B6B]">{s.name} {s.hours}h</span>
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
        {/* Weekly Schedule Heatmap */}
        <div className="flex-[2]">
          <ScrollReveal>
            <DashboardCard title="Week at a Glance" action={<Clock size={16} className="text-[#006D62]" />}>
              <div className="pt-4 overflow-x-auto">
                <div className="grid grid-cols-[auto_repeat(7,1fr)] gap-1 min-w-[400px]">
                  {/* Header */}
                  <div />
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                    <div key={d} className="text-center text-[10px] font-medium tracking-wider uppercase text-[#6B6B6B] pb-1">
                      {d}
                    </div>
                  ))}
                  {/* Time blocks */}
                  {['6AM', '8AM', '10AM', '12PM', '2PM', '4PM', '6PM', '8PM'].map((time, ti) => (
                    <div key={time} className="contents">
                      <span className="text-[10px] text-[#6B6B6B] pr-1 flex items-center">{time}</span>
                      {Array.from({ length: 7 }).map((_, di) => {
                        // Use deterministic values based on position
                        const seed = (ti * 7 + di) * 2654435761;
                        const intensity = ((seed >>> 0) % 100) / 100;
                        let bg = '#F5F5F5';
                        if (intensity > 0.75) bg = '#006D62';
                        else if (intensity > 0.5) bg = '#8DB0A4';
                        else if (intensity > 0.25) bg = '#E6F2EF';
                        return (
                          <div
                            key={di}
                            className="rounded-sm h-6 transition-all hover:scale-110 cursor-pointer"
                            style={{ backgroundColor: bg }}
                            title={`${time} — Activity level: ${Math.round(intensity * 100)}%`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>

        {/* Today's Tasks */}
        <div className="flex-1">
          <ScrollReveal delay={0.08}>
            <DashboardCard title="Today's Tasks" action={<CheckSquare size={16} className="text-[#006D62]" />}>
              <div className="pt-2 space-y-2">
                {data.todayTasks.map((task, ti) => (
                  <button
                    key={task.title}
                    onClick={() => toggleTaskDone(ti)}
                    className="flex items-start gap-2 py-1.5 w-full text-left hover:bg-[#FAFAFA] rounded-lg px-1 transition-colors"
                  >
                    <div
                      className={`w-4 h-4 rounded border-2 flex items-center justify-center mt-0.5 flex-shrink-0 transition-colors ${
                        task.done
                          ? 'bg-[#006D62] border-[#006D62]'
                          : 'border-[#D0D0D0]'
                      }`}
                    >
                      {task.done && <Check size={10} className="text-white" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className={`text-sm ${task.done ? 'text-[#6B6B6B] line-through' : 'text-[#121212]'}`}>
                        {task.title}
                      </span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span
                          className="text-[10px] font-medium px-1.5 py-0.5 rounded"
                          style={{
                            backgroundColor: `${priorityColors[task.priority]}15`,
                            color: priorityColors[task.priority],
                          }}
                        >
                          {task.priority}
                        </span>
                        <span className="text-[10px] text-[#6B6B6B]">{task.estimate}</span>
                      </div>
                    </div>
                  </button>
                ))}
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[#6B6B6B]">{completedTasks}/{data.todayTasks.length} completed</span>
                  </div>
                  <AnimatedBar percentage={taskProgress} height={6} showLabel={false} />
                </div>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        {/* Focus Sessions */}
        <ScrollReveal delay={0}>
          <DashboardCard title="Focus Sessions" action={<Target size={16} className="text-[#006D62]" />}>
            <div className="pt-2">
              <span className="text-sm font-mono text-[#121212]">{data.focusSessions.length} sessions today</span>
              <div className="flex items-end gap-2 h-[80px] mt-4">
                {data.focusSessions.map((s, i) => {
                  const heightPct = (s.duration / 60) * 100;
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full bg-[#006D62] rounded-t-md transition-all hover:bg-[#8DB0A4]"
                        style={{ height: `${heightPct}%` }}
                      />
                      <span className="text-[10px] text-[#6B6B6B]">{s.duration}m</span>
                    </div>
                  );
                })}
              </div>
              <p className="text-sm text-[#006D62] mt-3 font-medium">
                {Math.floor(data.focusSessions.reduce((a, b) => a + b.duration, 0) / 60)}h {data.focusSessions.reduce((a, b) => a + b.duration, 0) % 60}m deep work
              </p>
            </div>
          </DashboardCard>
        </ScrollReveal>

        {/* Weekly Productivity */}
        <ScrollReveal delay={0.08}>
          <DashboardCard title="Weekly Productivity" action={<BarChart3 size={16} className="text-[#006D62]" />}>
            <div className="h-[180px] mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.weeklyProductivity} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="4 4" stroke="#F0F0F0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: '#121212', color: '#fff', borderRadius: 8, border: 'none', padding: '8px 12px', fontSize: 12 }}
                  />
                  <ReferenceLine y={72} stroke="#D0D0D0" strokeDasharray="4 4" />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]} animationDuration={800}>
                    {data.weeklyProductivity.map((_entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 3 ? '#8DB0A4' : '#006D62'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>
        </ScrollReveal>

        {/* Time Audit */}
        <ScrollReveal delay={0.16}>
          <DashboardCard title="Time Audit">
            <div className="pt-2 space-y-4">
              <span className="text-sm font-mono text-[#121212]">42h this week</span>
              <div className="space-y-3">
                {[
                  { label: 'Productive', hours: 28, pct: 67, color: '#006D62' },
                  { label: 'Neutral', hours: 8, pct: 19, color: '#8DB0A4' },
                  { label: 'Distracted', hours: 6, pct: 14, color: '#FF6B5B' },
                ].map(cat => (
                  <div key={cat.label}>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-[#121212]">{cat.label}</span>
                      <span className="text-xs text-[#6B6B6B]">{cat.hours}h ({cat.pct}%)</span>
                    </div>
                    <AnimatedBar percentage={cat.pct} height={8} color={cat.color} gradient={false} showLabel={false} />
                  </div>
                ))}
              </div>
              <p className="text-sm text-[#006D62] font-medium pt-2">
                +8% more productive than last week
              </p>
            </div>
          </DashboardCard>
        </ScrollReveal>
      </div>
    </div>
  );
}
