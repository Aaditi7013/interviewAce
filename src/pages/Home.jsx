import { Link } from 'react-router-dom';
import {
  FiBookOpen,
  FiClipboard,
  FiTrendingUp,
  FiFileText,
  FiBookmark,
  FiFilter,
  FiUsers,
  FiStar,
} from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';

const features = [
  { icon: FiBookOpen, title: 'Practice Questions', desc: '185+ curated technical Q&A across 6 categories.' },
  { icon: FiClipboard, title: 'Mock Quiz', desc: 'Timed MCQ quizzes with instant scoring and feedback.' },
  { icon: FiTrendingUp, title: 'Progress Tracking', desc: 'Track practiced questions and quiz performance.' },
  { icon: FiFileText, title: 'Notes', desc: 'Sticky-note style notes with auto-save.' },
  { icon: FiBookmark, title: 'Favorites', desc: 'Bookmark important questions for quick revision.' },
  { icon: FiFilter, title: 'Difficulty Filtering', desc: 'Filter by Easy, Medium, or Hard difficulty.' },
];

const categories = ['React', 'Java', 'JavaScript', 'DBMS', 'HTML/CSS', 'Aptitude'];

const stats = [
  { value: '185+', label: 'Interview Questions' },
  { value: '45', label: 'Quiz MCQs' },
  { value: '6', label: 'Categories' },
  { value: '10K+', label: 'Students Helped' },
];

const testimonials = [
  { name: 'Priya Sharma', role: 'CSE, IIT Delhi', text: 'InterviewAce helped me crack my Amazon interview. The React questions were spot on!', rating: 5 },
  { name: 'Rahul Verma', role: 'IT, NIT Trichy', text: 'The mock quiz timer feature prepared me for real interview pressure. Highly recommended!', rating: 5 },
  { name: 'Ananya Patel', role: 'CSE, VIT', text: 'Love the dark mode and bookmark feature. I revised favorites before every interview.', rating: 5 },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <HeroSection />

      {/* Categories */}
      <section className="py-16">
        <div className="page-container">
          <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white">
            Explore <span className="gradient-text">Categories</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600 dark:text-slate-400">
            Comprehensive coverage of topics asked in technical interviews
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat}
                to="/questions"
                className="glass-card group p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="text-lg font-semibold text-slate-800 group-hover:text-indigo-600 dark:text-slate-200 dark:group-hover:text-indigo-400">
                  {cat}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gradient-to-b from-indigo-50/50 to-transparent py-16 dark:from-indigo-950/20">
        <div className="page-container">
          <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white">
            Powerful <span className="gradient-text">Features</span>
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="glass-card group p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 p-3 text-white transition-transform group-hover:scale-110">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="page-container">
          <div className="glass-card grid gap-8 p-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-4xl font-bold gradient-text">{s.value}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="page-container">
          <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white">
            Student <span className="gradient-text">Testimonials</span>
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="glass-card p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <FiStar key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm italic text-slate-600 dark:text-slate-400">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                    <FiUsers className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="page-container">
          <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-600 p-10 text-center text-white shadow-2xl shadow-indigo-500/30">
            <h2 className="text-3xl font-bold">Ready to Ace Your Interview?</h2>
            <p className="mx-auto mt-3 max-w-xl opacity-90">
              Join thousands of BTech students preparing smarter with InterviewAce.
            </p>
            <Link to="/register" className="mt-6 inline-flex rounded-xl bg-white px-8 py-3 font-semibold text-indigo-700 shadow-lg transition-transform hover:-translate-y-0.5">
              Get Started Free
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
