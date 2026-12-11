import CompanyGrid from '../components/company/CompanyGrid';
import PageHeading from '../components/layout/PageHeading';
import { companies } from '../data/companies';

export default function Companies() {
  return (
    <main className="company-directory">
      <PageHeading title="Explore companies" description="Find interview guides, common questions, and candidate reports for the companies on your shortlist.">
        <div className="directory-total">
          <strong>{companies.length}</strong>
          <span>Company guides</span>
        </div>
      </PageHeading>
      <CompanyGrid companies={companies} />
    </main>
  );
}
