export default function QuizQuestion({ question, step, total, onChoose, onPrevious }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow num">
          Question {step + 1} / {total}
        </p>
        {step > 0 ? (
          <button type="button" className="nav-link" onClick={onPrevious}>
            Précédent
          </button>
        ) : (
          <span className="text-[11px] uppercase tracking-[0.12em] text-ash">≈ 2 min</span>
        )}
      </div>

      <h3 className="h-md mt-5 max-w-[420px]">{question.q}</h3>

      <ul className="mt-8">
        {question.options.map((option, index) => (
          <li key={option.profile}>
            <button
              type="button"
              onClick={() => onChoose(option.profile)}
              className="group flex w-full items-baseline gap-4 border-t border-bone/10 py-4 text-left transition-colors last:border-b hover:border-iris/40"
            >
              <span className="num text-[11px] tracking-[0.12em] text-ash transition-colors group-hover:text-iris">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-[16px] font-extralight leading-snug text-mist transition-colors group-hover:text-bone">
                {option.label}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-[11px] uppercase tracking-[0.12em] text-ash">
        Résultat conservé localement dans le navigateur
      </p>
    </div>
  );
}
