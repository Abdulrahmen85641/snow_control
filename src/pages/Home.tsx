import { useNavigate } from 'react-router';
import { Heart, DollarSign, Target, Clock, Users, BookOpen, Home as HomeIcon, Flame, TrendingUp, Inbox } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import HeroSection from '@/components/HeroSection';
import DashboardCard from '@/components/DashboardCard';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedRing from '@/components/AnimatedRing';
import { useDashboardData } from '@/contexts/DashboardDataContext';
import { useAuth } from '@/contexts/AuthContext';

const CATEGORIES = [
  { id: 'health', label: 'Health', icon: Heart, color: '#FF6B5B' },
  { id: 'finance', label: 'Finance', icon: DollarSign, color: '#006D62' },
  { id: 'growth', label: 'Growth', icon: Target, color: '#8DB0A4' },
  { id: 'time', label: 'Time', icon: Clock, color: '#D4A000' },
  { id: 'relationships', label: 'Relations', icon: Users, color: '#FF6B5B' },
  { id: 'learning', label: 'Learning', icon: BookOpen, color: '#006D62' },
  { id: 'environment', label: 'Home', icon: HomeIcon, color: '#8DB0A4' },
];

// Derive some summary stats from real user data
function useStats() {
  const { data } = useDashboardData();
  const tasksTotal = data.tasks.length;
  const tasksDone = data.tasks.filter(t => t.done).length;
  const habitsTotal = data.habits.length * 7;
  const habitsCompleted = data.habits.reduce((a, h) => a + h.days.filter(d => d.completed).length, 0);
  const totalIncome = data.transactions.filter(t => t.type === 'income').reduce((a, t) => a + t.amount, 0);
  const totalSpend = data.transactions.filter(t => t.type === 'expense').reduce((a, t) => a + Math.abs(t.amount), 0);
  const goalsTotal = data.goals.length;
  const goalsProgress = goalsTotal > 0
    ? Math.round(data.goals.reduce((a, g) => a + (g.current / g.target) * 100, 0) / goalsTotal)
    : 0;
  const coursesTotal = data.courses.length;
  const coursesCompleted = data.courses.filter(c => c.status === 'completed').length;
  const booksTotal = data.readingList.length;
  const booksRead = data.readingList.filter(b => b.completed).length;

  // Build weekly progress from tasks/habits completion rate
  const weeklyProgress = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((name, i) => ({
    name,
    value: habitsTotal > 0
      ? Math.round((data.habits.reduce((a, h) => a + (h.days[i]?.completed ? 1 : 0), 0) / data.habits.length || 0) * 100)
      : 0,
  }));

  const overallProgress = tasksTotal + habitsTotal > 0
    ? Math.round((tasksDone + habitsCompleted) / (tasksTotal + habitsTotal) * 100)
    : 0;

  return {
    tasksDone, tasksTotal, habitsCompleted, habitsTotal,
    totalIncome, totalSpend, goalsProgress, goalsTotal,
    coursesCompleted, coursesTotal, booksRead, booksTotal,
    weeklyProgress, overallProgress,
  };
}

export default function Home() {
  const navigate = useNavigate();
  const { data } = useDashboardData();
  const { user } = useAuth();
  const stats = useStats();
  const firstName = user?.displayName?.split(' ')[0] || 'there';
  const hasAnyData = data.tasks.length > 0 || data.habits.length > 0 || data.goals.length > 0;

  return (
    <div>
      <HeroSection
        title={`Hey ${firstName} 👋`}
        subtitle="Your personal life dashboard — add your data in each section."
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">

        {/* Welcome / onboarding banner for empty state */}
        {!hasAnyData && (
          <ScrollReveal>
            <div className="mb-8 p-6 rounded-2xl border-2 border-dashed border-[#D0E8E5] bg-[#F8FAF9] flex flex-col sm:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#006D62] to-[#8DB0A4] flex items-center justify-center flex-shrink-0">
                <Inbox size={20} className="text-white" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-[#121212]">Welcome! Your dashboard is empty.</h2>
                <p className="text-sm text-[#6B6B6B] mt-0.5">
                  Head into any category below and tap <strong>+ Add</strong> to start tracking your own tasks, habits, workouts, transactions, goals, and more.
                </p>
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Weekly Summary (from real habit data) */}
        {data.habits.length > 0 && (
          <section className="mb-8">
            <ScrollReveal>
              <DashboardCard title="Habit Completion This Week" subtitle="Based on your habits">
                <div className="h-[180px] sm:h-[220px] mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={stats.weeklyProgress} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="homeGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#006D62" stopOpacity={0.2} />
                          <stop offset="100%" stopColor="#006D62" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="4 4" stroke="#F0F0F0" vertical={false} />
                      <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{ background: '#121212', color: '#fff', borderRadius: 8, border: 'none', padding: '8px 12px', fontSize: 12 }}
                        formatter={(v: number) => [`${v}%`, 'Completion']}
                      />
                      <Area type="monotone" dataKey="value" stroke="#006D62" strokeWidth={2} fill="url(#homeGrad)" animationDuration={1200} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </DashboardCard>
            </ScrollReveal>
          </section>
        )}

        {/* Quick Stats Row */}
        {hasAnyData && (
          <section className="mb-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Tasks Done', value: `${stats.tasksDone}/${stats.tasksTotal}`, color: '#006D62', show: data.tasks.length > 0 },
              { label: 'Habits This Week', value: `${stats.habitsCompleted}/${stats.habitsTotal}`, color: '#8DB0A4', show: data.habits.length > 0 },
              { label: 'Goal Progress', value: `${stats.goalsProgress}%`, color: '#D4A000', show: data.goals.length > 0 },
              { label: 'Net Balance', value: `$${(stats.totalIncome - stats.totalSpend).toFixed(0)}`, color: stats.totalIncome >= stats.totalSpend ? '#006D62' : '#FF6B5B', show: data.transactions.length > 0 },
            ].filter(s => s.show).map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 0.06}>
                <DashboardCard>
                  <p className="text-xs font-medium tracking-wider uppercase text-[#6B6B6B]">{s.label}</p>
                  <p className="text-2xl font-mono font-bold mt-1" style={{ color: s.color }}>{s.value}</p>
                </DashboardCard>
              </ScrollReveal>
            ))}
          </section>
        )}

        {/* Category Cards */}
        <section>
          <h2 className="text-xl font-semibold text-[#121212] mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Life Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <ScrollReveal key={cat.id} delay={i * 0.06}>
                  <DashboardCard onClick={() => navigate(`/${cat.id}`)}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${cat.color}15` }}>
                        <Icon size={18} style={{ color: cat.color }} />
                      </div>
                      <span className="text-sm font-semibold text-[#121212]">{cat.label}</span>
                    </div>
                    <p className="text-xs text-[#A0A0A0]">Tap to add & view your data →</p>
                  </DashboardCard>
                </ScrollReveal>
              );
            })}

            {/* Overall Progress */}
            {hasAnyData && (
              <ScrollReveal delay={CATEGORIES.length * 0.06}>
                <DashboardCard style={{ background: 'linear-gradient(135deg, #006D62 0%, #8DB0A4 100%)' }}>
                  <p className="text-sm font-medium text-white mb-3">Overall Progress</p>
                  <div className="flex justify-center">
                    <AnimatedRing
                      percentage={stats.overallProgress}
                      size={100}
                      color="#FFFFFF"
                      trackColor="rgba(255,255,255,0.2)"
                      centerContent={
                        <span className="text-xl font-mono text-white font-bold">{stats.overallProgress}%</span>
                      }
                    />
                  </div>
                  {data.streak > 0 && (
                    <div className="flex items-center justify-center gap-1.5 mt-3">
                      <Flame size={14} className="text-[#FFD580]" />
                      <span className="text-xs text-white font-medium">{data.streak} day streak</span>
                    </div>
                  )}
                </DashboardCard>
              </ScrollReveal>
            )}
          </div>
        </section>

        {/* Recent activity across sections */}
        {(data.tasks.length > 0 || data.transactions.length > 0) && (
          <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.tasks.length > 0 && (
              <ScrollReveal>
                <DashboardCard
                  title="Recent Tasks"
                  action={<button onClick={() => navigate('/time')} className="text-xs text-[#006D62] hover:underline">View all</button>}
                >
                  <div className="space-y-2 pt-2">
                    {data.tasks.slice(0, 4).map(t => (
                      <div key={t.id} className="flex items-center gap-2">
                        <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center flex-shrink-0 ${t.done ? 'bg-[#006D62] border-[#006D62]' : 'border-[#D0D0D0]'}`}>
                          {t.done && <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1 4L3 6L7 2" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>}
                        </div>
                        <span className={`text-sm ${t.done ? 'text-[#A0A0A0] line-through' : 'text-[#121212]'}`}>{t.title}</span>
                        <span className="text-[10px] ml-auto" style={{ color: t.priority === 'high' ? '#FF6B5B' : t.priority === 'medium' ? '#D4A000' : '#8DB0A4' }}>
                          {t.priority}
                        </span>
                      </div>
                    ))}
                  </div>
                </DashboardCard>
              </ScrollReveal>
            )}
            {data.transactions.length > 0 && (
              <ScrollReveal delay={0.08}>
                <DashboardCard
                  title="Recent Transactions"
                  action={<button onClick={() => navigate('/finance')} className="text-xs text-[#006D62] hover:underline">View all</button>}
                >
                  <div className="space-y-2 pt-2">
                    {data.transactions.slice(0, 4).map(t => (
                      <div key={t.id} className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-[#121212]">{t.name}</p>
                          <p className="text-[10px] text-[#A0A0A0]">{t.category} · {t.date}</p>
                        </div>
                        <span className={`text-sm font-mono font-medium ${t.type === 'income' ? 'text-[#006D62]' : 'text-[#FF6B5B]'}`}>
                          {t.type === 'income' ? '+' : '-'}${Math.abs(t.amount).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </DashboardCard>
              </ScrollReveal>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
