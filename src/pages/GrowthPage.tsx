import { Target, Star, Trophy, Check } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import DashboardCard from '@/components/DashboardCard';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedRing from '@/components/AnimatedRing';
import AnimatedBar from '@/components/AnimatedBar';
import { useDashboardData } from '@/contexts/DashboardDataContext';

export default function GrowthPage() {
  const { data, toggleHabitDay } = useDashboardData();

  return (
    <div className="space-y-6">
      {/* Top Stats Row */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-[2]">
          <ScrollReveal>
            <DashboardCard title="Active Goals" action={<Target size={16} className="text-[#006D62]" />}>
              <div className="space-y-4 py-2">
                {/* Timeline line */}
                <div className="relative pl-6">
                  <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-[#F0F0F0]" />
                  {data.growthGoals.map((goal, i) => (
                    <div key={goal.name} className="relative mb-4 last:mb-0">
                      <div
                        className="absolute -left-4 top-1.5 w-2.5 h-2.5 rounded-full border-2 border-white"
                        style={{ backgroundColor: goal.color }}
                      />
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-[#121212]">{goal.name}</span>
                        <span className="text-xs text-[#6B6B6B]">{goal.current}/{goal.target}</span>
                      </div>
                      <AnimatedBar
                        percentage={(goal.current / goal.target) * 100}
                        height={8}
                        color={goal.color}
                        gradient={false}
                        delay={i * 200}
                        showLabel={false}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
        <div className="flex-1">
          <ScrollReveal delay={0.08}>
            <DashboardCard title="Growth Score">
              <div className="flex flex-col items-center py-6">
                <AnimatedRing
                  percentage={71}
                  size={140}
                  color="#006D62"
                  centerContent={
                    <div className="text-center">
                      <span className="text-3xl font-mono text-[#121212] font-bold">71</span>
                      <span className="text-sm text-[#6B6B6B] block">/100</span>
                    </div>
                  }
                />
                <p className="text-sm text-[#8DB0A4] mt-4">Steady Progress</p>
                <p className="text-xs text-[#006D62] mt-1">+12% this quarter</p>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
      </div>

      {/* Main Content Row */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Habit Tracker */}
        <div className="flex-[2]">
          <ScrollReveal>
            <DashboardCard title="7-Day Habit Tracker" action={<Target size={16} className="text-[#006D62]" />}>
              <div className="pt-4 overflow-x-auto">
                {/* Grid */}
                <div className="grid grid-cols-[auto_repeat(7,1fr)] gap-x-2 gap-y-2 items-center min-w-[400px]">
                  {/* Header row */}
                  <div />
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                    <div key={d + i} className="text-center text-[10px] font-medium tracking-wider uppercase text-[#6B6B6B] pb-1">
                      {d}
                    </div>
                  ))}
                  {/* Habit rows */}
                  {data.habits.map((habit, hi) => (
                    <div key={habit.name} className="contents">
                      <span className="text-[11px] font-medium text-[#121212] pr-2 truncate">
                        {habit.name}
                      </span>
                      {habit.days.map((day, di) => (
                        <button
                          key={di}
                          onClick={() => toggleHabitDay(hi, di)}
                          className={`
                            w-7 h-7 rounded-md flex items-center justify-center mx-auto
                            transition-all duration-200 cursor-pointer hover:scale-110
                            ${day.completed
                              ? 'bg-[#006D62]'
                              : day.partial
                                ? 'bg-[#8DB0A4]'
                                : 'bg-[#F0F0F0] hover:bg-[#E0E0E0]'
                            }
                          `}
                        >
                          {day.completed && <Check size={12} className="text-white" />}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>

        {/* Mood Timeline */}
        <div className="flex-1">
          <ScrollReveal delay={0.08}>
            <DashboardCard title="Mood This Week" action={<Star size={16} className="text-[#D4A000]" />}>
              <div className="h-[180px] sm:h-[220px] mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data.mood} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="moodGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#006D62" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#006D62" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="4 4" stroke="#F0F0F0" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
                    <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={{ fontSize: 12, fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ background: '#121212', color: '#fff', borderRadius: 8, border: 'none', padding: '8px 12px', fontSize: 12 }}
                    />
                    <Area type="monotone" dataKey="mood" stroke="#006D62" strokeWidth={2} fill="url(#moodGrad)" animationDuration={1500} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-center gap-3 mt-3 flex-wrap">
                {[
                  { label: 'Great', color: '#006D62' },
                  { label: 'Good', color: '#8DB0A4' },
                  { label: 'Okay', color: '#D4A000' },
                  { label: 'Low', color: '#FF6B5B' },
                ].map(m => (
                  <div key={m.label} className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: m.color }} />
                    <span className="text-[10px] text-[#6B6B6B]">{m.label}</span>
                  </div>
                ))}
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        {/* Reflection Journal */}
        <ScrollReveal delay={0}>
          <DashboardCard title="Recent Reflections">
            <div className="space-y-3 pt-2">
              {data.journal.map((entry, i) => (
                <div key={i} className="pb-3 border-b border-[#F0F0F0] last:border-0">
                  <span className="text-[10px] font-medium tracking-wider uppercase text-[#6B6B6B]">
                    {entry.date}
                  </span>
                  <p className="text-sm text-[#121212] mt-1 line-clamp-2">{entry.text}</p>
                  <span
                    className="inline-block mt-1.5 text-[10px] font-medium px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: entry.mood === 'great' ? '#E6F2EF' : entry.mood === 'low' ? '#FFF0EE' : '#FFF8E6',
                      color: entry.mood === 'great' ? '#006D62' : entry.mood === 'low' ? '#FF6B5B' : '#D4A000',
                    }}
                  >
                    {entry.mood === 'great' ? 'Great' : entry.mood === 'low' ? 'Low' : 'Okay'}
                  </span>
                </div>
              ))}
            </div>
          </DashboardCard>
        </ScrollReveal>

        {/* Weekly Focus */}
        <ScrollReveal delay={0.08}>
          <DashboardCard title="This Week's Focus" action={<Star size={16} className="text-[#D4A000]" />}>
            <div className="pt-2 space-y-4">
              <p
                className="text-2xl font-bold text-[#006D62]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Discipline
              </p>
              <p className="text-sm text-[#6B6B6B] italic">
                &ldquo;Consistency beats intensity. Show up every day.&rdquo;
              </p>
              <div className="space-y-2 pt-2">
                {[
                  { text: 'Morning routine 5/7 days', done: true },
                  { text: 'Complete 3 training runs', done: false },
                  { text: 'Read 2 book chapters', done: false },
                ].map(task => (
                  <div key={task.text} className="flex items-center gap-2">
                    <div
                      className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                        task.done
                          ? 'bg-[#006D62] border-[#006D62]'
                          : 'border-[#D0D0D0]'
                      }`}
                    >
                      {task.done && <Check size={10} className="text-white" />}
                    </div>
                    <span className={`text-sm ${task.done ? 'text-[#6B6B6B] line-through' : 'text-[#121212]'}`}>
                      {task.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </DashboardCard>
        </ScrollReveal>

        {/* Monthly Achievements */}
        <ScrollReveal delay={0.16}>
          <DashboardCard title="January Wins" action={<Trophy size={16} className="text-[#D4A000]" />}>
            <div className="space-y-3 pt-2">
              {data.achievements.map(ach => (
                <div
                  key={ach.title}
                  className="flex items-start gap-3 pl-3 border-l-[3px] py-1"
                  style={{ borderColor: ach.color }}
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#121212]">{ach.title}</p>
                    <p className="text-xs text-[#6B6B6B]">{ach.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>
        </ScrollReveal>
      </div>
    </div>
  );
}
