import { Link } from 'react-router-dom';
import CatalogFilters from '../components/common/CatalogFilters';
import CatalogResults from '../components/common/CatalogResults';
import ExperienceCard from '../components/experience/ExperienceCard';
import PageHeading from '../components/layout/PageHeading';
import useCatalogFilters from '../hooks/useCatalogFilters';
import { useApp } from '../context/AppContext';

export default function Experiences() {
  const { params, update, reset } = useCatalogFilters();
  const { reports } = useApp();
  const companies = [...new Set(reports.map(report => report.companyName || report.company).filter(Boolean))].sort();
  const outcomes = [...new Set(reports.map(report => report.result).filter(Boolean))].sort();
  const search = params.get('q') ?? '';
  const company = companies.includes(params.get('company')) ? params.get('company') : '';
  const outcome = outcomes.includes(params.get('result')) ? params.get('result') : '';
  const query = search.trim().toLowerCase();
  const filtered = reports.filter(report => {
    const name = report.companyName || report.company;
    const keywords = [name, report.role, report.summary, report.prepAdvice, ...(report.topTopics || report.topics || [])];
    return (!company || name === company) && (!outcome || report.result === outcome) &&
      keywords.some(keyword => keyword?.toLowerCase().includes(query));
  });

  return (
    <main className="company-directory catalog-page">
      <PageHeading title="Interview experiences" description="Read candidate reports for an inside look at interview rounds, questions, and preparation advice.">
        <Link to="/submit" className="btn btn-primary">Share an experience <span aria-hidden="true">→</span></Link>
      </PageHeading>
      <CatalogFilters label="Search reports" search={search} placeholder="Company, role, or topic" onChange={update} fields={[
        { name: 'company', label: 'Company', value: company, options: companies, allLabel: 'All companies' },
        { name: 'result', label: 'Outcome', value: outcome, options: outcomes, allLabel: 'All outcomes' },
      ]} />
      <CatalogResults count={filtered.length} total={reports.length} label="reports" hasFilters={Boolean(search || company || outcome)} onReset={reset}>
        <ul className="directory-grid">
          {filtered.map(report => <li key={report.id}><ExperienceCard experience={report} /></li>)}
        </ul>
      </CatalogResults>
    </main>
  );
}
