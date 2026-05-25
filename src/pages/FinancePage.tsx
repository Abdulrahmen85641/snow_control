import { TrendingUp, PiggyBank, ArrowUpRight } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, Cell,
} from 'recharts';
import DashboardCard from '@/components/DashboardCard';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedRing from '@/components/AnimatedRing';
import AnimatedBar from '@/components/AnimatedBar';
import NumberCounter from '@/components/NumberCounter';
import { useDashboardData } from '@/contexts/DashboardDataContext';
import { spendingCategoryColors } from '@/data/dashboardData';

const sparklineData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  value: 44000 + i * 100 + Math.sin(i * 0.5) * 2000 + Math.random() * 500,
}));

export default function FinancePage() {
  const { data } = useDashboardData();

  return (
    <div className="space-y-6">
      {/* Top Stats Row */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-[2]">
          <ScrollReveal>
            <DashboardCard title="Net Worth" action={<TrendingUp size={16} className="text-[#006D62]" />}>
              <div className="flex items-baseline gap-3 mt-2 flex-wrap">
                <span className="text-4xl font-mono text-[#121212] font-bold">
                  $<NumberCounter end={47320} className="text-4xl font-mono text-[#121212] font-bold" />
                </span>
                <span className="text-xs font-medium text-[#006D62] flex items-center gap-0.5">
                  <ArrowUpRight size={12} /> +8.4% this month
                </span>
              </div>
              {/* Sparkline */}
              <div className="h-[60px] mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sparklineData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#006D62" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#006D62" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="value" stroke="#006D62" strokeWidth={1.5} fill="url(#sparkGrad)" animationDuration={1500} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex gap-4 sm:gap-6 mt-3 flex-wrap">
                <div>
                  <span className="text-xs font-medium tracking-wider uppercase text-[#6B6B6B]">Assets</span>
                  <p className="text-sm font-mono text-[#121212] mt-0.5">$62,400</p>
                </div>
                <div>
                  <span className="text-xs font-medium tracking-wider uppercase text-[#6B6B6B]">Liabilities</span>
                  <p className="text-sm font-mono text-[#121212] mt-0.5">$15,080</p>
                </div>
                <div>
                  <span className="text-xs font-medium tracking-wider uppercase text-[#6B6B6B]">Growth</span>
                  <p className="text-sm font-mono text-[#006D62] mt-0.5">+$3,680</p>
                </div>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
        <div className="flex-1">
          <ScrollReveal delay={0.08}>
            <DashboardCard title="January Budget" subtitle="Spending overview">
              <div className="space-y-4 py-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-[#6B6B6B]">$2,840 / $3,500</span>
                    <span className="text-xs text-[#006D62] font-medium">$660 left</span>
                  </div>
                  <AnimatedBar percentage={81} height={12} showLabel={false} />
                </div>
                {/* Stacked segments */}
                <div className="w-full h-3 rounded-full overflow-hidden flex">
                  <div style={{ width: '35%', backgroundColor: '#006D62' }} />
                  <div style={{ width: '20%', backgroundColor: '#8DB0A4' }} />
                  <div style={{ width: '12%', backgroundColor: '#FF6B5B' }} />
                  <div style={{ width: '8%', backgroundColor: '#D4A000' }} />
                  <div style={{ width: '25%', backgroundColor: '#F0F0F0' }} />
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                  {[
                    { label: 'Housing', pct: '35%', color: '#006D62' },
                    { label: 'Food', pct: '20%', color: '#8DB0A4' },
                    { label: 'Transport', pct: '12%', color: '#FF6B5B' },
                    { label: 'Entertainment', pct: '8%', color: '#D4A000' },
                    { label: 'Savings', pct: '15%', color: '#F0F0F0' },
                    { label: 'Other', pct: '10%', color: '#6B6B6B' },
                  ].map(s => (
                    <div key={s.label} className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                      <span className="text-xs text-[#6B6B6B]">{s.label} {s.pct}</span>
                    </div>
                  ))}
                </div>
                <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-full bg-[#E6F2EF] text-[#006D62]">
                  On Track
                </span>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
      </div>

      {/* Main Content Row */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-[2]">
          <ScrollReveal>
            <DashboardCard title="Spending by Category">
              <div className="h-[250px] sm:h-[300px] mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.spending} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="4 4" stroke="#F0F0F0" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 12, fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
                    <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fill: '#6B6B6B' }} axisLine={false} tickLine={false} width={90} />
                    <Tooltip
                      contentStyle={{ background: '#121212', color: '#fff', borderRadius: 8, border: 'none', padding: '8px 12px', fontSize: 12 }}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} animationDuration={800} animationBegin={200}>
                      {data.spending.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={spendingCategoryColors[entry.name] || '#006D62'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
        <div className="flex-1">
          <ScrollReveal delay={0.08}>
            <DashboardCard title="Savings Goals" action={<PiggyBank size={16} className="text-[#006D62]" />}>
              <div className="space-y-5 py-4">
                {data.savingsGoals.map((goal, i) => (
                  <div key={goal.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm font-medium text-[#121212]">{goal.name}</span>
                      <span className="text-xs text-[#6B6B6B]">
                        ${goal.saved.toLocaleString()} / ${goal.target.toLocaleString()}
                      </span>
                    </div>
                    <AnimatedBar
                      percentage={(goal.saved / goal.target) * 100}
                      height={8}
                      color={goal.color}
                      gradient={false}
                      delay={i * 200}
                      showLabel={false}
                    />
                  </div>
                ))}
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        {/* Investment Portfolio */}
        <ScrollReveal delay={0}>
          <DashboardCard title="Investments">
            <div className="pt-2 space-y-4">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-mono text-[#121212] font-bold">$18,400</span>
                <span className="text-xs text-[#006D62] font-medium">+12.3%</span>
              </div>
              <div className="space-y-3">
                {data.investments.map(inv => (
                  <div key={inv.name} className="flex items-center justify-between p-2 bg-[#FAFAFA] rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: inv.color }} />
                      <span className="text-sm text-[#121212]">{inv.name}</span>
                    </div>
                    <span className="text-xs font-mono text-[#6B6B6B]">{inv.percent}%</span>
                  </div>
                ))}
              </div>
              {/* Mini sparklines */}
              <div className="grid grid-cols-3 gap-2 h-[30px]">
                {data.investments.map(inv => (
                  <div key={inv.name} className="h-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={Array.from({ length: 10 }, () => ({ v: Math.random() * 100 }))}>
                        <Area type="monotone" dataKey="v" stroke={inv.color} strokeWidth={1} fill={`${inv.color}20`} animationDuration={0} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                ))}
              </div>
            </div>
          </DashboardCard>
        </ScrollReveal>

        {/* Recent Transactions */}
        <ScrollReveal delay={0.08}>
          <DashboardCard title="Recent Transactions">
            <div className="space-y-3 pt-2">
              {data.transactions.map(t => (
                <div key={t.name + t.date} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#121212]">{t.name}</p>
                    <p className="text-xs text-[#6B6B6B]">{t.date}</p>
                  </div>
                  <span className={`text-sm font-mono font-medium ${t.type === 'income' ? 'text-[#006D62]' : 'text-[#121212]'}`}>
                    {t.type === 'income' ? '+' : '-'}{Math.abs(t.amount).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </DashboardCard>
        </ScrollReveal>

        {/* Financial Health Score */}
        <ScrollReveal delay={0.16}>
          <DashboardCard style={{ background: '#121212' }}>
            <h3 className="text-base font-medium text-white mb-4">Financial Health</h3>
            <div className="flex flex-col items-center py-2">
              <AnimatedRing
                percentage={78}
                size={120}
                color="#FFFFFF"
                trackColor="rgba(255,255,255,0.15)"
                centerContent={
                  <div className="text-center">
                    <span className="text-3xl font-mono text-white font-bold">78</span>
                  </div>
                }
              />
              <p className="text-sm text-[#8DB0A4] mt-3">Good</p>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {[
                { label: 'Savings Rate', value: '18%' },
                { label: 'Debt Ratio', value: '24%' },
                { label: 'Diversification', value: 'Good' },
                { label: 'Emergency Fund', value: '3mo' },
              ].map(m => (
                <div key={m.label} className="bg-white/10 rounded-lg px-3 py-2">
                  <p className="text-[10px] font-medium tracking-wider uppercase text-white/60">{m.label}</p>
                  <p className="text-xs font-medium text-white mt-0.5">{m.value}</p>
                </div>
              ))}
            </div>
          </DashboardCard>
        </ScrollReveal>
      </div>
    </div>
  );
}
