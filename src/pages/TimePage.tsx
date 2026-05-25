import { useState } from 'react';
import { Check, Trash2, Clock, CheckSquare } from 'lucide-react';
import DashboardCard from '@/components/DashboardCard';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedBar from '@/components/AnimatedBar';
import Modal from '@/components/Modal';
import AddButton from '@/components/AddButton';
import EmptyState from '@/components/EmptyState';
import { useDashboardData, type Task } from '@/contexts/DashboardDataContext';

const PRIORITY_COLORS: Record<Task['priority'], string> = {
  high: '#FF6B5B', medium: '#D4A000', low: '#8DB0A4',
};

export default function TimePage() {
  const { data, addTask, toggleTask, deleteTask } = useDashboardData();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title: '', priority: 'medium' as Task['priority'], estimate: '30m' });

  const completedTasks = data.tasks.filter(t => t.done).length;
  const taskProgress = data.tasks.length > 0 ? (completedTasks / data.tasks.length) * 100 : 0;

  const handleAdd = () => {
    if (!form.title.trim()) return;
    addTask(form.title.trim(), form.priority, form.estimate);
    setForm({ title: '', priority: 'medium', estimate: '30m' });
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      {/* Tasks Card */}
      <ScrollReveal>
        <DashboardCard
          title="Today's Tasks"
          action={<AddButton small label="Add Task" onClick={() => setShowAdd(true)} />}
        >
          {data.tasks.length === 0 ? (
            <EmptyState
              icon={<CheckSquare size={28} />}
              message="No tasks yet"
              hint="Add your first task to start tracking your day"
            />
          ) : (
            <div className="pt-2 space-y-1.5">
              {data.tasks.map(task => (
                <div
                  key={task.id}
                  className="flex items-center gap-2 group py-1.5 px-2 rounded-lg hover:bg-[#FAFAFA] transition-colors"
                >
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                      task.done ? 'bg-[#006D62] border-[#006D62]' : 'border-[#D0D0D0] hover:border-[#006D62]'
                    }`}
                  >
                    {task.done && <Check size={10} className="text-white" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <span className={`text-sm ${task.done ? 'text-[#A0A0A0] line-through' : 'text-[#121212]'}`}>
                      {task.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[10px] font-medium px-1.5 py-0.5 rounded"
                      style={{ backgroundColor: `${PRIORITY_COLORS[task.priority]}15`, color: PRIORITY_COLORS[task.priority] }}
                    >
                      {task.priority}
                    </span>
                    <span className="text-[10px] text-[#A0A0A0]">{task.estimate}</span>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-[#D0D0D0] hover:text-[#FF6B5B] p-0.5 ml-1"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
              {/* Progress */}
              <div className="pt-3 border-t border-[#F0F0F0] mt-2">
                <div className="flex justify-between mb-1.5">
                  <span className="text-xs text-[#6B6B6B]">{completedTasks}/{data.tasks.length} completed</span>
                  <span className="text-xs font-medium text-[#006D62]">{Math.round(taskProgress)}%</span>
                </div>
                <AnimatedBar percentage={taskProgress} height={6} showLabel={false} />
              </div>
            </div>
          )}
        </DashboardCard>
      </ScrollReveal>

      {/* Time Summary */}
      <ScrollReveal delay={0.08}>
        <DashboardCard title="Day Summary" action={<Clock size={16} className="text-[#6B6B6B]" />}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4">
            {[
              { label: 'Total Tasks', value: data.tasks.length },
              { label: 'Completed', value: completedTasks },
              { label: 'Remaining', value: data.tasks.length - completedTasks },
              { label: 'Completion', value: `${Math.round(taskProgress)}%` },
            ].map(s => (
              <div key={s.label} className="text-center p-3 bg-[#FAFAFA] rounded-xl">
                <p className="text-xl font-mono font-bold text-[#121212]">{s.value}</p>
                <p className="text-[10px] font-medium tracking-wider uppercase text-[#6B6B6B] mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </DashboardCard>
      </ScrollReveal>

      {/* Add Task Modal */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Task">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Task Title</label>
            <input
              type="text"
              placeholder="e.g. Complete project proposal"
              value={form.title}
              onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
              onKeyDown={e => e.key === 'Enter' && handleAdd()}
              autoFocus
              className="w-full border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm text-[#121212] placeholder-[#A0A0A0] outline-none focus:border-[#006D62] focus:ring-2 focus:ring-[#006D62]/10"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Priority</label>
              <select
                value={form.priority}
                onChange={e => setForm(p => ({ ...p, priority: e.target.value as Task['priority'] }))}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-sm text-[#121212] outline-none focus:border-[#006D62]"
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Estimate</label>
              <select
                value={form.estimate}
                onChange={e => setForm(p => ({ ...p, estimate: e.target.value }))}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-sm text-[#121212] outline-none focus:border-[#006D62]"
              >
                {['15m', '30m', '45m', '1h', '1.5h', '2h', '3h', '4h+'].map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <button
            onClick={handleAdd}
            disabled={!form.title.trim()}
            className="w-full py-3 rounded-xl text-white text-sm font-semibold bg-gradient-to-r from-[#006D62] to-[#4A9A8F] disabled:opacity-50 disabled:cursor-not-allowed hover:from-[#005A52] transition-all"
          >
            Add Task
          </button>
        </div>
      </Modal>
    </div>
  );
}
