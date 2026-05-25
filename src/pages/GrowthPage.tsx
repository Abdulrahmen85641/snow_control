import { useState } from 'react';
import { Check, Trash2, Target, BookOpen, Star } from 'lucide-react';
import DashboardCard from '@/components/DashboardCard';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedBar from '@/components/AnimatedBar';
import Modal from '@/components/Modal';
import AddButton from '@/components/AddButton';
import EmptyState from '@/components/EmptyState';
import { useDashboardData, type JournalEntry } from '@/contexts/DashboardDataContext';

const HABIT_COLORS = ['#006D62', '#FF6B5B', '#8DB0A4', '#D4A000', '#7C3AED', '#0891B2', '#059669'];
const GOAL_COLORS = ['#006D62', '#FF6B5B', '#8DB0A4', '#D4A000', '#7C3AED'];

export default function GrowthPage() {
  const {
    data,
    addHabit, toggleHabitDay, deleteHabit,
    addGoal, updateGoalProgress, deleteGoal,
    addJournalEntry, deleteJournalEntry,
  } = useDashboardData();

  const [showHabit, setShowHabit] = useState(false);
  const [showGoal, setShowGoal] = useState(false);
  const [showJournal, setShowJournal] = useState(false);
  const [editingGoal, setEditingGoal] = useState<string | null>(null);
  const [goalProgress, setGoalProgress] = useState('');

  const [habitForm, setHabitForm] = useState({ name: '', color: HABIT_COLORS[0] });
  const [goalForm, setGoalForm] = useState({ name: '', target: '', unit: 'times', color: GOAL_COLORS[0] });
  const [journalForm, setJournalForm] = useState({ text: '', mood: 'okay' as JournalEntry['mood'] });

  const DAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  const moodConfig = {
    great: { label: '😊 Great', bg: '#E6F2EF', color: '#006D62' },
    okay: { label: '😐 Okay', bg: '#FFF8E6', color: '#D4A000' },
    low: { label: '😔 Low', bg: '#FFF0EE', color: '#FF6B5B' },
  };

  return (
    <div className="space-y-6">
      {/* Habits Section */}
      <ScrollReveal>
        <DashboardCard
          title="7-Day Habit Tracker"
          action={<AddButton small label="Add Habit" onClick={() => setShowHabit(true)} />}
        >
          {data.habits.length === 0 ? (
            <EmptyState icon={<Target size={28} />} message="No habits yet" hint="Add a habit to track your daily consistency" />
          ) : (
            <div className="pt-4 overflow-x-auto">
              <div className="min-w-[380px]">
                {/* Header */}
                <div className="grid grid-cols-[1fr_repeat(7,32px)_28px] gap-x-1 mb-2 items-center">
                  <div />
                  {DAY_LABELS.map((d, i) => (
                    <div key={i} className="text-center text-[10px] font-medium text-[#6B6B6B] uppercase">{d}</div>
                  ))}
                  <div />
                </div>
                {/* Rows */}
                {data.habits.map(habit => {
                  const completed = habit.days.filter(d => d.completed).length;
                  return (
                    <div key={habit.id} className="grid grid-cols-[1fr_repeat(7,32px)_28px] gap-x-1 mb-2 items-center group">
                      <div className="flex items-center gap-2 pr-2">
                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: habit.color }} />
                        <span className="text-xs font-medium text-[#121212] truncate">{habit.name}</span>
                        <span className="text-[10px] text-[#A0A0A0] ml-auto flex-shrink-0">{completed}/7</span>
                      </div>
                      {habit.days.map((day, di) => (
                        <button
                          key={di}
                          onClick={() => toggleHabitDay(habit.id, di)}
                          className="w-7 h-7 rounded-md flex items-center justify-center transition-all hover:scale-110 mx-auto"
                          style={{ backgroundColor: day.completed ? habit.color : '#F0F0F0' }}
                        >
                          {day.completed && <Check size={11} className="text-white" />}
                        </button>
                      ))}
                      <button
                        onClick={() => deleteHabit(habit.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-[#D0D0D0] hover:text-[#FF6B5B] flex items-center justify-center"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </DashboardCard>
      </ScrollReveal>

      {/* Goals Section */}
      <ScrollReveal delay={0.06}>
        <DashboardCard
          title="Goals"
          action={<AddButton small label="Add Goal" onClick={() => setShowGoal(true)} />}
        >
          {data.goals.length === 0 ? (
            <EmptyState icon={<Target size={28} />} message="No goals yet" hint="Add a goal to track your progress" />
          ) : (
            <div className="space-y-4 pt-2">
              {data.goals.map(goal => {
                const pct = goal.target > 0 ? Math.round((goal.current / goal.target) * 100) : 0;
                return (
                  <div key={goal.id} className="group">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: goal.color }} />
                        <span className="text-sm font-medium text-[#121212]">{goal.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#6B6B6B]">{goal.current}/{goal.target} {goal.unit}</span>
                        {editingGoal === goal.id ? (
                          <div className="flex items-center gap-1">
                            <input
                              type="number"
                              value={goalProgress}
                              onChange={e => setGoalProgress(e.target.value)}
                              className="w-16 border border-[#006D62] rounded px-2 py-0.5 text-xs"
                              placeholder="0"
                              autoFocus
                            />
                            <button
                              onClick={() => { updateGoalProgress(goal.id, Number(goalProgress)); setEditingGoal(null); setGoalProgress(''); }}
                              className="text-[#006D62] hover:underline text-xs font-medium"
                            >Save</button>
                            <button onClick={() => setEditingGoal(null)} className="text-[#A0A0A0] text-xs">×</button>
                          </div>
                        ) : (
                          <button
                            onClick={() => { setEditingGoal(goal.id); setGoalProgress(String(goal.current)); }}
                            className="text-[10px] text-[#006D62] hover:underline opacity-0 group-hover:opacity-100"
                          >Update</button>
                        )}
                        <button
                          onClick={() => deleteGoal(goal.id)}
                          className="opacity-0 group-hover:opacity-100 text-[#D0D0D0] hover:text-[#FF6B5B] transition-all"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                    <AnimatedBar percentage={pct} height={8} color={goal.color} gradient={false} showLabel={false} />
                  </div>
                );
              })}
            </div>
          )}
        </DashboardCard>
      </ScrollReveal>

      {/* Journal Section */}
      <ScrollReveal delay={0.12}>
        <DashboardCard
          title="Reflection Journal"
          action={<AddButton small label="Add Entry" onClick={() => setShowJournal(true)} />}
        >
          {data.journal.length === 0 ? (
            <EmptyState icon={<BookOpen size={28} />} message="No journal entries yet" hint="Reflect on your day with a quick note" />
          ) : (
            <div className="space-y-3 pt-2">
              {data.journal.map(entry => {
                const mc = moodConfig[entry.mood];
                return (
                  <div key={entry.id} className="pb-3 border-b border-[#F0F0F0] last:border-0 group">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span
                          className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: mc.bg, color: mc.color }}
                        >
                          {mc.label}
                        </span>
                        <span className="text-[10px] text-[#A0A0A0]">{entry.date}</span>
                      </div>
                      <button
                        onClick={() => deleteJournalEntry(entry.id)}
                        className="opacity-0 group-hover:opacity-100 text-[#D0D0D0] hover:text-[#FF6B5B] transition-all"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                    <p className="text-sm text-[#121212]">{entry.text}</p>
                  </div>
                );
              })}
            </div>
          )}
        </DashboardCard>
      </ScrollReveal>

      {/* Modals */}
      <Modal open={showHabit} onClose={() => setShowHabit(false)} title="Add New Habit">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Habit Name</label>
            <input
              type="text" placeholder="e.g. Morning run, Meditate, Read"
              value={habitForm.name}
              onChange={e => setHabitForm(p => ({ ...p, name: e.target.value }))}
              autoFocus
              className="w-full border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#006D62] focus:ring-2 focus:ring-[#006D62]/10"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Color</label>
            <div className="flex gap-2 flex-wrap">
              {HABIT_COLORS.map(c => (
                <button
                  key={c}
                  onClick={() => setHabitForm(p => ({ ...p, color: c }))}
                  className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 ${habitForm.color === c ? 'border-[#121212] scale-110' : 'border-transparent'}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
          <button
            onClick={() => { if (!habitForm.name.trim()) return; addHabit(habitForm.name.trim(), habitForm.color); setHabitForm({ name: '', color: HABIT_COLORS[0] }); setShowHabit(false); }}
            disabled={!habitForm.name.trim()}
            className="w-full py-3 rounded-xl text-white text-sm font-semibold bg-gradient-to-r from-[#006D62] to-[#4A9A8F] disabled:opacity-50 transition-all"
          >Add Habit</button>
        </div>
      </Modal>

      <Modal open={showGoal} onClose={() => setShowGoal(false)} title="Add New Goal">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Goal</label>
            <input
              type="text" placeholder="e.g. Run a 5K, Read 12 books"
              value={goalForm.name}
              onChange={e => setGoalForm(p => ({ ...p, name: e.target.value }))}
              autoFocus
              className="w-full border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#006D62] focus:ring-2 focus:ring-[#006D62]/10"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Target</label>
              <input
                type="number" placeholder="10"
                value={goalForm.target}
                onChange={e => setGoalForm(p => ({ ...p, target: e.target.value }))}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#006D62]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Unit</label>
              <input
                type="text" placeholder="km, books, days…"
                value={goalForm.unit}
                onChange={e => setGoalForm(p => ({ ...p, unit: e.target.value }))}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#006D62]"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Color</label>
            <div className="flex gap-2">{GOAL_COLORS.map(c => (
              <button key={c} onClick={() => setGoalForm(p => ({ ...p, color: c }))}
                className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 ${goalForm.color === c ? 'border-[#121212]' : 'border-transparent'}`}
                style={{ backgroundColor: c }}
              />
            ))}</div>
          </div>
          <button
            onClick={() => { if (!goalForm.name.trim() || !goalForm.target) return; addGoal(goalForm.name.trim(), Number(goalForm.target), goalForm.unit, goalForm.color); setGoalForm({ name: '', target: '', unit: 'times', color: GOAL_COLORS[0] }); setShowGoal(false); }}
            disabled={!goalForm.name.trim() || !goalForm.target}
            className="w-full py-3 rounded-xl text-white text-sm font-semibold bg-gradient-to-r from-[#006D62] to-[#4A9A8F] disabled:opacity-50 transition-all"
          >Add Goal</button>
        </div>
      </Modal>

      <Modal open={showJournal} onClose={() => setShowJournal(false)} title="New Journal Entry">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">How are you feeling?</label>
            <div className="flex gap-2">
              {(Object.entries(moodConfig) as [JournalEntry['mood'], typeof moodConfig.great][]).map(([mood, cfg]) => (
                <button
                  key={mood}
                  onClick={() => setJournalForm(p => ({ ...p, mood }))}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium border-2 transition-all ${journalForm.mood === mood ? 'border-[#006D62]' : 'border-[#F0F0F0]'}`}
                  style={{ backgroundColor: journalForm.mood === mood ? cfg.bg : 'transparent', color: cfg.color }}
                >
                  {cfg.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Reflection</label>
            <textarea
              placeholder="What happened today? What are you grateful for?"
              value={journalForm.text}
              onChange={e => setJournalForm(p => ({ ...p, text: e.target.value }))}
              rows={4}
              className="w-full border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#006D62] focus:ring-2 focus:ring-[#006D62]/10 resize-none"
            />
          </div>
          <button
            onClick={() => { if (!journalForm.text.trim()) return; addJournalEntry(journalForm.text.trim(), journalForm.mood); setJournalForm({ text: '', mood: 'okay' }); setShowJournal(false); }}
            disabled={!journalForm.text.trim()}
            className="w-full py-3 rounded-xl text-white text-sm font-semibold bg-gradient-to-r from-[#006D62] to-[#4A9A8F] disabled:opacity-50 transition-all"
          >Save Entry</button>
        </div>
      </Modal>
    </div>
  );
}
