import { useState } from 'react';
import CatalogFilters from '../components/common/CatalogFilters';
import CatalogResults from '../components/common/CatalogResults';
import PageHeading from '../components/layout/PageHeading';
import InterviewerCard from '../components/connect/InterviewerCard';
import BookingModal from '../components/connect/BookingModal';
import useCatalogFilters from '../hooks/useCatalogFilters';
import { connectService } from '../services/connectService';

export default function InterviewConnect() {
  const [bookingCandidate, setBookingCandidate] = useState(null);
  const { params, update, reset } = useCatalogFilters();
  const candidates = connectService.getCandidates();
  const companies = [...new Set(candidates.map(candidate => candidate.company))].sort();
  const topics = [...new Set(candidates.flatMap(candidate => candidate.topics))].sort();
  const search = params.get('q') ?? '';
  const company = companies.includes(params.get('company')) ? params.get('company') : '';
  const topic = topics.includes(params.get('topic')) ? params.get('topic') : '';
  const filtered = connectService.filterCandidates({ company, topic, query: search });

  return (
    <main className="company-directory catalog-page">
      <PageHeading title="Interview Connect" description="Explore mentor profiles and try booking a 30-minute mock interview in the demo room." />
      <CatalogFilters label="Search mentors" search={search} placeholder="Name, company, role, or topic" onChange={update} fields={[
        { name: 'company', label: 'Company', value: company, options: companies, allLabel: 'All companies' },
        { name: 'topic', label: 'Topic', value: topic, options: topics, allLabel: 'All topics' },
      ]} />
      <CatalogResults count={filtered.length} total={candidates.length} label="mentors" hasFilters={Boolean(search || company || topic)} onReset={reset}>
        <ul className="directory-grid">
          {filtered.map(candidate => (
            <li key={candidate.id}><InterviewerCard candidate={candidate} onBook={() => setBookingCandidate(candidate)} /></li>
          ))}
        </ul>
      </CatalogResults>
      {bookingCandidate && <BookingModal candidate={bookingCandidate} onClose={() => setBookingCandidate(null)} />}
    </main>
  );
}
