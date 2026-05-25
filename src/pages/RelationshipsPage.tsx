import { useState } from 'react';
import { Trash2, Users, Calendar, User } from 'lucide-react';
import DashboardCard from '@/components/DashboardCard';
import ScrollReveal from '@/components/ScrollReveal';
import Modal from '@/components/Modal';
import AddButton from '@/components/AddButton';
import EmptyState from '@/components/EmptyState';
import { useDashboardData } from '@/contexts/DashboardDataContext';

const EVENT_TYPES = ['Meet Up', 'Birthday', 'Date', 'Call', 'Dinner', 'Celebration', 'Other'];

export default function RelationshipsPage() {
  const { data, addContact, deleteContact, addEvent, deleteEvent } = useDashboardData();
  const [showContact, setShowContact] = useState(false);
  const [showEvent, setShowEvent] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', relation: '' });
  const [eventForm, setEventForm] = useState({ name: '', person: '', date: '', type: 'Meet Up' });

  return (
    <div className="space-y-6">
      {/* Contacts */}
      <ScrollReveal>
        <DashboardCard
          title="Contacts"
          action={<AddButton small label="Add Contact" onClick={() => setShowContact(true)} />}
        >
          {data.contacts.length === 0 ? (
            <EmptyState icon={<Users size={28} />} message="No contacts added yet" hint="Add the people important in your life to track relationships" />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {data.contacts.map(contact => (
                <div key={contact.id} className="flex items-center gap-3 p-3 bg-[#FAFAFA] rounded-xl group">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#006D62] to-[#8DB0A4] flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">{contact.initials}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#121212] truncate">{contact.name}</p>
                    <p className="text-[10px] text-[#A0A0A0]">{contact.relation}</p>
                  </div>
                  <button onClick={() => deleteContact(contact.id)} className="opacity-0 group-hover:opacity-100 text-[#D0D0D0] hover:text-[#FF6B5B] transition-all">
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </DashboardCard>
      </ScrollReveal>

      {/* Upcoming Events */}
      <ScrollReveal delay={0.08}>
        <DashboardCard
          title="Upcoming Events"
          action={<AddButton small label="Add Event" onClick={() => setShowEvent(true)} />}
        >
          {data.upcomingEvents.length === 0 ? (
            <EmptyState icon={<Calendar size={28} />} message="No events planned yet" hint="Add birthdays, meetups, dinners, and other events" />
          ) : (
            <div className="space-y-3 pt-2">
              {data.upcomingEvents.map(event => (
                <div key={event.id} className="flex items-center gap-3 p-3 bg-[#FAFAFA] rounded-xl group">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: `${event.tagColor}15`, color: event.tagColor }}>
                        {event.type}
                      </span>
                      <span className="text-[10px] text-[#A0A0A0]">{event.date}</span>
                    </div>
                    <p className="text-sm font-medium text-[#121212]">{event.name}</p>
                    <p className="text-xs text-[#A0A0A0]">with {event.person}</p>
                  </div>
                  <button onClick={() => deleteEvent(event.id)} className="opacity-0 group-hover:opacity-100 text-[#D0D0D0] hover:text-[#FF6B5B] transition-all">
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </DashboardCard>
      </ScrollReveal>

      {/* Add Contact Modal */}
      <Modal open={showContact} onClose={() => setShowContact(false)} title="Add Contact">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Full Name</label>
            <input type="text" placeholder="e.g. Sarah Johnson" value={contactForm.name} onChange={e => setContactForm(p => ({ ...p, name: e.target.value }))} autoFocus
              className="w-full border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#006D62] focus:ring-2 focus:ring-[#006D62]/10" />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Relationship</label>
            <input type="text" placeholder="e.g. Best Friend, Mom, Colleague" value={contactForm.relation} onChange={e => setContactForm(p => ({ ...p, relation: e.target.value }))}
              className="w-full border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#006D62] focus:ring-2 focus:ring-[#006D62]/10" />
          </div>
          <button
            onClick={() => { if (!contactForm.name.trim()) return; addContact(contactForm.name.trim(), contactForm.relation); setContactForm({ name: '', relation: '' }); setShowContact(false); }}
            disabled={!contactForm.name.trim()}
            className="w-full py-3 rounded-xl text-white text-sm font-semibold bg-gradient-to-r from-[#006D62] to-[#4A9A8F] disabled:opacity-50 transition-all">
            Add Contact
          </button>
        </div>
      </Modal>

      {/* Add Event Modal */}
      <Modal open={showEvent} onClose={() => setShowEvent(false)} title="Add Upcoming Event">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Event Name</label>
            <input type="text" placeholder="e.g. Coffee catch up, Birthday party" value={eventForm.name} onChange={e => setEventForm(p => ({ ...p, name: e.target.value }))} autoFocus
              className="w-full border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#006D62] focus:ring-2 focus:ring-[#006D62]/10" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">With</label>
              <input type="text" placeholder="Person's name" value={eventForm.person} onChange={e => setEventForm(p => ({ ...p, person: e.target.value }))}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#006D62]" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Date</label>
              <input type="text" placeholder="e.g. Jan 28, Next Friday" value={eventForm.date} onChange={e => setEventForm(p => ({ ...p, date: e.target.value }))}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#006D62]" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Type</label>
            <div className="flex flex-wrap gap-2">
              {EVENT_TYPES.map(t => (
                <button key={t} onClick={() => setEventForm(p => ({ ...p, type: t }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${eventForm.type === t ? 'border-[#006D62] bg-[#E6F2EF] text-[#006D62]' : 'border-[#E0E0E0] text-[#6B6B6B]'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => { if (!eventForm.name.trim()) return; addEvent(eventForm.name.trim(), eventForm.person, eventForm.date, eventForm.type); setEventForm({ name: '', person: '', date: '', type: 'Meet Up' }); setShowEvent(false); }}
            disabled={!eventForm.name.trim()}
            className="w-full py-3 rounded-xl text-white text-sm font-semibold bg-gradient-to-r from-[#006D62] to-[#4A9A8F] disabled:opacity-50 transition-all">
            Add Event
          </button>
        </div>
      </Modal>
    </div>
  );
}
