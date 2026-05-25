import { useState } from 'react';
import { Trash2, BookOpen, GraduationCap, Check } from 'lucide-react';
import DashboardCard from '@/components/DashboardCard';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedBar from '@/components/AnimatedBar';
import Modal from '@/components/Modal';
import AddButton from '@/components/AddButton';
import EmptyState from '@/components/EmptyState';
import { useDashboardData } from '@/contexts/DashboardDataContext';

const COLORS = ['#006D62', '#FF6B5B', '#8DB0A4', '#D4A000', '#7C3AED', '#0891B2'];

export default function LearningPage() {
  const { data, addCourse, updateCourseProgress, deleteCourse, addBook, updateBookProgress, deleteBook } = useDashboardData();
  const [showCourse, setShowCourse] = useState(false);
  const [showBook, setShowBook] = useState(false);
  const [courseForm, setCourseForm] = useState({ name: '', platform: '', lessons: '', color: COLORS[0] });
  const [bookForm, setBookForm] = useState({ title: '', author: '', pages: '', color: COLORS[0] });
  const [editingCourse, setEditingCourse] = useState<{ id: string; value: string } | null>(null);
  const [editingBook, setEditingBook] = useState<{ id: string; value: string } | null>(null);

  const completedCourses = data.courses.filter(c => c.status === 'completed').length;
  const completedBooks = data.readingList.filter(b => b.completed).length;

  return (
    <div className="space-y-6">
      {/* Courses */}
      <ScrollReveal>
        <DashboardCard
          title="Courses"
          action={<AddButton small label="Add Course" onClick={() => setShowCourse(true)} />}
        >
          {data.courses.length === 0 ? (
            <EmptyState icon={<GraduationCap size={28} />} message="No courses added yet" hint="Add a course you're taking — Udemy, YouTube, Coursera, etc." />
          ) : (
            <div className="space-y-4 pt-2">
              {data.courses.map(course => {
                const pct = course.lessonsTotal > 0 ? Math.round((course.lessonsCompleted / course.lessonsTotal) * 100) : 0;
                return (
                  <div key={course.id} className="group p-3 bg-[#FAFAFA] rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="text-sm font-medium text-[#121212]">{course.name}</p>
                        <p className="text-[10px] text-[#A0A0A0]">{course.platform}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                          course.status === 'completed' ? 'bg-[#E6F2EF] text-[#006D62]' :
                          course.status === 'in-progress' ? 'bg-[#FFF8E6] text-[#D4A000]' :
                          'bg-[#F0F0F0] text-[#6B6B6B]'
                        }`}>
                          {course.status === 'completed' ? 'Done' : course.status === 'in-progress' ? 'In Progress' : 'Not Started'}
                        </span>
                        {editingCourse?.id === course.id ? (
                          <div className="flex items-center gap-1">
                            <input type="number" value={editingCourse.value}
                              onChange={e => setEditingCourse({ id: course.id, value: e.target.value })}
                              className="w-14 border border-[#006D62] rounded px-1.5 py-0.5 text-xs" placeholder="0" autoFocus />
                            <button onClick={() => { updateCourseProgress(course.id, Number(editingCourse.value)); setEditingCourse(null); }}
                              className="text-[#006D62] text-xs font-medium">✓</button>
                            <button onClick={() => setEditingCourse(null)} className="text-[#A0A0A0] text-xs">✕</button>
                          </div>
                        ) : (
                          <button onClick={() => setEditingCourse({ id: course.id, value: String(course.lessonsCompleted) })}
                            className="text-[10px] text-[#006D62] hover:underline opacity-0 group-hover:opacity-100">Edit</button>
                        )}
                        <button onClick={() => deleteCourse(course.id)} className="opacity-0 group-hover:opacity-100 text-[#D0D0D0] hover:text-[#FF6B5B] transition-all">
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                    <AnimatedBar percentage={pct} height={6} color={course.color} gradient={false} showLabel={false} />
                    <div className="flex justify-between mt-1">
                      <span className="text-[10px] text-[#A0A0A0]">{course.lessonsCompleted}/{course.lessonsTotal} lessons</span>
                      <span className="text-[10px] font-medium" style={{ color: course.color }}>{pct}%</span>
                    </div>
                  </div>
                );
              })}
              {completedCourses > 0 && (
                <p className="text-xs text-[#006D62] font-medium pt-1">🎓 {completedCourses} course{completedCourses > 1 ? 's' : ''} completed</p>
              )}
            </div>
          )}
        </DashboardCard>
      </ScrollReveal>

      {/* Reading List */}
      <ScrollReveal delay={0.08}>
        <DashboardCard
          title="Reading List"
          action={<AddButton small label="Add Book" onClick={() => setShowBook(true)} />}
        >
          {data.readingList.length === 0 ? (
            <EmptyState icon={<BookOpen size={28} />} message="No books added yet" hint="Track books you're reading or want to read" />
          ) : (
            <div className="space-y-3 pt-2">
              {data.readingList.map(book => (
                <div key={book.id} className="flex items-start gap-3 group">
                  <div className="w-8 h-12 rounded flex-shrink-0" style={{ backgroundColor: book.color }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-[#121212]">{book.title}</p>
                        <p className="text-xs text-[#A0A0A0]">{book.author}</p>
                      </div>
                      <div className="flex items-center gap-1 ml-2 flex-shrink-0">
                        {book.completed ? (
                          <span className="text-[10px] text-[#006D62] font-medium flex items-center gap-0.5">
                            <Check size={10} /> Done
                          </span>
                        ) : editingBook?.id === book.id ? (
                          <div className="flex items-center gap-1">
                            <input type="number" value={editingBook.value}
                              onChange={e => setEditingBook({ id: book.id, value: e.target.value })}
                              className="w-16 border border-[#006D62] rounded px-1.5 py-0.5 text-xs" placeholder="pg" autoFocus />
                            <button onClick={() => { updateBookProgress(book.id, Number(editingBook.value)); setEditingBook(null); }}
                              className="text-[#006D62] text-xs font-medium">✓</button>
                            <button onClick={() => setEditingBook(null)} className="text-[#A0A0A0] text-xs">✕</button>
                          </div>
                        ) : (
                          <button onClick={() => setEditingBook({ id: book.id, value: String(book.pagesRead) })}
                            className="text-[10px] text-[#006D62] hover:underline opacity-0 group-hover:opacity-100">Update</button>
                        )}
                        <button onClick={() => deleteBook(book.id)} className="opacity-0 group-hover:opacity-100 text-[#D0D0D0] hover:text-[#FF6B5B] transition-all ml-1">
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                    {!book.completed && (
                      <div className="mt-1.5">
                        <div className="w-full h-1.5 bg-[#F0F0F0] rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${book.pagesTotal > 0 ? (book.pagesRead / book.pagesTotal) * 100 : 0}%`, backgroundColor: book.color }} />
                        </div>
                        <span className="text-[10px] text-[#A0A0A0]">{book.pagesRead}/{book.pagesTotal} pages</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {completedBooks > 0 && (
                <p className="text-xs text-[#006D62] font-medium pt-1">📚 {completedBooks} book{completedBooks > 1 ? 's' : ''} finished</p>
              )}
            </div>
          )}
        </DashboardCard>
      </ScrollReveal>

      {/* Add Course Modal */}
      <Modal open={showCourse} onClose={() => setShowCourse(false)} title="Add Course">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Course Name</label>
            <input type="text" placeholder="e.g. Python for Beginners" value={courseForm.name} onChange={e => setCourseForm(p => ({ ...p, name: e.target.value }))} autoFocus
              className="w-full border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#006D62] focus:ring-2 focus:ring-[#006D62]/10" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Platform</label>
              <input type="text" placeholder="Udemy, YouTube..." value={courseForm.platform} onChange={e => setCourseForm(p => ({ ...p, platform: e.target.value }))}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#006D62]" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Total Lessons</label>
              <input type="number" placeholder="20" value={courseForm.lessons} onChange={e => setCourseForm(p => ({ ...p, lessons: e.target.value }))}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#006D62]" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Color</label>
            <div className="flex gap-2">{COLORS.map(c => (
              <button key={c} onClick={() => setCourseForm(p => ({ ...p, color: c }))}
                className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 ${courseForm.color === c ? 'border-[#121212] scale-110' : 'border-transparent'}`}
                style={{ backgroundColor: c }} />
            ))}</div>
          </div>
          <button
            onClick={() => { if (!courseForm.name.trim() || !courseForm.lessons) return; addCourse(courseForm.name.trim(), courseForm.platform || 'Other', Number(courseForm.lessons), courseForm.color); setCourseForm({ name: '', platform: '', lessons: '', color: COLORS[0] }); setShowCourse(false); }}
            disabled={!courseForm.name.trim() || !courseForm.lessons}
            className="w-full py-3 rounded-xl text-white text-sm font-semibold bg-gradient-to-r from-[#006D62] to-[#4A9A8F] disabled:opacity-50 transition-all">
            Add Course
          </button>
        </div>
      </Modal>

      {/* Add Book Modal */}
      <Modal open={showBook} onClose={() => setShowBook(false)} title="Add Book">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Title</label>
            <input type="text" placeholder="e.g. Atomic Habits" value={bookForm.title} onChange={e => setBookForm(p => ({ ...p, title: e.target.value }))} autoFocus
              className="w-full border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#006D62] focus:ring-2 focus:ring-[#006D62]/10" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Author</label>
              <input type="text" placeholder="James Clear" value={bookForm.author} onChange={e => setBookForm(p => ({ ...p, author: e.target.value }))}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#006D62]" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Total Pages</label>
              <input type="number" placeholder="320" value={bookForm.pages} onChange={e => setBookForm(p => ({ ...p, pages: e.target.value }))}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#006D62]" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">Spine Color</label>
            <div className="flex gap-2">{COLORS.map(c => (
              <button key={c} onClick={() => setBookForm(p => ({ ...p, color: c }))}
                className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 ${bookForm.color === c ? 'border-[#121212] scale-110' : 'border-transparent'}`}
                style={{ backgroundColor: c }} />
            ))}</div>
          </div>
          <button
            onClick={() => { if (!bookForm.title.trim() || !bookForm.pages) return; addBook(bookForm.title.trim(), bookForm.author, Number(bookForm.pages), bookForm.color); setBookForm({ title: '', author: '', pages: '', color: COLORS[0] }); setShowBook(false); }}
            disabled={!bookForm.title.trim() || !bookForm.pages}
            className="w-full py-3 rounded-xl text-white text-sm font-semibold bg-gradient-to-r from-[#006D62] to-[#4A9A8F] disabled:opacity-50 transition-all">
            Add Book
          </button>
        </div>
      </Modal>
    </div>
  );
}
