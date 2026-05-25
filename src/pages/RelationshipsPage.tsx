import { HeartHandshake, Users, MessageCircle, Calendar, Star } from 'lucide-react';
import DashboardCard from '@/components/DashboardCard';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedRing from '@/components/AnimatedRing';
import NumberCounter from '@/components/NumberCounter';
import { useDashboardData } from '@/contexts/DashboardDataContext';

export default function RelationshipsPage() {
  const { data } = useDashboardData();

  return (
    <div className="space-y-6">
      {/* Top Stats Row */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-[2]">
          <ScrollReveal>
            <DashboardCard title="Relationship Health" action={<HeartHandshake size={16} className="text-[#FF6B5B]" />}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6">
                {data.relationshipGauges.map((g, i) => (
                  <div key={g.label} className="flex flex-col items-center">
                    <AnimatedRing
                      percentage={g.value}
                      size={60}
                      strokeWidth={5}
                      color={g.color}
                      centerContent={
                        <span className="text-xs font-mono text-[#121212] font-bold">{g.value}</span>
                      }
                      delay={i * 200}
                    />
                    <span className="text-[10px] font-medium tracking-wider uppercase text-[#6B6B6B] mt-2">
                      {g.label}
                    </span>
                  </div>
                ))}
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
        <div className="flex-1">
          <ScrollReveal delay={0.08}>
            <DashboardCard title="This Week" action={<Users size={16} className="text-[#006D62]" />}>
              <div className="space-y-5 py-4">
                <div>
                  <span className="text-3xl font-mono text-[#121212] font-bold">
                    <NumberCounter end={12} className="text-3xl font-mono text-[#121212] font-bold" />
                  </span>
                  <p className="text-xs text-[#6B6B6B]">Meaningful Conversations</p>
                  <p className="text-xs text-[#006D62] mt-0.5">+3 vs last week</p>
                </div>
                <div>
                  <span className="text-3xl font-mono text-[#121212] font-bold">
                    <NumberCounter end={8.5} decimals={1} className="text-3xl font-mono text-[#121212] font-bold" />
                  </span>
                  <p className="text-xs text-[#6B6B6B]">Quality Time (hours)</p>
                </div>
                <div>
                  <span className="text-3xl font-mono text-[#121212] font-bold">
                    <NumberCounter end={2} className="text-3xl font-mono text-[#121212] font-bold" />
                  </span>
                  <p className="text-xs text-[#6B6B6B]">New Connections</p>
                </div>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
      </div>

      {/* Main Content Row */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Interaction Timeline */}
        <div className="flex-[2]">
          <ScrollReveal>
            <DashboardCard title="Recent Interactions" action={<MessageCircle size={16} className="text-[#006D62]" />}>
              <div className="pt-2">
                <div className="relative pl-6">
                  <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-[#F0F0F0]" />
                  {data.interactions.map((interaction, i) => (
                    <div key={i} className="relative mb-5 last:mb-0">
                      <div
                        className="absolute -left-4 top-1 w-2.5 h-2.5 rounded-full border-2 border-white"
                        style={{ backgroundColor: interaction.color }}
                      />
                      <div className="flex flex-col sm:flex-row items-start sm:justify-between gap-1">
                        <div>
                          <p className="text-sm font-medium text-[#121212]">{interaction.person}</p>
                          <p className="text-xs text-[#6B6B6B] mt-0.5">{interaction.type} — {interaction.duration}</p>
                        </div>
                        <span className="text-[10px] font-medium tracking-wider uppercase text-[#6B6B6B]">
                          {interaction.date}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>

        {/* Upcoming Events */}
        <div className="flex-1">
          <ScrollReveal delay={0.08}>
            <DashboardCard title="Upcoming" action={<Calendar size={16} className="text-[#006D62]" />}>
              <div className="space-y-3 pt-2">
                {data.upcomingEvents.map((event, i) => (
                  <div key={i} className="p-3 bg-[#FAFAFA] rounded-xl">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#F0F0F0] text-[#6B6B6B]">
                        {event.date}
                      </span>
                      <span
                        className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: `${event.tagColor}15`, color: event.tagColor }}
                      >
                        {event.type}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#121212]">{event.name}</p>
                    <p className="text-xs text-[#6B6B6B] mt-0.5">{event.person}</p>
                  </div>
                ))}
              </div>
            </DashboardCard>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        {/* Top Contacts */}
        <ScrollReveal delay={0}>
          <DashboardCard title="Top Contacts">
            <div className="space-y-3 pt-2">
              {data.topContacts.map((contact) => {
                const maxCount = data.topContacts[0].count;
                const barWidth = (contact.count / maxCount) * 100;
                return (
                  <div key={contact.initials} className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#006D62] to-[#8DB0A4] flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-[10px] font-bold">{contact.initials}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#121212] truncate">{contact.name}</p>
                      <p className="text-[10px] text-[#6B6B6B]">{contact.relation}</p>
                    </div>
                    <div className="w-16 h-1 bg-[#F0F0F0] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#006D62] rounded-full"
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </DashboardCard>
        </ScrollReveal>

        {/* Relationship Goals */}
        <ScrollReveal delay={0.08}>
          <DashboardCard title="Connection Goals" action={<Star size={16} className="text-[#D4A000]" />}>
            <div className="space-y-4 pt-2">
              {[
                { name: 'Call family weekly', current: 3, target: 4, color: '#006D62' },
                { name: 'Date night biweekly', current: 1, target: 2, color: '#FF6B5B' },
                { name: 'Meet 1 new person/month', current: 2, target: 1, color: '#8DB0A4' },
              ].map((goal) => (
                <div key={goal.name}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-[#121212]">{goal.name}</span>
                    <span className="text-xs text-[#6B6B6B]">{goal.current}/{goal.target}</span>
                  </div>
                  <div className="w-full h-2 bg-[#F0F0F0] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${Math.min((goal.current / goal.target) * 100, 100)}%`,
                        backgroundColor: goal.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>
        </ScrollReveal>

        {/* Gratitude Log */}
        <ScrollReveal delay={0.16}>
          <DashboardCard title="Gratitude This Week" action={<Star size={16} className="text-[#D4A000]" />}>
            <div className="space-y-3 pt-2">
              {[
                { text: "Grateful for Sarah's support during the stressful project week.", date: 'Jan 14' },
                { text: "Appreciated Mom's call checking in on me.", date: 'Jan 12' },
                { text: "Thankful for the team's celebration lunch.", date: 'Jan 10' },
              ].map((note, i) => (
                <div key={i} className="pb-3 border-b border-[#F0F0F0] last:border-0">
                  <span className="text-[#8DB0A4] text-lg leading-none">&ldquo;</span>
                  <p className="text-sm text-[#121212] -mt-1 ml-2">{note.text}</p>
                  <p className="text-[10px] text-[#6B6B6B] mt-1 ml-2">{note.date}</p>
                </div>
              ))}
            </div>
          </DashboardCard>
        </ScrollReveal>
      </div>
    </div>
  );
}
