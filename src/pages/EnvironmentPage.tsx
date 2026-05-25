import { useState } from 'react';
import { Trash2, Home, Leaf, Check } from 'lucide-react';
import DashboardCard from '@/components/DashboardCard';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedBar from '@/components/AnimatedBar';
import Modal from '@/components/Modal';
import AddButton from '@/components/AddButton';
import EmptyState from '@/components/EmptyState';
import { useDashboardData, type Room } from '@/contexts/DashboardDataContext';

const ROOM_STATUSES: { value: Room['status']; label: string; bg: string; color: string }[] = [
  { value: 'clean', label: 'Clean', bg: '#E6F2EF', color: '#006D62' },
  { value: 'attention', label: 'Needs Attention', bg: '#FFF0EE', color: '#FF6B5B' },
  { value: 'progress', label: 'In Progress', bg: '#FFF8E6', color: '#D4A000' },
];

export default function EnvironmentPage() {
  const { data, addRoom, updateRoomStatus, deleteRoom, addEcoTask, toggleEcoTask, deleteEcoTask } = useDashboardData();
  const [showRoom, setShowRoom] = useState(false);
  const [showEco, setShowEco] = useState(false);
  const [roomForm, setRoomForm] = useState('');
  const [ecoForm, setEcoForm] = useState({ title: '', impact: '1' });

  const completedEco = data.ecoTasks.filter(t => t.done).length;

  return (
    <div className="space-y-6">
      {/* Rooms */}
      <ScrollReveal>
        <DashboardCard
          title="Your Spaces"
          action={<AddButton small label="Add Room" onClick={() => setShowRoom(true)} />}
        >
          {data.rooms.length === 0 ? (
            <EmptyState icon={<Home size={28} />} message="No rooms added yet" hint="Add the rooms in your home to track their cleanliness" />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {data.rooms.map(room => {
                const status = ROOM_STATUSES.find(s => s.value === room.status) || ROOM_STATUSES[0];
                return (
                  <div key={room.id} className="flex items-center justify-between p-3 bg-[#FAFAFA] rounded-xl group">
                    <div className="flex items-center gap-2">
                      <Home size={14} className="text-[#6B6B6B]" />
                      <span className="text-sm font-medium text-[#121212]">{room.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={room.status}
                        onChange={e => updateRoomStatus(room.id, e.target.value as Room['status'])}
                        className="text-[10px] font-medium px-2 py-1 rounded-full border-0 outline-none cursor-pointer"
                        style={{ backgroundColor: status.bg, color: status.color }}
                      >
                        {ROOM_STATUSES.map(s => (
                          <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                      </select>
                      <button onClick={() => deleteRoom(room.id)} className="opacity-0 group-hover:opacity-100 text-[#D0D0D0] hover:text-[#FF6B5B] transition-all">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </DashboardCard>
      </ScrollReveal>

      {/* Eco Tasks */}
      <ScrollReveal delay={0.08}>
        <DashboardCard
          title="Eco Actions"
          action={<AddButton small label="Add Action" onClick={() => setShowEco(true)} />}
        >
          {data.ecoTasks.length === 0 ? (
            <EmptyState icon={<Leaf size={28} />} message="No eco tasks yet" hint="Add sustainable actions you want to do — recycling, composting, less plastic, etc." />
          ) : (
            <div className="space-y-2 pt-2">
              {data.ecoTasks.map(task => (
                <div key={task.id} className="flex items-center gap-2 group py-1.5 px-2 rounded-lg hover:bg-[#FAFAFA] transition-colors">
                  <button
                    onClick={() => toggleEcoTask(task.id)}
                    className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${task.done ? 'bg-[#006D62] border-[#006D62]' : 'border-[#D0D0D0]'}`}
                  >
                    {task.done && <Check size={10} className="text-white" />}
                  </button>
                  <span className={`text-sm flex-1 ${task.done ? 'text-[#A0A0A0] line-through' : 'text-[#121212]'}`}>{task.title}</span>
                  <div className="flex gap-0.5 flex-shrink-0">
                    {Array.from({ length: task.impact }).map((_, i) => (
                      <Leaf key={i} size={10} className="text-[#006D62]" fill="#006D62" />
                    ))}
                  </div>
                  <button onClick={() => deleteEcoTask(task.id)} className="opacity-0 group-hover:opacity-100 text-[#D0D0D0] hover:text-[#FF6B5B] transition-all">
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
              <div className="pt-2">
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-[#6B6B6B]">{completedEco}/{data.ecoTasks.length} completed</span>
                </div>
                <AnimatedBar percentage={data.ecoTasks.length > 0 ? (completedEco / data.ecoTasks.length) * 100 : 0} height={6} showLabel={false} />
              </div>
            </div>
          )}
        </DashboardCard>
      </ScrollReveal>

      {/* Add Room Modal */}
      <Modal open={showRoom} onClose={() => setShowRoom(false)} title="Add Room">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Room Name</label>
            <input type="text" placeholder="e.g. Bedroom, Kitchen, Living Room" value={roomForm} onChange={e => setRoomForm(e.target.value)} autoFocus
              onKeyDown={e => { if (e.key === 'Enter' && roomForm.trim()) { addRoom(roomForm.trim()); setRoomForm(''); setShowRoom(false); } }}
              className="w-full border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#006D62] focus:ring-2 focus:ring-[#006D62]/10" />
          </div>
          <button
            onClick={() => { if (!roomForm.trim()) return; addRoom(roomForm.trim()); setRoomForm(''); setShowRoom(false); }}
            disabled={!roomForm.trim()}
            className="w-full py-3 rounded-xl text-white text-sm font-semibold bg-gradient-to-r from-[#006D62] to-[#4A9A8F] disabled:opacity-50 transition-all">
            Add Room
          </button>
        </div>
      </Modal>

      {/* Add Eco Task Modal */}
      <Modal open={showEco} onClose={() => setShowEco(false)} title="Add Eco Action">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Action</label>
            <input type="text" placeholder="e.g. Use reusable bags, Compost food waste" value={ecoForm.title} onChange={e => setEcoForm(p => ({ ...p, title: e.target.value }))} autoFocus
              className="w-full border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#006D62] focus:ring-2 focus:ring-[#006D62]/10" />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Impact (1–5 leaves)</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map(n => (
                <button key={n} onClick={() => setEcoForm(p => ({ ...p, impact: String(n) }))}
                  className={`flex-1 py-2 rounded-lg border text-sm transition-all ${ecoForm.impact === String(n) ? 'border-[#006D62] bg-[#E6F2EF] text-[#006D62] font-medium' : 'border-[#E0E0E0] text-[#6B6B6B]'}`}>
                  {'🌿'.repeat(n)}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => { if (!ecoForm.title.trim()) return; addEcoTask(ecoForm.title.trim(), Number(ecoForm.impact)); setEcoForm({ title: '', impact: '1' }); setShowEco(false); }}
            disabled={!ecoForm.title.trim()}
            className="w-full py-3 rounded-xl text-white text-sm font-semibold bg-gradient-to-r from-[#006D62] to-[#4A9A8F] disabled:opacity-50 transition-all">
            Add Action
          </button>
        </div>
      </Modal>
    </div>
  );
}
