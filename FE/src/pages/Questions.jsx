import CatalogFilters from '../components/common/CatalogFilters';
import CatalogResults from '../components/common/CatalogResults';
import PageHeading from '../components/layout/PageHeading';
import QuestionCard from '../components/questions/QuestionCard';
import useCatalogFilters from '../hooks/useCatalogFilters';
import { questions } from '../data/questions';

const types = [...new Set(questions.map(question => question.type))].sort();
const difficulties = ['Easy', 'Medium', 'Hard'];

export default function Questions() {
  const { params, update, reset } = useCatalogFilters();
  const search = params.get('q') ?? '';
  const type = types.includes(params.get('type')) ? params.get('type') : '';
  const difficulty = difficulties.includes(params.get('difficulty')) ? params.get('difficulty') : '';
  const query = search.trim().toLowerCase();
  const filtered = questions.filter(question => {
    const fields = [question.title, question.topic, ...(question.companies || [])];
    return (!type || question.type === type) && (!difficulty || question.difficulty === difficulty) &&
      fields.some(field => field.toLowerCase().includes(query));
  }).sort((a, b) => (b.frequency ?? 0) - (a.frequency ?? 0));

  return (
    <main className="company-directory catalog-page">
      <PageHeading title="Question bank" description="Find practice questions by company, topic, or difficulty and open the matching exercise." />
      <CatalogFilters label="Search questions" search={search} placeholder="Question, topic, or company" onChange={update} fields={[
        { name: 'type', label: 'Question type', value: type, options: types, allLabel: 'All types' },
        { name: 'difficulty', label: 'Difficulty', value: difficulty, options: difficulties, allLabel: 'All difficulties' },
      ]} />
      <CatalogResults count={filtered.length} total={questions.length} label="questions" hasFilters={Boolean(search || type || difficulty)} onReset={reset}>
        <ul className="catalog-question-list">
          {filtered.map(question => <li key={question.id}><QuestionCard question={question} /></li>)}
        </ul>
      </CatalogResults>
    </main>
  );
}
