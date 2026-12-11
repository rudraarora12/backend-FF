import { companies } from '../data/companies.js';
import { experiences } from '../data/experiences.js';
import { DEFAULT_CANDIDATES } from '../data/interviewers.js';
import { PREP_COMPANIES } from '../data/preparation.js';
import { questions } from '../data/questions.js';

export const catalog = {
  companies,
  experiences,
  mentors: DEFAULT_CANDIDATES,
  preparationCompanies: PREP_COMPANIES,
  questions,
};
