import { BookOpen, GraduationCap, Lightbulb, Target, Check } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import DashboardCard from '@/components/DashboardCard';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedRing from '@/components/AnimatedRing';
import AnimatedBar from '@/components/AnimatedBar';
import NumberCounter from '@/components/NumberCounter';
import { useDashboardData } from '@/contexts/DashboardDataContext';

const statusColors: Record<string, string> = {
  mastered: '#006D62',
  'in-progress': '#8DB0A4',
  locked: '#F0F0F0',
};

export default function LearningPage() {
  const { data } = useDashboardData();

  return (
    <div className="space-y-6">
      {/* Top Stats Row */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-[2]">
          <ScrollReveal>
            <DashboardCard title="Study Time" action={<BookOpen size={16} className="text-[#006D62]" />}>
              <div className="h-[150px] sm:h-[180px] mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data.learningHours} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="learnGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#006D62" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#006D62" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="4 4" stroke="#F0F0F0" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 6]} tick={{ fontSize: 12, fill: '#6B6B6B' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ background: '#121212', color: '#fff', borderRadius: 8, border: 'none', padding: '8px 12px', fontSize: 12 }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#006D62" strokeWidth={2} fill="url(#learnGrad)" animationDuration={1500} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-baseline gap-2 mt-3 flex-wrap">
                <span className="text-2xl font-mono text-[#121212] font-bold">
                  <NumberCounter end={data.learningHours.reduce((a, b) => a + b.value, 0)} decimals={1} className="text-2xl font-mono text-[#121212] font-bold" />
                </span>
                <span className="text-xs text-[#6B6B6B]">hours this week</span>
                <span className="text-xs text-[#006D62] ml-auto">+4h vs last week</span>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
        <div className="flex-1">
          <ScrollReveal delay={0.08}>
            <DashboardCard title="Knowledge Score">
              <div className="flex flex-col items-center py-4">
                <AnimatedRing
                  percentage={68}
                  size={140}
                  color="#006D62"
                  centerContent={
                    <div className="text-center">
                      <span className="text-3xl font-mono text-[#121212] font-bold">68</span>
                      <span className="text-sm text-[#6B6B6B] block">/100</span>
                    </div>
                  }
                />
                <p className="text-sm text-[#8DB0A4] mt-4">Growing</p>
              </div>
              <div className="flex justify-center gap-4 mt-3 flex-wrap">
                {[
                  { label: 'Courses', value: 12, color: '#006D62' },
                  { label: 'Books', value: 8, color: '#8DB0A4' },
                  { label: 'Skills', value: 6, color: '#FF6B5B' },
                ].map(m => (
                  <div key={m.label} className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: m.color }} />
                    <span className="text-xs text-[#6B6B6B]">{m.label}: {m.value}</span>
                  </div>
                ))}
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
      </div>

      {/* Main Content Row */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Course Progress */}
        <div className="flex-[2]">
          <ScrollReveal>
            <DashboardCard title="Active Courses" action={<GraduationCap size={16} className="text-[#006D62]" />}>
              <div className="space-y-4 pt-2">
                {data.courses.map((course, i) => {
                  const pct = Math.round((course.lessonsCompleted / course.lessonsTotal) * 100);
                  return (
                    <div key={course.name} className="p-3 bg-[#FAFAFA] rounded-xl">
                      <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <BookOpen size={16} style={{ color: course.color }} />
                          <div>
                            <p className="text-sm font-medium text-[#121212]">{course.name}</p>
                            <p className="text-[10px] text-[#6B6B6B]">{course.platform}</p>
                          </div>
                        </div>
                        <span
                          className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                            course.status === 'completed'
                              ? 'bg-[#E6F2EF] text-[#006D62]'
                              : course.status === 'not-started'
                                ? 'bg-[#F0F0F0] text-[#6B6B6B]'
                                : 'bg-[#FFF8E6] text-[#D4A000]'
                          }`}
                        >
                          {course.status === 'completed' ? 'Completed' : course.status === 'not-started' ? 'Not Started' : 'In Progress'}
                        </span>
                      </div>
                      <AnimatedBar
                        percentage={pct}
                        height={6}
                        color={course.color}
                        gradient={false}
                        delay={i * 150}
                        showLabel={false}
                      />
                      <div className="flex justify-between mt-1">
                        <span className="text-[10px] text-[#6B6B6B]">
                          {course.lessonsCompleted}/{course.lessonsTotal} lessons
                        </span>
                        <span className="text-[10px] text-[#006D62] font-medium">{pct}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>

        {/* Skill Tree */}
        <div className="flex-1">
          <ScrollReveal delay={0.08}>
            <DashboardCard title="Skill Progression">
              <div className="pt-4 space-y-6">
                {['programming', 'design', 'business'].map(branch => {
                  const nodes = data.skills.filter(n => n.branch === branch);
                  return (
                    <div key={branch}>
                      <p className="text-[10px] font-medium tracking-wider uppercase text-[#6B6B6B] mb-2 capitalize">
                        {branch}
                      </p>
                      <div className="flex items-center gap-2 flex-wrap">
                        {nodes.map((node, ni) => (
                          <div key={node.name} className="flex items-center">
                            {ni > 0 && <div className="w-4 h-0.5 bg-[#D0D0D0] mr-1" />}
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                node.status === 'locked' ? 'border-2 border-dashed border-[#D0D0D0]' : ''
                              }`}
                              style={{ backgroundColor: statusColors[node.status] }}
                              title={node.name}
                            >
                              {node.status !== 'locked' && (
                                <Check size={10} className="text-white" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        {nodes.map(node => (
                          <span key={node.name} className="text-[10px] text-[#6B6B6B] w-6 text-center truncate">
                            {node.name.split(' ')[0]}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        {/* Reading List */}
        <ScrollReveal delay={0}>
          <DashboardCard title="Reading List">
            <div className="space-y-3 pt-2">
              {data.readingList.map(book => (
                <div key={book.title} className="flex items-start gap-3">
                  <div className="w-8 h-12 rounded bg-gradient-to-b from-[#006D62] to-[#8DB0A4] flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#121212] truncate">{book.title}</p>
                    <p className="text-xs text-[#6B6B6B]">{book.author}</p>
                    {book.completed ? (
                      <span className="text-xs text-[#006D62] font-medium flex items-center gap-1 mt-0.5">
                        <Check size={10} /> Completed
                      </span>
                    ) : (
                      <>
                        <div className="mt-1.5">
                          <div className="w-full h-1.5 bg-[#F0F0F0] rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${(book.pagesRead / book.pagesTotal) * 100}%`,
                                backgroundColor: book.color,
                              }}
                            />
                          </div>
                          <span className="text-[10px] text-[#6B6B6B]">{book.pagesRead}/{book.pagesTotal} pgs</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>
        </ScrollReveal>

        {/* Weekly Learning Goal */}
        <ScrollReveal delay={0.08}>
          <DashboardCard title="This Week's Goal" action={<Target size={16} className="text-[#006D62]" />}>
            <div className="pt-2 space-y-4">
              <span className="text-2xl font-mono text-[#121212] font-bold">5h study time</span>
              <AnimatedBar percentage={100} height={12} showLabel={false} />
              <p className="text-sm text-[#006D62] font-medium">Goal exceeded by 3.5h!</p>
              <div className="space-y-2 pt-2">
                {[
                  { text: 'Complete Python Week 5', done: true },
                  { text: 'Read 2 chapters of Atomic Habits', done: true },
                  { text: '30 min Spanish practice daily', done: true },
                  { text: 'Finish UX Design module 4', done: false },
                ].map(task => (
                  <div key={task.text} className="flex items-center gap-2">
                    <div
                      className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                        task.done ? 'bg-[#006D62] border-[#006D62]' : 'border-[#D0D0D0]'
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

        {/* Knowledge Cards */}
        <ScrollReveal delay={0.16}>
          <DashboardCard title="Recently Learned" action={<Lightbulb size={16} className="text-[#D4A000]" />}>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {data.knowledgeCards.map(card => (
                <div
                  key={card.title}
                  className="p-3 rounded-xl border-t-[3px] bg-[#FAFAFA]"
                  style={{ borderColor: card.color }}
                >
                  <p className="text-[11px] font-medium text-[#121212] mb-0.5">{card.title}</p>
                  <p className="text-[10px] text-[#6B6B6B]">{card.summary}</p>
                </div>
              ))}
            </div>
          </DashboardCard>
        </ScrollReveal>
      </div>
    </div>
  );
}
