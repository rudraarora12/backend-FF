export default function QuestionCard({ question }) {
  return (
    <article className="catalog-question">
      <div>
        <p className="catalog-caption">{question.type} · {question.topic}</p>
        <h2>{question.title}</h2>
        <p className="catalog-description">{question.description}</p>
        <ul className="catalog-tags" aria-label="Companies">
          {(question.companies || []).map(company => <li key={company}>{company}</li>)}
        </ul>
      </div>
      <div className="catalog-question-action">
        <span className="catalog-chip" data-difficulty={question.difficulty}>{question.difficulty}</span>
        {question.leetcodeUrl && (
          <a href={question.leetcodeUrl} target="_blank" rel="noreferrer" className="directory-guide-link" aria-label={`Practice ${question.title}`}>
            Open practice <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}
