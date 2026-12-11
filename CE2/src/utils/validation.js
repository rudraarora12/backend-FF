export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function text(value, label, limit, required = false) {
  if (value == null && !required) return '';
  if (typeof value !== 'string' || value.length > limit || (required && !value.trim())) {
    throw new HttpError(400, `${label} must be ${required ? 'between 1 and' : 'at most'} ${limit} characters.`);
  }
  return value.trim();
}

export function integer(value, label, min, max) {
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new HttpError(400, `${label} must be an integer between ${min} and ${max}.`);
  }
  return value;
}

export function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function experienceInput(body) {
  const companyName = text(body.company, 'Company', 100, true);
  const companySlug = slugify(companyName);
  if (!companySlug) throw new HttpError(400, 'Enter a company name with letters or numbers.');
  if (!Array.isArray(body.rounds) || body.rounds.length < 1 || body.rounds.length > 12) {
    throw new HttpError(400, 'Include between 1 and 12 interview rounds.');
  }

  const rounds = body.rounds.map((round, index) => {
    if (!round || typeof round !== 'object') throw new HttpError(400, 'Invalid interview round.');
    return {
      type: text(round.type, `Round ${index + 1} name`, 120, true),
      duration: text(round.duration, 'Duration', 60),
      difficulty: text(round.difficulty, 'Round difficulty', 30),
      questions: text(round.questions, 'Round questions', 2000),
      topics: text(round.topics, 'Round topics', 600),
    };
  });
  const collect = field => [...new Set(rounds.flatMap(round => round[field]
    .split(/[,;\n]+/).map(item => item.trim()).filter(Boolean)))];
  const result = text(body.result, 'Result', 30, true);
  if (!['Selected', 'Rejected', 'On Hold'].includes(result)) throw new HttpError(400, 'Choose a valid interview result.');
  const prepAdvice = text(body.prepAdvice, 'Preparation advice', 3000);

  return {
    company: companyName,
    companyName,
    companySlug,
    role: text(body.role, 'Role', 120, true),
    year: integer(body.year, 'Interview year', 1900, 2100),
    difficulty: integer(body.difficulty, 'Difficulty', 1, 5),
    channel: text(body.channel, 'Channel', 100),
    location: text(body.location, 'Location', 120),
    ctc: text(body.ctc, 'Compensation', 100),
    anonymous: body.anonymous === true,
    rounds,
    result,
    prepAdvice,
    topics: collect('topics'),
    questions: collect('questions'),
  };
}
