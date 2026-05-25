import { Droplets } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';
import DashboardCard from '@/components/DashboardCard';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedRing from '@/components/AnimatedRing';
import AnimatedBar from '@/components/AnimatedBar';
import NumberCounter from '@/components/NumberCounter';
import { useDashboardData } from '@/contexts/DashboardDataContext';

function ActivityRings({ rings }: { rings: typeof import('@/data/dashboardData').activityRings }) {
  const size = 200;
  const cx = size / 2;
  const cy = size / 2;

  return (
    <svg width={size} height={size} className="mx-auto max-w-full">
      {rings.map((ring, i) => {
        const r = 80 - i * 22;
        const circumference = 2 * Math.PI * r;
        const offset = circumference - (ring.value / ring.max) * circumference;
        return (
          <g key={ring.label}>
            <circle
              cx={cx} cy={cy} r={r}
              fill="none" stroke="#F0F0F0" strokeWidth={ring.strokeWidth}
            />
            <circle
              cx={cx} cy={cy} r={r}
              fill="none" stroke={ring.color} strokeWidth={ring.strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-[1500ms] ease-out"
              style={{
                transformOrigin: 'center',
                transform: 'rotate(-90deg)',
                filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.1))',
              }}
            />
          </g>
        );
      })}
    </svg>
  );
}

export default function HealthPage() {
  const { data } = useDashboardData();

  return (
    <div className="space-y-6">
      {/* Top Stats Row */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-[2]">
          <ScrollReveal>
            <DashboardCard title="Today's Activity" subtitle="Move, exercise, stand">
              <div className="flex flex-col items-center py-4">
                <ActivityRings rings={data.activityRings} />
                <div className="flex justify-center gap-4 sm:gap-8 mt-4 flex-wrap">
                  {data.activityRings.map(ring => (
                    <div key={ring.label} className="text-center">
                      <p className="text-lg font-mono text-[#121212]">
                        {ring.label === 'Move' ? `${ring.value} kcal` :
                         ring.label === 'Exercise' ? `${ring.value} min` :
                         `${ring.value} hr`}
                      </p>
                      <p className="text-[11px] font-medium tracking-wider uppercase text-[#6B6B6B]">
                        {ring.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
        <div className="flex-1">
          <ScrollReveal delay={0.08}>
            <DashboardCard title="Health Score" subtitle="Overall wellness">
              <div className="flex flex-col items-center py-6">
                <AnimatedRing
                  percentage={82}
                  size={160}
                  color="#006D62"
                  centerContent={
                    <div className="text-center">
                      <span className="text-3xl font-mono text-[#121212] font-bold">82</span>
                      <span className="text-sm text-[#6B6B6B] block">/100</span>
                    </div>
                  }
                />
                <p className="text-sm font-medium text-[#006D62] mt-4">Excellent</p>
                <p className="text-xs text-[#6B6B6B] mt-1 flex items-center gap-1">
                  +5% this week
                </p>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
      </div>

      {/* Main Content Row */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-[2]">
          <ScrollReveal>
            <DashboardCard title="Heart Rate" subtitle="Resting bpm">
              <div className="h-[220px] sm:h-[300px] mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data.heartRate} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="coralGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FF6B5B" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#FF6B5B" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="4 4" stroke="#F0F0F0" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
                    <YAxis domain={[50, 90]} tick={{ fontSize: 12, fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ background: '#121212', color: '#fff', borderRadius: 8, border: 'none', padding: '8px 12px', fontSize: 12 }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#FF6B5B" strokeWidth={2} fill="url(#coralGrad)" animationDuration={1500} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p className="text-sm text-[#6B6B6B] mt-2 flex items-center gap-2">
                <NumberCounter end={Math.round(data.heartRate.reduce((a, b) => a + b.value, 0) / data.heartRate.length)} className="text-base font-mono text-[#121212]" /> bpm avg
              </p>
            </DashboardCard>
          </ScrollReveal>
        </div>
        <div className="flex-1">
          <ScrollReveal delay={0.08}>
            <DashboardCard title="Sleep Quality" subtitle="Last night">
              <div className="py-4 space-y-5">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-mono text-[#121212] font-bold">7h 24m</span>
                  </div>
                  <p className="text-xs font-medium tracking-wider uppercase text-[#6B6B6B] mt-1">
                    last night
                  </p>
                </div>
                <AnimatedBar percentage={85} height={8} color="#8DB0A4" label="Goal: 8h" showLabel={true} />
                {/* Sleep stages */}
                <div className="space-y-2 pt-2">
                  <p className="text-xs font-medium tracking-wider uppercase text-[#6B6B6B]">Sleep Stages</p>
                  <div className="w-full h-3 rounded-full overflow-hidden flex">
                    <div className="h-full" style={{ width: '25%', backgroundColor: '#006D62' }} />
                    <div className="h-full" style={{ width: '50%', backgroundColor: '#8DB0A4' }} />
                    <div className="h-full" style={{ width: '20%', backgroundColor: '#FF6B5B' }} />
                    <div className="h-full" style={{ width: '5%', backgroundColor: '#F0F0F0' }} />
                  </div>
                  <div className="grid grid-cols-2 gap-1 mt-2">
                    {[
                      { label: 'Deep', pct: '25%', color: '#006D62' },
                      { label: 'Light', pct: '50%', color: '#8DB0A4' },
                      { label: 'REM', pct: '20%', color: '#FF6B5B' },
                      { label: 'Awake', pct: '5%', color: '#F0F0F0' },
                    ].map(s => (
                      <div key={s.label} className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                        <span className="text-xs text-[#6B6B6B]">{s.label} {s.pct}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-2 flex items-baseline gap-1">
                  <NumberCounter end={85} className="text-2xl font-mono text-[#006D62] font-bold" />
                  <span className="text-sm text-[#6B6B6B]">/100 quality</span>
                </div>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        {/* Workout History */}
        <ScrollReveal delay={0}>
          <DashboardCard title="Recent Workouts">
            <div className="space-y-3 pt-2">
              {data.workoutHistory.map(w => (
                <div key={w.type + w.date} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#121212]">{w.type}</p>
                    <p className="text-xs text-[#6B6B6B]">{w.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#6B6B6B]">{w.duration}</p>
                    <p className="text-xs text-[#006D62] font-medium">{w.calories} kcal</p>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>
        </ScrollReveal>

        {/* Water Intake */}
        <ScrollReveal delay={0.08}>
          <DashboardCard title="Hydration" action={<Droplets size={16} className="text-[#006D62]" />}>
            <div className="pt-2">
              <div className="grid grid-cols-4 gap-3">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="flex justify-center">
                    <Droplets
                      size={28}
                      className={i < 5 ? 'text-[#006D62]' : 'text-[#F0F0F0]'}
                      fill={i < 5 ? '#006D62' : 'none'}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm font-mono text-[#121212]">5/8 glasses</span>
                <span className="text-xs text-[#6B6B6B]">1,250 ml</span>
              </div>
              <div className="mt-2">
                <AnimatedBar percentage={62.5} height={12} showLabel={false} />
              </div>
            </div>
          </DashboardCard>
        </ScrollReveal>

        {/* Nutrition */}
        <ScrollReveal delay={0.16}>
          <DashboardCard title="Nutrition Today">
            <div className="flex items-center justify-center py-2">
              <div className="relative">
                <PieChart width={140} height={140}>
                  <Pie
                    data={data.nutrition}
                    cx={70} cy={70}
                    innerRadius={45}
                    outerRadius={65}
                    dataKey="value"
                    animationDuration={1000}
                  >
                    {data.nutrition.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-mono text-[#121212] font-bold">1,840</span>
                  <span className="text-xs text-[#6B6B6B]">kcal</span>
                </div>
              </div>
              <div className="ml-4 space-y-2">
                {data.nutrition.map(s => (
                  <div key={s.name} className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                    <span className="text-xs text-[#6B6B6B]">{s.name} {s.value}%</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3">
              <AnimatedBar percentage={84} height={8} label="1,840 / 2,200 kcal" />
            </div>
          </DashboardCard>
        </ScrollReveal>
      </div>
    </div>
  );
}
