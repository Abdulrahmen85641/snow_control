import { useState } from 'react';
import { Trash2, Heart, Dumbbell, Droplets } from 'lucide-react';
import DashboardCard from '@/components/DashboardCard';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedBar from '@/components/AnimatedBar';
import Modal from '@/components/Modal';
import AddButton from '@/components/AddButton';
import EmptyState from '@/components/EmptyState';
import NumberCounter from '@/components/NumberCounter';
import { useDashboardData } from '@/contexts/DashboardDataContext';

const WORKOUT_TYPES = ['Running', 'Walking', 'Cycling', 'Swimming', 'Gym', 'Yoga', 'HIIT', 'Other'];

export default function HealthPage() {
  const { data, addWorkout, deleteWorkout } = useDashboardData();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ type: 'Running', duration: '30m', calories: '' });

  const totalCalories = data.workouts.reduce((a, w) => a + w.calories, 0);
  const totalWorkouts = data.workouts.length;

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      {data.workouts.length > 0 && (
        <ScrollReveal>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Workouts', value: totalWorkouts, suffix: '', color: '#006D62' },
              { label: 'Calories Burned', value: totalCalories, suffix: ' kcal', color: '#FF6B5B' },
              { label: 'Avg Duration', value: 0, suffix: '', color: '#8DB0A4', custom: data.workouts.length > 0
                  ? data.workouts.map(w => parseInt(w.duration) || 30).reduce((a, b) => a + b, 0) / data.workouts.length
                  : 0 },
            ].map(s => (
              <DashboardCard key={s.label}>
                <p className="text-xs font-medium tracking-wider uppercase text-[#6B6B6B]">{s.label}</p>
                <p className="text-xl font-mono font-bold mt-1" style={{ color: s.color }}>
                  <NumberCounter end={s.custom ?? s.value} className="text-xl font-mono font-bold" />{s.suffix}
                </p>
              </DashboardCard>
            ))}
          </div>
        </ScrollReveal>
      )}

      {/* Workout History */}
      <ScrollReveal>
        <DashboardCard
          title="Workout Log"
          action={<AddButton small label="Log Workout" onClick={() => setShowAdd(true)} />}
        >
          {data.workouts.length === 0 ? (
            <EmptyState icon={<Dumbbell size={28} />} message="No workouts logged yet" hint="Log your first workout to start tracking your fitness" />
          ) : (
            <div className="space-y-2 pt-2">
              {data.workouts.map(w => (
                <div key={w.id} className="flex items-center justify-between group py-1.5 px-2 rounded-lg hover:bg-[#FAFAFA]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#E6F2EF] flex items-center justify-center">
                      <Dumbbell size={14} className="text-[#006D62]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#121212]">{w.type}</p>
                      <p className="text-[10px] text-[#A0A0A0]">{w.date} · {w.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-[#FF6B5B] font-medium">{w.calories} kcal</span>
                    <button onClick={() => deleteWorkout(w.id)} className="opacity-0 group-hover:opacity-100 text-[#D0D0D0] hover:text-[#FF6B5B] transition-all">
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </DashboardCard>
      </ScrollReveal>

      {/* Add Workout Modal */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Log Workout">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Type</label>
            <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}
              className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#006D62]">
              {WORKOUT_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Duration</label>
              <select value={form.duration} onChange={e => setForm(p => ({ ...p, duration: e.target.value }))}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#006D62]">
                {['15m', '20m', '30m', '45m', '1h', '1.5h', '2h', '2h+'].map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Calories Burned</label>
              <input type="number" placeholder="300" value={form.calories} onChange={e => setForm(p => ({ ...p, calories: e.target.value }))}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#006D62]" autoFocus />
            </div>
          </div>
          <button
            onClick={() => { if (!form.calories) return; addWorkout(form.type, form.duration, Number(form.calories)); setForm({ type: 'Running', duration: '30m', calories: '' }); setShowAdd(false); }}
            disabled={!form.calories}
            className="w-full py-3 rounded-xl text-white text-sm font-semibold bg-gradient-to-r from-[#006D62] to-[#4A9A8F] disabled:opacity-50 transition-all">
            Log Workout
          </button>
        </div>
      </Modal>
    </div>
  );
}
