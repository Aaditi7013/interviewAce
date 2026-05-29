/** MCQ option card for quiz */
export default function QuizCard({ option, index, selected, onSelect, disabled }) {
  const letters = ['A', 'B', 'C', 'D'];

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onSelect(index)}
      className={`flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition-all duration-200 ${
        selected
          ? 'border-indigo-500 bg-indigo-50 shadow-md dark:border-indigo-400 dark:bg-indigo-950/50'
          : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:hover:border-indigo-500 dark:hover:bg-slate-700/50'
      } ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-bold ${
          selected
            ? 'bg-indigo-600 text-white'
            : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
        }`}
      >
        {letters[index]}
      </span>
      <span className="text-slate-800 dark:text-slate-200">{option}</span>
    </button>
  );
}
