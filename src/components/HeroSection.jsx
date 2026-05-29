import { Link } from 'react-router-dom';
import { FiArrowRight, FiCode, FiLayers, FiZap } from 'react-icons/fi';

/** Landing page hero */
export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950" />
      <div className="absolute -right-20 top-20 h-72 w-72 rounded-full bg-purple-400/20 blur-3xl" />
      <div className="absolute -left-20 bottom-20 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />

      <div className="page-container">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="animate-fade-in">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
              <FiZap className="h-4 w-4" /> Final Year BTech Interview Prep
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Master Technical Interviews with{' '}
              <span className="gradient-text">Confidence</span>
            </h1>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-400">
              Practice 185+ curated interview questions, take timed mock quizzes, track your
              progress, and organize notes — all in one beautiful platform designed for students.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/register" className="btn-primary">
                Start Practice <FiArrowRight />
              </Link>
              <Link to="/questions" className="btn-secondary">
                Explore Questions
              </Link>
            </div>
          </div>

          <div className="relative animate-fade-in">
            <div className="glass-card p-8">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: FiCode, label: 'React & JS', count: '80+', color: 'from-blue-500 to-cyan-500' },
                  { icon: FiLayers, label: 'Java & DBMS', count: '70+', color: 'from-indigo-500 to-purple-500' },
                  { icon: FiZap, label: 'Quizzes', count: '45', color: 'from-amber-500 to-orange-500' },
                  { icon: FiArrowRight, label: 'Categories', count: '6', color: 'from-emerald-500 to-teal-500' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-slate-100 bg-white/50 p-5 transition-transform hover:scale-105 dark:border-slate-700 dark:bg-slate-800/50"
                  >
                    <div className={`mb-3 inline-flex rounded-xl bg-gradient-to-br ${item.color} p-3 text-white`}>
                      <item.icon className="h-6 w-6" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">{item.count}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
