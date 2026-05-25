import { useState } from 'react';
import { Trash2, DollarSign, PiggyBank, TrendingUp, TrendingDown } from 'lucide-react';
import DashboardCard from '@/components/DashboardCard';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedBar from '@/components/AnimatedBar';
import Modal from '@/components/Modal';
import AddButton from '@/components/AddButton';
import EmptyState from '@/components/EmptyState';
import { useDashboardData } from '@/contexts/DashboardDataContext';

const CATEGORIES = ['Food', 'Housing', 'Transport', 'Health', 'Entertainment', 'Clothing', 'Education', 'Other'];
const COLORS = ['#006D62', '#FF6B5B', '#8DB0A4', '#D4A000', '#7C3AED', '#0891B2'];

export default function FinancePage() {
  const { data, addTransaction, deleteTransaction, addSavingsGoal, updateSavingsGoal, deleteSavingsGoal } = useDashboardData();
  const [showTx, setShowTx] = useState(false);
  const [showGoal, setShowGoal] = useState(false);
  const [txForm, setTxForm] = useState({ name: '', amount: '', type: 'expense' as 'income' | 'expense', category: 'Other' });
  const [goalForm, setGoalForm] = useState({ name: '', target: '', color: COLORS[0] });
  const [updatingGoal, setUpdatingGoal] = useState<string | null>(null);
  const [updatingAmount, setUpdatingAmount] = useState('');

  const totalIncome = data.transactions.filter(t => t.type === 'income').reduce((a, t) => a + t.amount, 0);
  const totalExpense = data.transactions.filter(t => t.type === 'expense').reduce((a, t) => a + Math.abs(t.amount), 0);
  const balance = totalIncome - totalExpense;

  return (
    <div className="space-y-6">
      {/* Balance overview */}
      {data.transactions.length > 0 && (
        <ScrollReveal>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Income', value: totalIncome, color: '#006D62', Icon: TrendingUp },
              { label: 'Expenses', value: totalExpense, color: '#FF6B5B', Icon: TrendingDown },
              { label: 'Balance', value: balance, color: balance >= 0 ? '#006D62' : '#FF6B5B', Icon: DollarSign },
            ].map(s => (
              <DashboardCard key={s.label}>
                <div className="flex items-center gap-2 mb-1">
                  <s.Icon size={14} style={{ color: s.color }} />
                  <p className="text-xs font-medium tracking-wider uppercase text-[#6B6B6B]">{s.label}</p>
                </div>
                <p className="text-xl font-mono font-bold" style={{ color: s.color }}>
                  ${s.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
              </DashboardCard>
            ))}
          </div>
        </ScrollReveal>
      )}

      {/* Transactions */}
      <ScrollReveal>
        <DashboardCard
          title="Transactions"
          action={<AddButton small label="Add" onClick={() => setShowTx(true)} />}
        >
          {data.transactions.length === 0 ? (
            <EmptyState icon={<DollarSign size={28} />} message="No transactions yet" hint="Start logging your income and expenses" />
          ) : (
            <div className="space-y-2 pt-2">
              {data.transactions.map(t => (
                <div key={t.id} className="flex items-center justify-between group py-1.5">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${t.type === 'income' ? 'bg-[#006D62]' : 'bg-[#FF6B5B]'}`}>
                      {t.type === 'income' ? '+' : '-'}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#121212]">{t.name}</p>
                      <p className="text-[10px] text-[#A0A0A0]">{t.category} · {t.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-mono font-bold ${t.type === 'income' ? 'text-[#006D62]' : 'text-[#FF6B5B]'}`}>
                      {t.type === 'income' ? '+' : '-'}${Math.abs(t.amount).toLocaleString()}
                    </span>
                    <button onClick={() => deleteTransaction(t.id)} className="opacity-0 group-hover:opacity-100 text-[#D0D0D0] hover:text-[#FF6B5B] transition-all">
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </DashboardCard>
      </ScrollReveal>

      {/* Savings Goals */}
      <ScrollReveal delay={0.08}>
        <DashboardCard
          title="Savings Goals"
          action={<AddButton small label="Add Goal" onClick={() => setShowGoal(true)} />}
        >
          {data.savingsGoals.length === 0 ? (
            <EmptyState icon={<PiggyBank size={28} />} message="No savings goals yet" hint="Set a goal like an emergency fund, vacation, or laptop" />
          ) : (
            <div className="space-y-5 pt-2">
              {data.savingsGoals.map(goal => (
                <div key={goal.id} className="group">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-[#121212]">{goal.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#6B6B6B]">${goal.saved.toLocaleString()} / ${goal.target.toLocaleString()}</span>
                      {updatingGoal === goal.id ? (
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            value={updatingAmount}
                            onChange={e => setUpdatingAmount(e.target.value)}
                            className="w-20 border border-[#006D62] rounded px-2 py-0.5 text-xs"
                            placeholder="Amount saved"
                            autoFocus
                          />
                          <button onClick={() => { updateSavingsGoal(goal.id, Number(updatingAmount)); setUpdatingGoal(null); }} className="text-[#006D62] text-xs font-medium">Save</button>
                          <button onClick={() => setUpdatingGoal(null)} className="text-[#A0A0A0] text-xs">×</button>
                        </div>
                      ) : (
                        <button onClick={() => { setUpdatingGoal(goal.id); setUpdatingAmount(String(goal.saved)); }}
                          className="text-[10px] text-[#006D62] hover:underline opacity-0 group-hover:opacity-100">
                          Update
                        </button>
                      )}
                      <button onClick={() => deleteSavingsGoal(goal.id)} className="opacity-0 group-hover:opacity-100 text-[#D0D0D0] hover:text-[#FF6B5B] transition-all">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                  <AnimatedBar percentage={goal.target > 0 ? (goal.saved / goal.target) * 100 : 0} height={8} color={goal.color} gradient={false} showLabel={false} />
                </div>
              ))}
            </div>
          )}
        </DashboardCard>
      </ScrollReveal>

      {/* Add Transaction Modal */}
      <Modal open={showTx} onClose={() => setShowTx(false)} title="Add Transaction">
        <div className="space-y-4">
          <div className="flex gap-2">
            {(['expense', 'income'] as const).map(type => (
              <button key={type} onClick={() => setTxForm(p => ({ ...p, type }))}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium border-2 transition-all capitalize ${txForm.type === type ? (type === 'income' ? 'bg-[#E6F2EF] border-[#006D62] text-[#006D62]' : 'bg-[#FFF0EE] border-[#FF6B5B] text-[#FF6B5B]') : 'border-[#F0F0F0] text-[#6B6B6B]'}`}>
                {type}
              </button>
            ))}
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Description</label>
            <input type="text" placeholder="e.g. Grocery shopping" value={txForm.name} onChange={e => setTxForm(p => ({ ...p, name: e.target.value }))} autoFocus
              className="w-full border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#006D62] focus:ring-2 focus:ring-[#006D62]/10" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Amount ($)</label>
              <input type="number" placeholder="0.00" value={txForm.amount} onChange={e => setTxForm(p => ({ ...p, amount: e.target.value }))}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#006D62]" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Category</label>
              <select value={txForm.category} onChange={e => setTxForm(p => ({ ...p, category: e.target.value }))}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#006D62]">
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <button
            onClick={() => { if (!txForm.name.trim() || !txForm.amount) return; addTransaction(txForm.name.trim(), Number(txForm.amount), txForm.type, txForm.category); setTxForm({ name: '', amount: '', type: 'expense', category: 'Other' }); setShowTx(false); }}
            disabled={!txForm.name.trim() || !txForm.amount}
            className="w-full py-3 rounded-xl text-white text-sm font-semibold bg-gradient-to-r from-[#006D62] to-[#4A9A8F] disabled:opacity-50 transition-all">
            Add Transaction
          </button>
        </div>
      </Modal>

      {/* Add Goal Modal */}
      <Modal open={showGoal} onClose={() => setShowGoal(false)} title="New Savings Goal">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Goal Name</label>
            <input type="text" placeholder="e.g. Emergency Fund, Vacation, Laptop" value={goalForm.name} onChange={e => setGoalForm(p => ({ ...p, name: e.target.value }))} autoFocus
              className="w-full border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#006D62] focus:ring-2 focus:ring-[#006D62]/10" />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Target Amount ($)</label>
            <input type="number" placeholder="1000" value={goalForm.target} onChange={e => setGoalForm(p => ({ ...p, target: e.target.value }))}
              className="w-full border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#006D62]" />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Color</label>
            <div className="flex gap-2">{COLORS.map(c => (
              <button key={c} onClick={() => setGoalForm(p => ({ ...p, color: c }))}
                className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 ${goalForm.color === c ? 'border-[#121212] scale-110' : 'border-transparent'}`}
                style={{ backgroundColor: c }} />
            ))}</div>
          </div>
          <button
            onClick={() => { if (!goalForm.name.trim() || !goalForm.target) return; addSavingsGoal(goalForm.name.trim(), Number(goalForm.target), goalForm.color); setGoalForm({ name: '', target: '', color: COLORS[0] }); setShowGoal(false); }}
            disabled={!goalForm.name.trim() || !goalForm.target}
            className="w-full py-3 rounded-xl text-white text-sm font-semibold bg-gradient-to-r from-[#006D62] to-[#4A9A8F] disabled:opacity-50 transition-all">
            Create Goal
          </button>
        </div>
      </Modal>
    </div>
  );
}
