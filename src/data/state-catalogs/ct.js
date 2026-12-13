/**
 * Connecticut benefit screening catalog.
 * Drafted 2026-12-13 from official agency pages.
 * This is a screening draft, not an eligibility decision.
 */

const catalog = {
  stateCode: 'CT',
  stateName: 'Connecticut',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'ct-dss',
      name: 'Connecticut Department of Social Services',
      scope: 'state',
      city: null,
      website: 'https://portal.ct.gov/dss',
      phone: '1-855-626-6632',
    },
    {
      id: 'ct-access-health',
      name: 'Access Health CT',
      scope: 'state',
      city: null,
      website: 'https://www.accesshealthct.com',
      phone: '1-855-805-4325',
    },
    {
      id: 'ct-oec',
      name: 'Connecticut Office of Early Childhood',
      scope: 'state',
      city: null,
      website: 'https://www.ctoec.org',
      phone: '860-500-4412',
    },
    {
      id: 'ct-bridgeport-hss',
      name: 'Bridgeport Department of Health and Social Services',
      scope: 'city',
      city: 'Bridgeport',
      website: 'https://www.bridgeportct.gov/government/departments/health-social-services',
      phone: '203-576-7680',
    },
    {
      id: 'ct-new-haven-csa',
      name: 'New Haven Community Services Administration',
      scope: 'city',
      city: 'New Haven',
      website: 'https://www.newhavenct.gov/government/departments-divisions/community-services-administration',
      phone: '203-946-7907',
    },
    {
      id: 'ct-hartford-hhs',
      name: 'Hartford Department of Health and Human Services',
      scope: 'city',
      city: 'Hartford',
      website: 'https://www.hartfordct.gov/Government/Departments/HHS',
      phone: '860-757-4700',
    },
    {
      id: 'ct-stamford-hhs',
      name: 'Stamford Department of Health and Human Services',
      scope: 'city',
      city: 'Stamford',
      website: 'https://www.stamfordct.gov/government/public-safety-health-welfare/health-human-services/about',
      phone: '203-977-4399',
    },
  ],
  programs: [
    {
      id: 'ct-husky-medicaid',
      name: 'HUSKY Health (Medicaid)',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'ct-dss',
      summary:
        'HUSKY Health is Connecticut Medicaid, administered by the Department of Social Services. HUSKY A covers children under 19, parents and caretaker relatives, and pregnant people. HUSKY D covers adults ages 19 through 64. HUSKY C covers adults 65 and older and people with disabilities, including many who need long-term care. HUSKY A and HUSKY D applications start at Access Health CT. HUSKY C applications start at ConneCT (https://connect.ct.gov). This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Connecticut children under 19, parents or caretaker relatives of a child under 19, and pregnant people, within the HUSKY A income guidelines DSS publishes',
        'Adults ages 19 through 64, within the HUSKY D income guidelines',
        'Adults 65 and older, and people with disabilities, within HUSKY C income and asset rules',
        'Some children and pregnant people who do not qualify for federal Medicaid because of immigration status may be screened for state-funded HUSKY coverage',
      ],
      applyUrl: 'https://www.accesshealthct.com',
      phone: '1-855-805-4325',
    },
    {
      id: 'ct-husky-b',
      name: 'HUSKY B (Children\'s Health Insurance Program)',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'ct-dss',
      summary:
        'HUSKY B is Connecticut\'s Children\'s Health Insurance Program (CHIP). It offers free or low-cost coverage for uninsured children under 19 who do not qualify for HUSKY A because of income. DSS publishes a range of about 202% to 323% of the federal poverty level, with a no-premium band and a band that charges a monthly premium. Copays may apply. HUSKY B also includes prenatal coverage for pregnant people who do not qualify for Medicaid because of immigration status. Apply through Access Health CT. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Uninsured children under 19 living in Connecticut who are over the HUSKY A income limit and within the HUSKY B income range DSS publishes',
        'Pregnant people who do not qualify for Medicaid because of immigration status, for HUSKY B prenatal coverage',
      ],
      applyUrl: 'https://www.accesshealthct.com',
      phone: '1-855-805-4325',
    },
    {
      id: 'ct-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'ct-dss',
      summary:
        'SNAP is Connecticut\'s food assistance program. Households that DSS approves receive an EBT card to buy groceries. Most households must be within the gross monthly income limit DSS publishes; a household with a person age 60 or older, or with a disability, may be screened above that gross limit. Households with very little money, housing costs higher than their income, or migrant or seasonal farmworkers may be screened for a decision within 7 days. Apply online, by mail, or at a DSS resource center. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'People living in Connecticut who buy and prepare food together and are within the SNAP income limits DSS publishes',
        'Households with a member age 60 or older, or with a disability, who may qualify above the usual gross income limit',
        'Households with very low income and resources, housing and utility costs higher than their income, or migrant or seasonal farm work, who may be screened for emergency SNAP',
      ],
      applyUrl: 'https://connect.ct.gov',
      phone: '1-855-626-6632',
    },
    {
      id: 'ct-tfa',
      name: 'Temporary Family Assistance (TFA)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'ct-dss',
      summary:
        'Temporary Family Assistance (TFA) is Connecticut\'s Temporary Assistance for Needy Families (TANF) cash program. It provides monthly cash and employment services to help families pay for basic needs. Adults who are able to work must take part in Jobs First Employment Services. Connecticut applies a time limit and income and asset rules. Apply through ConneCT, by mail on the W-1E, or at a DSS resource center. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Connecticut families with a dependent child under 18',
        'Families with an 18-year-old child who is a full-time high school student or in an equivalent vocational or technical program',
        'Pregnant women living in Connecticut',
        'Households in which the child lives with a related adult or an adult who has filed for legal guardianship, and income and assets are under the TFA limits DSS publishes',
      ],
      applyUrl: 'https://connect.ct.gov',
      phone: '1-855-626-6632',
    },
    {
      id: 'ct-ceap',
      name: 'Connecticut Energy Assistance Program (CEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'ct-dss',
      summary:
        'The Connecticut Energy Assistance Program (CEAP) is Connecticut\'s Low Income Home Energy Assistance Program (LIHEAP). It helps pay home heating costs for the heating season. The Department of Social Services runs it with local Community Action Agencies, and payments usually go to the utility or fuel vendor. Apply online or through the local Community Action Agency. There is no single statewide CEAP phone on the state application page. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Connecticut residents who pay for home heat, or whose heat is included in the rent',
        'Households with annual income at or below 60% of state median income',
        'Households in which someone receives SNAP, TFA, SSI, a qualifying means-tested veterans benefit, or another qualifying Department of Social Services benefit',
      ],
      applyUrl: 'https://portal.ct.gov/heatinghelp/applyonline',
      phone: null,
    },
    {
      id: 'ct-care-4-kids',
      name: 'Care 4 Kids',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'ct-oec',
      summary:
        'Care 4 Kids is the child care subsidy run by the Connecticut Office of Early Childhood. It helps low- to moderate-income families pay for child care while a parent works or is in an approved education or training activity. Families apply and send documents through the Care 4 Kids parent portal. A parent-provider agreement is required before a child care certificate can be issued. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Families living in Connecticut',
        'Parents who are working or participating in a Jobs First training or education activity',
        'Families with a child under 13, or under 19 if the child has special needs',
        'Families whose income is within the Care 4 Kids guidelines the Office of Early Childhood publishes',
      ],
      applyUrl: 'https://portal.ct.gov/oec/care4kids',
      phone: '1-888-214-5437',
    },
    {
      id: 'ct-bridgeport-housing-hardship',
      name: 'Bridgeport Relocation and Housing Hardship Program',
      scope: 'city',
      city: 'Bridgeport',
      category: 'housing',
      agencyId: 'ct-bridgeport-hss',
      summary:
        'The City of Bridgeport publishes a Relocation and Housing Hardship Program through its Health and Social Services department for residents who have an eviction notice or a hardship that may lead to eviction. The same department describes housing stability support as one-time emergency rental and utility assistance, and relocation help when a home has been deemed unfit to live in. The city says to call 203-576-7680 to ask how to request help. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Bridgeport residents who have received an eviction notice or are facing a hardship that may lead to eviction',
        'Bridgeport residents whose home has been deemed unsuitable to live in',
        'Bridgeport residents the department screens for its one-time emergency rental assistance',
      ],
      applyUrl: 'https://www.bridgeportct.gov/government/departments/housing-code/housing-resources',
      phone: '203-576-7680',
    },
  ],
};

export default catalog;
