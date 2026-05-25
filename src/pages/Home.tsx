import { useNavigate } from 'react-router';
import {
  Heart, DollarSign, Target, Clock, Users, BookOpen, Home as HomeIcon,
  TrendingUp, TrendingDown, Flame,
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import HeroSection from '@/components/HeroSection';
import DashboardCard from '@/components/DashboardCard';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedRing from '@/components/AnimatedRing';
import AnimatedBar from '@/components/AnimatedBar';
import NumberCounter from '@/components/NumberCounter';
import { useDashboardData } from '@/contexts/DashboardDataContext';
import { useAuth } from '@/contexts/AuthContext';

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  health: Heart,
  finance: DollarSign,
  growth: Target,
  time: Clock,
  relationships: Users,
  learning: BookOpen,
  environment: HomeIcon,
};

const PRIORITY_ICONS: Record<string, React.ElementType> = {
  health: Heart,
  finance: DollarSign,
  learning: BookOpen,
};

export default function Home() {
  const navigate = useNavigate();
  const { data } = useDashboardData();
  const { user } = useAuth();

  const firstName = user?.displayName?.split(' ')[0] || 'there';

  return (
    <div>
      {/* Hero */}
      <HeroSection
        title={`Hey ${firstName} 👋`}
        subtitle="Track progress across every dimension of your life."
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Today's Priorities */}
        <section>
          <h2 className="text-2xl font-normal text-[#121212] mb-6">
            Today&apos;s Priorities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {data.todayPriorities.map((p, i) => {
              const Icon = PRIORITY_ICONS[p.category] || Target;
              return (
                <ScrollReveal key={p.title} delay={i * 0.08}>
                  <DashboardCard>
                    <div className="flex items-start gap-4">
                      <div
                        className="w-1 self-stretch rounded-full"
                        style={{ backgroundColor: p.accentColor }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <Icon size={16} style={{ color: p.accentColor }} />
                          <span className="text-[11px] font-medium tracking-wider uppercase text-[#6B6B6B]">
                            {p.category}
                          </span>
                        </div>
                        <h4 className="text-base font-medium text-[#121212]">{p.title}</h4>
                        <p className="text-sm text-[#6B6B6B] mt-0.5">{p.time}</p>
                        <div className="flex items-center justify-between mt-3">
                          <span
                            className="text-[11px] font-medium px-2.5 py-1 rounded-full"
                            style={{ backgroundColor: p.statusBg, color: p.statusColor }}
                          >
                            {p.status}
                          </span>
                        </div>
                        <div className="mt-3">
                          <AnimatedBar percentage={p.progress} height={8} color={p.accentColor} showLabel={false} />
                        </div>
                      </div>
                    </div>
                  </DashboardCard>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* Weekly Progress Chart */}
        <section className="mt-8">
          <ScrollReveal>
            <DashboardCard title="Weekly Progress" subtitle="Combined life score">
              <div className="h-[220px] sm:h-[280px] mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data.weeklyProgress} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="tealGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#006D62" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#006D62" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="4 4" stroke="#F0F0F0" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        background: '#121212', color: '#fff', borderRadius: 8,
                        border: 'none', padding: '8px 12px', fontSize: 12,
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#006D62"
                      strokeWidth={2}
                      fill="url(#tealGrad)"
                      animationDuration={1500}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-end items-baseline gap-2 mt-2">
                <NumberCounter end={Math.round(data.weeklyProgress.reduce((a, b) => a + b.value, 0) / data.weeklyProgress.length)} className="text-2xl font-mono text-[#121212]" />
                <span className="text-xs font-medium tracking-wider uppercase text-[#6B6B6B]">
                  avg this week
                </span>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </section>

        {/* Life Category Cards */}
        <section className="mt-8">
          <h2 className="text-2xl font-normal text-[#121212] mb-6">Life Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {data.overviewCards.map((cat, i) => {
              const Icon = CATEGORY_ICONS[cat.id] || Target;
              const isPositive = cat.trend >= 0;
              return (
                <ScrollReveal key={cat.id} delay={i * 0.08}>
                  <DashboardCard onClick={() => navigate(`/${cat.id}`)}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Icon size={20} style={{ color: cat.accentColor }} />
                        <span className="text-base font-medium text-[#121212] capitalize">
                          {cat.id === 'relationships' ? 'Relations' : cat.id}
                        </span>
                      </div>
                      <span className="text-sm font-mono" style={{ color: cat.accentColor }}>
                        {cat.progress}%
                      </span>
                    </div>
                    <div className="mb-3">
                      <span className="text-2xl font-mono text-[#121212]">{cat.metric}</span>
                      <p className="text-xs font-medium tracking-wider uppercase text-[#6B6B6B] mt-0.5">
                        {cat.label}
                      </p>
                    </div>
                    <AnimatedBar percentage={cat.progress} color={cat.accentColor} delay={i * 100} showLabel={false} />
                    <div className="flex items-center gap-1 mt-3">
                      {isPositive ? (
                        <TrendingUp size={14} className="text-[#006D62]" />
                      ) : (
                        <TrendingDown size={14} className="text-[#FF6B5B]" />
                      )}
                      <span className={`text-xs font-medium ${isPositive ? 'text-[#006D62]' : 'text-[#FF6B5B]'}`}>
                        {isPositive ? '+' : ''}{cat.trend}%
                      </span>
                    </div>
                  </DashboardCard>
                </ScrollReveal>
              );
            })}

            {/* Overall Progress Card */}
            <ScrollReveal delay={7 * 0.08}>
              <DashboardCard
                style={{ background: 'linear-gradient(90deg, #006D62 0%, #8DB0A4 100%)' }}
              >
                <h3 className="text-base font-medium text-white mb-4">Overall Progress</h3>
                <div className="flex items-center justify-center py-4">
                  <AnimatedRing
                    percentage={data.overallProgress}
                    size={120}
                    color="#FFFFFF"
                    trackColor="rgba(255,255,255,0.2)"
                    centerContent={
                      <div className="text-center">
                        <span className="text-2xl font-mono text-white font-bold">{data.overallProgress}%</span>
                      </div>
                    }
                  />
                </div>
                <p className="text-sm text-white text-center opacity-90">
                  You&apos;re doing great!
                </p>
              </DashboardCard>
            </ScrollReveal>

            {/* Daily Streak Card */}
            <ScrollReveal delay={8 * 0.08}>
              <DashboardCard style={{ background: '#121212' }}>
                <h3 className="text-base font-medium text-white mb-4">Current Streak</h3>
                <div className="flex items-center gap-3 justify-center py-2">
                  <Flame size={24} className="text-[#FF6B5B]" />
                  <span className="text-4xl font-mono text-[#006D62] font-bold">{data.streak}</span>
                </div>
                <p className="text-sm text-white opacity-70 text-center mt-2">
                  days consistent
                </p>
                <p className="text-xs font-medium tracking-wider uppercase text-[#8DB0A4] text-center mt-3">
                  Keep it up!
                </p>
              </DashboardCard>
            </ScrollReveal>
          </div>
        </section>
      </div>
    </div>
  );
}
