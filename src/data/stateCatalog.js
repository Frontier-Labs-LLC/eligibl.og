/**
 * State and city catalog loader.
 *
 * A catalog file at src/data/state-catalogs/<lowercase-code>.js default-exports:
 *
 *   {
 *     stateCode: 'AL',
 *     stateName: 'Alabama',
 *     drafted: '2026-12-13',
 *     agencies: [{ id, name, scope: 'state'|'city', city: null|string, website, phone }],
 *     programs: [{
 *       id, name,
 *       scope: 'state'|'city',
 *       city: null|string,
 *       category: 'healthcare'|'food'|'cash'|'childcare'|'utilities'|'housing',
 *       agencyId, summary,
 *       whoMayQualify: [string],
 *       applyUrl, phone
 *     }]
 *   }
 *
 * Only files that exist in this worktree are imported below. A missing file is
 * left out of `presentCatalogs`. That state keeps the six headline programs
 * from stateProgramBuilder.js. North Carolina also keeps nc-programs.js.
 * Do not add an import for a file that is not in this worktree — a missing
 * module fails the build.
 *
 * Sibling branches that add one state are named cursor/state-catalog-<code>-0cfe.
 * When that file lands here, add one static import and one array entry.
 *
 * No Vector Labs eligibility-plan document was found in this repo, in
 * /cursor/stores/user, in the Frontier-Labs-LLC GitHub org, or on the public
 * web. Vector-Law is a PDF survey app. The user store's Vector Labs notes are
 * a SOC 2 intake. Catalogs still name the public agencies the owner asked
 * this pass to target (`TARGET_PUBLIC_AGENCIES`). This check is a screening,
 * not a decision: catalog rows are appended for the resident's state, including
 * city programs, and the matcher does not treat them as an approval.
 */

// import alCatalog from './state-catalogs/al';

/** Catalog objects present in this worktree. Empty until a state file is imported. */
export const presentCatalogs = [
  // alCatalog,
];

/**
 * Agencies a state catalog is expected to name. This list is the owner's
 * targeting request. It is not copied from a plan document.
 */
export const TARGET_PUBLIC_AGENCIES = [
  { scope: 'state', role: 'Medicaid' },
  { scope: 'state', role: 'SNAP' },
  { scope: 'state', role: 'TANF' },
  { scope: 'state', role: 'LIHEAP' },
  { scope: 'state', role: 'child care lead agency' },
  { scope: 'city', role: 'human-services department' },
  { scope: 'city', role: 'housing department' },
];

const SCREENING_RULES = {
  citizenshipRequired: 'any',
  ageMin: null,
  ageMax: null,
  requiresChildren: false,
  requiresElderly: false,
  requiresDisabled: false,
  requiresPregnant: false,
  requiresVeteran: false,
  studentExclusion: false,
  requiresStudent: false,
  statesExcluded: [],
  // The catalog schema has no numeric income limit. Do not invent one, and
  // do not tell the resident there is no limit.
  incomeLimitType: 'unspecified',
  alwaysPossibly: true,
  note: 'Screening only. The administering agency decides who qualifies.',
};

function stateCodeOf(catalog) {
  return String(catalog && catalog.stateCode ? catalog.stateCode : '').trim().toUpperCase();
}

function screeningCopy(program, agency, stateName) {
  const agencyName = agency && agency.name ? agency.name : 'the administering agency';
  const who = Array.isArray(program.whoMayQualify)
    ? program.whoMayQualify.map((line) => String(line).trim()).filter(Boolean)
    : [];
  const whoText = who.length
    ? ` People this program may serve: ${who.join('; ')}.`
    : '';
  const summary = program.summary ? String(program.summary).trim() : '';
  const place = program.scope === 'city' && program.city
    ? `${program.city} (${stateName})`
    : stateName;
  const description = `${summary}${whoText} This is a screening for ${place}, not a decision. ${agencyName} decides who qualifies.`
    .replace(/\s+/g, ' ')
    .trim();

  const phone = program.phone || (agency && agency.phone) || null;
  const applyUrl = program.applyUrl || (agency && agency.website) || '';
  const howToApply = [
    `Contact ${agencyName}`,
    program.city ? `in ${program.city}` : null,
    applyUrl ? `at ${applyUrl}` : null,
    phone ? `or call ${phone}` : null,
  ].filter(Boolean).join(' ') + '. Eligibl only screens. The agency decides.';

  return { agencyName, description, howToApply, phone, applyUrl, who };
}

/**
 * Turn one catalog program into the record shape the matcher and results
 * page already use. City programs stay tied to the state so they can show
 * without a city question.
 */
export function toScreeningProgram(catalog, program) {
  const stateCode = stateCodeOf(catalog);
  const stateName = (catalog && catalog.stateName) || stateCode;
  const agencies = Array.isArray(catalog && catalog.agencies) ? catalog.agencies : [];
  const agency = agencies.find((item) => item && item.id === program.agencyId) || null;
  const copy = screeningCopy(program, agency, stateName);
  const city = program.scope === 'city' ? (program.city || null) : null;
  const website = (agency && agency.website) || program.applyUrl || '';

  return {
    id: program.id,
    name: program.name,
    fullName: city
      ? `${program.name} — ${city}${agency && agency.name ? `, ${agency.name}` : ''}`
      : `${program.name}${agency && agency.name ? ` — ${agency.name}` : ''}`,
    category: program.category,
    level: program.scope === 'city' ? 'city' : 'state',
    scope: program.scope === 'city' ? 'city' : 'state',
    state: stateCode,
    city,
    status: 'active',
    fromCatalog: true,
    agencyId: program.agencyId || null,
    agencyName: agency && agency.name ? agency.name : null,
    description: copy.description,
    howToApply: copy.howToApply,
    applicationUrl: copy.applyUrl,
    website,
    phone: copy.phone,
    documentsNeeded: [
      'The agency decides which documents to bring. This screening does not collect them.',
    ],
    benefit: {
      type: 'agency_screening',
      description: 'Help from the agency. The office decides the amount',
      amountNote: 'The administering agency decides whether this fits and what it pays. This check does not.',
    },
    rules: { ...SCREENING_RULES },
    tags: [program.category, stateCode, city, 'screening'].filter(Boolean),
    relatedPrograms: [],
    lastVerified: (catalog && catalog.drafted) || '',
    sourceUrl: website,
  };
}

/**
 * Screening records for one state, in catalog order, after dropping rows
 * that repeat a headline id or omit an id or name.
 */
export function screeningProgramsFromCatalogs(stateCode, catalogs, headlines = []) {
  const code = String(stateCode || '').trim().toUpperCase();
  if (!code || !Array.isArray(catalogs)) return [];
  const taken = new Set((headlines || []).map((program) => program.id));
  const extras = [];

  catalogs.forEach((catalog) => {
    if (!catalog || stateCodeOf(catalog) !== code || !Array.isArray(catalog.programs)) return;
    catalog.programs.forEach((program) => {
      if (!program || !program.id || !program.name) return;
      if (taken.has(program.id)) return;
      taken.add(program.id);
      extras.push(toScreeningProgram(catalog, program));
    });
  });

  return extras;
}
