import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

/** Site footer for public pages */
export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
      <div className="page-container py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="text-2xl font-bold gradient-text">
              InterviewAce
            </Link>
            <p className="mt-3 max-w-md text-sm text-slate-600 dark:text-slate-400">
              Your all-in-one platform for technical interview preparation. Practice questions,
              take quizzes, track progress, and ace your dream job interview.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white">Quick Links</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><Link to="/questions" className="hover:text-indigo-600 dark:hover:text-indigo-400">Questions</Link></li>
              <li><Link to="/quiz" className="hover:text-indigo-600 dark:hover:text-indigo-400">Quiz</Link></li>
              <li><Link to="/register" className="hover:text-indigo-600 dark:hover:text-indigo-400">Register</Link></li>
              <li><Link to="/login" className="hover:text-indigo-600 dark:hover:text-indigo-400">Login</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white">Categories</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>React</li>
              <li>Java</li>
              <li>JavaScript</li>
              <li>DBMS</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row dark:border-slate-700">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} InterviewAce. Built for BTech students.
          </p>
          <div className="flex gap-4 text-slate-500">
            <a href="#" aria-label="GitHub" className="hover:text-indigo-600"><FiGithub className="h-5 w-5" /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-indigo-600"><FiLinkedin className="h-5 w-5" /></a>
            <a href="#" aria-label="Email" className="hover:text-indigo-600"><FiMail className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
