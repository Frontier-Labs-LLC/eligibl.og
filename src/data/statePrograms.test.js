import STATE_FACTS, { US_STATES, getStateName } from './stateFacts';
import { getStatePrograms, getAllStatePrograms, STATE_COUNT } from './statePrograms';
import NC_PROGRAMS from './nc-programs';
import PROGRAMS from './programs';
import { matchPrograms } from '../lib/matchingEngine';
import { presentCatalogs, TARGET_PUBLIC_AGENCIES } from './stateCatalog';
import { buildStatePrograms } from './stateProgramBuilder';

const REQUIRED_FIELDS = [
  'id', 'name', 'fullName', 'category', 'level', 'state', 'status', 'description',
  'howToApply', 'applicationUrl', 'website', 'documentsNeeded', 'benefit', 'rules',
  'tags', 'relatedPrograms', 'lastVerified', 'sourceUrl',
];

test('the catalog covers all 50 states and the District of Columbia', () => {
  expect(STATE_COUNT).toBe(51);
  expect(US_STATES).toHaveLength(51);
  expect(US_STATES.map((s) => s.name)).toEqual([...US_STATES.map((s) => s.name)].sort((a, b) => a.localeCompare(b)));
  expect(getStateName('TX')).toBe('Texas');
  expect(getStateName('ZZ')).toBe('');
});

test('North Carolina keeps its hand-written catalog', () => {
  const programs = getStatePrograms('NC');
  const extras = programs.filter((program) => program.fromCatalog);
  if (extras.length === 0) {
    expect(programs).toBe(NC_PROGRAMS);
  } else {
    expect(programs.slice(0, NC_PROGRAMS.length)).toEqual(NC_PROGRAMS);
    expect(programs.slice(NC_PROGRAMS.length)).toEqual(extras);
  }
  expect(getStatePrograms('ZZ')).toEqual([]);
});

test('every other state has its six headline programs with complete records', () => {
  Object.keys(STATE_FACTS).filter((code) => code !== 'NC').forEach((code) => {
    const programs = getStatePrograms(code);
    const headlines = programs.filter((program) => !program.fromCatalog);
    expect(headlines).toHaveLength(6);
    expect(programs.slice(0, headlines.length)).toEqual(headlines);
    expect(headlines.map((p) => p.category).sort()).toEqual(
      ['cash', 'childcare', 'food', 'healthcare', 'healthcare', 'utilities'],
    );
    headlines.forEach((program) => {
      REQUIRED_FIELDS.forEach((field) => {
        expect(program).toHaveProperty(field);
      });
      expect(program.state).toBe(code);
      expect(program.level).toBe('state');
      expect(program.id).toMatch(new RegExp(`^${code.toLowerCase()}-`));
      expect(program.website).toMatch(/^https:\/\//);
      expect(program.applicationUrl).toMatch(/^https:\/\//);
      expect(program.documentsNeeded.length).toBeGreaterThan(2);
      expect(program.benefit.description.length).toBeGreaterThan(10);
      expect(program.rules.incomeLimitType).toBe('fpl_percent');
      expect(program.rules.incomeLimitPercent).toBeGreaterThan(0);
    });
  });
});

test('program ids are unique across federal and every state catalog', () => {
  const ids = [...PROGRAMS, ...getAllStatePrograms()].map((p) => p.id);
  expect(new Set(ids).size).toBe(ids.length);
  const headlines = getAllStatePrograms().filter((program) => !program.fromCatalog);
  expect(headlines.length).toBe(NC_PROGRAMS.length + 6 * 50);
});

test('non-expansion states never show adult Medicaid as likely', () => {
  const texasMedicaid = getStatePrograms('TX').find((p) => p.id === 'tx-medicaid');
  const coloradoMedicaid = getStatePrograms('CO').find((p) => p.id === 'co-medicaid');
  expect(texasMedicaid.rules.alwaysPossibly).toBe(true);
  expect(texasMedicaid.description).toMatch(/has not adopted full Medicaid expansion/);
  expect(coloradoMedicaid.rules.alwaysPossibly).toBe(false);
  expect(coloradoMedicaid.rules.incomeLimitPercent).toBe(138);
});

function texasProfile(overrides = {}) {
  return {
    residentState: 'TX',
    age: 34,
    citizenship: 'citizen',
    maritalStatus: 'single',
    householdSize: 3,
    hasChildren: true,
    numberOfChildren: 2,
    childrenAgeGroups: ['under5'],
    hasElderly: false,
    hasDisabled: false,
    hasPregnant: false,
    isNursing: false,
    employmentStatus: 'part_time',
    monthlyIncome: 1800,
    incomeSources: ['wages'],
    housingStatus: 'rent',
    monthlyRent: 900,
    rentStatus: 'current',
    hasUtilityTrouble: true,
    isVeteran: false,
    veteranDischarge: '',
    isStudent: false,
    studentEnrollment: '',
    hasHouseholdDisability: false,
    isBusinessOwner: false,
    currentBenefits: [],
    ...overrides,
  };
}

test('a Texas family is matched to Texas programs and never to another state', () => {
  const programs = [...PROGRAMS, ...getStatePrograms('TX'), ...getStatePrograms('NC')];
  const results = matchPrograms(texasProfile(), programs);
  const ids = results.map((r) => r.program.id);

  expect(ids).toEqual(expect.arrayContaining(['tx-snap', 'tx-chip', 'tx-liheap', 'tx-childcare']));
  expect(ids.some((id) => id.startsWith('nc-'))).toBe(false);
  expect(results.find((r) => r.program.id === 'tx-snap').confidence).toBe('likely');
  expect(results.find((r) => r.program.id === 'tx-childcare').confidence).toBe('possibly');
  // Texas has not expanded Medicaid: 81% FPL is above the parent limit.
  expect(results.find((r) => r.program.id === 'tx-medicaid')).toBeUndefined();
  // TANF limits are low; this family earns too much for the 60% FPL screen.
  expect(results.find((r) => r.program.id === 'tx-tanf')).toBeUndefined();

  const noIncome = matchPrograms(texasProfile({ monthlyIncome: 0, employmentStatus: 'unemployed', incomeSources: ['none'] }), programs);
  const tanf = noIncome.find((r) => r.program.id === 'tx-tanf');
  expect(tanf.confidence).toBe('possibly');
  expect(noIncome.find((r) => r.program.id === 'tx-medicaid').confidence).toBe('possibly');
});

test('state programs already received are hidden through benefitKey', () => {
  const programs = [...PROGRAMS, ...getStatePrograms('TX')];
  const results = matchPrograms(texasProfile({ currentBenefits: ['snap', 'chip'] }), programs);
  const ids = results.map((r) => r.program.id);
  expect(ids).not.toContain('tx-snap');
  expect(ids).not.toContain('tx-chip');
  expect(ids).not.toContain('snap');
  expect(ids).toContain('tx-liheap');
});

const wyCatalog = {
  stateCode: 'WY',
  stateName: 'Wyoming',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'wy-cheyenne-housing',
      name: 'City of Cheyenne Housing and Community Development',
      scope: 'city',
      city: 'Cheyenne',
      website: 'https://www.cheyennecity.org/Housing-and-Community-Development',
      phone: '307-637-6281',
    },
  ],
  programs: [
    {
      id: 'wy-cheyenne-emergency-housing',
      name: 'Cheyenne emergency housing help',
      scope: 'city',
      city: 'Cheyenne',
      category: 'housing',
      agencyId: 'wy-cheyenne-housing',
      summary: 'City help when a Cheyenne household is behind on rent or needs a place to stay.',
      whoMayQualify: ['Lives in Cheyenne', 'Low income', 'At risk of losing housing'],
      applyUrl: 'https://www.cheyennecity.org/Housing-and-Community-Development',
      phone: '307-637-6281',
    },
    {
      id: 'wy-snap',
      name: 'Duplicate of the headline SNAP id',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'wy-cheyenne-housing',
      summary: 'This row repeats a headline id and must not be appended.',
      whoMayQualify: ['Anyone'],
      applyUrl: 'https://dfs.wyo.gov/assistance-programs/food-assistance/',
      phone: '307-777-7564',
    },
    {
      name: 'Missing id',
      scope: 'city',
      city: 'Cheyenne',
      category: 'housing',
      agencyId: 'wy-cheyenne-housing',
      summary: 'Dropped because it has no id.',
      whoMayQualify: [],
      applyUrl: 'https://www.cheyennecity.org',
      phone: '307-637-6281',
    },
  ],
};

function wyomingResident(overrides = {}) {
  return {
    residentState: 'WY',
    age: 41,
    citizenship: 'citizen',
    householdSize: 2,
    hasChildren: false,
    hasElderly: false,
    hasDisabled: false,
    hasPregnant: false,
    isNursing: false,
    employmentStatus: 'part_time',
    monthlyIncome: 9000,
    incomeSources: ['wages'],
    housingStatus: 'rent',
    isVeteran: false,
    isStudent: false,
    hasHouseholdDisability: false,
    isBusinessOwner: false,
    currentBenefits: [],
    ...overrides,
  };
}

test('catalogs target the public agencies from the owner request', () => {
  expect(TARGET_PUBLIC_AGENCIES.map((agency) => `${agency.scope}:${agency.role}`)).toEqual([
    'state:Medicaid',
    'state:SNAP',
    'state:TANF',
    'state:LIHEAP',
    'state:child care lead agency',
    'city:human-services department',
    'city:housing department',
  ]);
});

test('a fixture catalog adds a city program, and a state with no catalog keeps headlines', () => {
  expect(presentCatalogs.map((catalog) => String(catalog.stateCode).toUpperCase()).sort())
    .toEqual(Object.keys(STATE_FACTS).sort());

  const barePrograms = getStatePrograms('WY', { catalogs: [] });
  expect(barePrograms).toHaveLength(6);
  expect(barePrograms.map((program) => program.id)).toEqual(buildStatePrograms('WY').map((program) => program.id));
  expect(barePrograms.some((program) => program.id === 'wy-cheyenne-emergency-housing')).toBe(false);

  const withCity = getStatePrograms('WY', { catalogs: [wyCatalog] });
  expect(withCity).toHaveLength(7);
  expect(withCity.slice(0, 6).map((program) => program.id)).toEqual(buildStatePrograms('WY').map((program) => program.id));
  expect(withCity.filter((program) => program.id === 'wy-snap')).toHaveLength(1);
  expect(withCity.find((program) => program.id === 'wy-snap').fromCatalog).toBeUndefined();

  const sameName = getStatePrograms('WY', {
    catalogs: [{
      ...wyCatalog,
      programs: [{
        ...wyCatalog.programs[0],
        id: 'wy-power-again',
        name: buildStatePrograms('WY').find((program) => program.category === 'cash').name,
        scope: 'state',
        city: null,
        category: 'cash',
      }],
    }],
  });
  expect(sameName.map((program) => program.id)).toEqual(buildStatePrograms('WY').map((program) => program.id));

  const cityProgram = withCity[6];
  expect(cityProgram.id).toBe('wy-cheyenne-emergency-housing');
  expect(cityProgram.level).toBe('city');
  expect(cityProgram.city).toBe('Cheyenne');
  expect(cityProgram.state).toBe('WY');
  expect(cityProgram.category).toBe('housing');
  expect(cityProgram.agencyName).toBe('City of Cheyenne Housing and Community Development');
  expect(cityProgram.rules.incomeLimitType).toBe('unspecified');
  expect(cityProgram.rules.alwaysPossibly).toBe(true);
  expect(cityProgram.description).toMatch(/screening for Cheyenne \(Wyoming\), not a decision/i);
  expect(cityProgram.description).not.toMatch(/you are eligible/i);
  expect(cityProgram.howToApply).toMatch(/Eligibl only screens/);

  const wyResults = matchPrograms(wyomingResident(), [...PROGRAMS, ...withCity]);
  const cityMatch = wyResults.find((result) => result.program.id === 'wy-cheyenne-emergency-housing');
  expect(cityMatch).toBeTruthy();
  expect(cityMatch.confidence).toBe('possibly');

  const otherState = matchPrograms(wyomingResident({ residentState: 'TX' }), [...PROGRAMS, ...withCity]);
  expect(otherState.map((result) => result.program.id)).not.toContain('wy-cheyenne-emergency-housing');

  const ncCatalog = {
    ...wyCatalog,
    stateCode: 'NC',
    stateName: 'North Carolina',
    programs: [{
      ...wyCatalog.programs[0],
      id: 'nc-charlotte-emergency-housing',
      name: 'Charlotte emergency housing help',
      city: 'Charlotte',
    }],
  };
  const ncPrograms = getStatePrograms('NC', { catalogs: [ncCatalog] });
  expect(ncPrograms.slice(0, NC_PROGRAMS.length)).toEqual(NC_PROGRAMS);
  expect(ncPrograms).toHaveLength(NC_PROGRAMS.length + 1);
  expect(ncPrograms[ncPrograms.length - 1].city).toBe('Charlotte');
  expect(ncPrograms[ncPrograms.length - 1].state).toBe('NC');
  expect(getStatePrograms('NC', { catalogs: [] })).toBe(NC_PROGRAMS);
});
