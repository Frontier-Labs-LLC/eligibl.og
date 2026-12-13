/**
 * New Jersey screening catalog. Drafted 2026-12-13.
 * Names, phones, and apply links are taken from the agencies that publish them.
 * A match here is a screening draft, not an eligibility decision.
 *
 * Newark, Jersey City, Paterson, and Elizabeth are agencies only.
 * None of those cities publishes a current resident application for a
 * healthcare, food, cash, childcare, utilities, or housing benefit.
 */

const NJ_CATALOG = {
  stateCode: 'NJ',
  stateName: 'New Jersey',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'nj-dmahs',
      name: 'New Jersey Division of Medical Assistance and Health Services',
      scope: 'state',
      city: null,
      website: 'https://www.nj.gov/humanservices/dmahs/',
      phone: '1-800-356-1561',
    },
    {
      id: 'nj-dfd',
      name: 'New Jersey Division of Family Development',
      scope: 'state',
      city: null,
      website: 'https://www.nj.gov/humanservices/dfd/',
      phone: '1-800-792-9773',
    },
    {
      id: 'nj-dca',
      name: 'New Jersey Department of Community Affairs',
      scope: 'state',
      city: null,
      website: 'https://www.nj.gov/dca/',
      phone: '1-800-510-3102',
    },
    {
      id: 'newark-health',
      name: 'Newark Department of Health and Community Wellness',
      scope: 'city',
      city: 'Newark',
      website: 'https://www.newarknj.gov/169/Health-Community-Wellness',
      phone: '973-733-7600',
    },
    {
      id: 'jersey-city-hhs',
      name: 'Jersey City Department of Health and Human Services',
      scope: 'city',
      city: 'Jersey City',
      website: 'https://www.jerseycitynj.gov/CityHall/health',
      phone: '201-547-6800',
    },
    {
      id: 'paterson-health',
      name: 'Paterson Division of Health',
      scope: 'city',
      city: 'Paterson',
      website: 'https://www.patersonnjhealth.gov/',
      phone: '973-321-1277',
    },
    {
      id: 'elizabeth-hhs',
      name: 'Elizabeth Department of Health and Human Services',
      scope: 'city',
      city: 'Elizabeth',
      website: 'https://www.elizabethnj.org/546/Health-and-Human-Services',
      phone: '908-820-4049',
    },
  ],
  programs: [
    {
      id: 'nj-familycare-medicaid',
      name: 'NJ FamilyCare (Medicaid)',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'nj-dmahs',
      summary:
        'NJ FamilyCare is New Jersey\'s public health coverage. It includes Medicaid, Medicaid expansion, and CHIP. This entry is the Medicaid screening track. NJ FamilyCare publishes these income levels: adults age 19 through 64 up to 138% of the federal poverty level ($1,836 a month for one person and $2,489 a month for a couple), and pregnant people up to 205% ($5,638 a month for a family of four). Many non-citizen adults are screened only after five years as a lawful permanent resident. Lawfully present pregnant people, and lawfully present people age 19 or 20, are screened without that five-year wait. People age 65 or older, people who are blind or disabled, people who need long-term care, and adults who already have Medicare use a separate NJ FamilyCare path. The state says new Medicaid eligibility requirements take effect January 1, 2027, and an application that is not submitted by 11:59 p.m. on December 31, 2026, will be closed. The state, not this catalog, decides.',
      whoMayQualify: [
        'Lives in New Jersey',
        'Adult age 19 through 64 whose household is within the 138% federal poverty level NJ FamilyCare publishes',
        'Pregnant person whose household is within the 205% federal poverty level NJ FamilyCare publishes',
        'Parent or caretaker relative screened under the Medicaid income rules',
        'Person age 65 or older, or a person who is blind, disabled, in long-term care, or already on Medicare, using the separate NJ FamilyCare path',
        'Lawfully present pregnant person, or lawfully present person age 19 or 20, including someone who has not had lawful permanent residence for five years',
      ],
      applyUrl: 'https://njfamilycare.dhs.state.nj.us/apply.aspx',
      phone: '1-800-701-0710',
    },
    {
      id: 'nj-familycare-chip',
      name: 'NJ FamilyCare (Children\'s Health Insurance Program)',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'nj-dmahs',
      summary:
        'New Jersey does not run CHIP under a separate name. NJ FamilyCare includes CHIP, and the same application covers children\'s Medicaid and CHIP. NJ FamilyCare screens children under 19 up to 355% of the federal poverty level ($9,763 a month for a family of four). Since January 1, 2023, Cover All Kids lets a child under 19 apply regardless of immigration status. Other NJ FamilyCare rules still apply. A child and an adult in the same household can be screened on one application; the state assigns the coverage. This is not a decision.',
      whoMayQualify: [
        'Lives in New Jersey',
        'Child under age 19',
        'Household income within the 355% federal poverty level NJ FamilyCare publishes for children',
        'Child of any immigration status, under Cover All Kids, if the other NJ FamilyCare rules are met',
      ],
      applyUrl: 'https://njfamilycare.dhs.state.nj.us/apply.aspx',
      phone: '1-800-701-0710',
    },
    {
      id: 'nj-snap',
      name: 'NJ SNAP',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'nj-dfd',
      summary:
        'NJ SNAP is the New Jersey Supplemental Nutrition Assistance Program. It puts food benefits on a Families First card for a household that lives and eats together. The state publishes a gross monthly income screening standard of 185% of the federal poverty level. A household with a person age 60 or older, or a person with a disability, may still be screened when gross income is above that chart. Meeting the income chart does not mean the county will approve the case. A county social service agency interviews the household and usually decides within 30 days. Some households with very little income and resources, or migrant or seasonal farm workers, may be screened for benefits within 7 days. Apply even if some documents are still missing. The county decides.',
      whoMayQualify: [
        'Lives in New Jersey',
        'Household that lives and eats together',
        'Gross monthly income within 185% of the federal poverty level, or a household with a person age 60 or older or a person with a disability that the state still screens above that gross-income chart',
        'College student only if the student also meets a SNAP student exemption the county applies',
      ],
      applyUrl: 'https://mynjhelps.gov/home',
      phone: '1-800-792-9773',
    },
    {
      id: 'nj-wfnj-tanf',
      name: 'Work First New Jersey (WFNJ/TANF)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'nj-dfd',
      summary:
        'Work First New Jersey is the state\'s cash assistance program. Temporary Assistance for Needy Families (TANF) is the part for families with a dependent child. The same MyNJHelps application also screens General Assistance for adults and couples with no dependent child. WFNJ can include monthly cash, help with child support, child care, and work activities. The state requires U.S. citizenship or a qualified non-citizen status, a Social Security number or an application for one, and countable resources of $2,000 or less, not counting the primary home. All income must be reported. Most adults must look for work or take part in an employment activity unless a county worker excuses them. A parent who wants cash aid for a child must cooperate with child support. TANF is limited to 60 months in a lifetime, with some exceptions. The county usually decides within 30 days. The county decides.',
      whoMayQualify: [
        'Lives in New Jersey',
        'U.S. citizen or a qualified non-citizen status WFNJ lists',
        'Family with a dependent child, for the TANF part of WFNJ',
        'Adult or couple with no dependent child, screened for WFNJ General Assistance on the same application',
        'Countable resources of $2,000 or less, not counting the primary home',
        'Minor parent under 18 who has a dependent child',
      ],
      applyUrl: 'https://mynjhelps.gov/home',
      phone: '1-800-792-9773',
    },
    {
      id: 'nj-liheap',
      name: 'Low Income Home Energy Assistance Program (LIHEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'nj-dca',
      summary:
        'LIHEAP, also called Home Energy Assistance, helps with home heating costs and with medically necessary cooling. The Department of Community Affairs runs it. One DCAid application also applies for the Universal Service Fund. For federal fiscal year 2027, DCA accepts applications from October 1, 2026, through June 30, 2027, first come, first served, until funds run out. A household must be responsible for heating or cooling costs, either paid to the supplier or included in the rent, and gross income must be at or below 60% of New Jersey State Median Income on the chart DCA publishes. A household in public housing or receiving rental assistance is not screened for heating help unless it pays the fuel supplier directly. DCA, not this catalog, decides.',
      whoMayQualify: [
        'Lives in New Jersey',
        'Responsible for home heating or cooling costs, paid directly or included in the rent',
        'Gross household income at or below 60% of State Median Income on the LIHEAP chart DCA publishes',
        'Household in public housing or with rental assistance only if it pays heating costs directly to the fuel supplier',
      ],
      applyUrl: 'https://dcaid.dca.nj.gov/en-US/',
      phone: '1-800-510-3102',
    },
    {
      id: 'nj-ccap',
      name: 'New Jersey Child Care Assistance Program (CCAP)',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'nj-dfd',
      summary:
        'The Child Care Assistance Program helps income-eligible families pay for child care while a parent works, attends school, or is in job training. The Division of Family Development runs it, and a Child Care Resource and Referral agency in each county handles the case. Apply in MyNJHelps. The parent must live in New Jersey, meet the income schedule the state publishes, and have assets of $1 million or less. The activity test is full-time work of 30 hours or more a week, full-time school of 12 credits or more, job training of at least 20 hours a week, or a full-time mix of those. The child must live with the applicant, be a U.S. citizen or qualified non-citizen, and be under 13, or under 19 if the child cannot care for themselves or is under protective supervision by the Division of Child Protection and Permanency. Documents for child care go to the county resource agency even when the family also applies for SNAP or WFNJ. That agency decides, usually within 30 days after the documents are in. This is not a decision.',
      whoMayQualify: [
        'Lives in New Jersey',
        'Working at least 30 hours a week, in school for at least 12 credits, in job training at least 20 hours a week, or a full-time combination of those',
        'Household income within the Child Care Assistance Program schedule, and assets of $1 million or less',
        'Child under age 13 who lives with the applicant and is a U.S. citizen or qualified non-citizen',
        'Child under age 19 who lives with the applicant and cannot care for themselves, or is under Division of Child Protection and Permanency supervision',
      ],
      applyUrl: 'https://mynjhelps.gov/home',
      phone: '1-800-332-9227',
    },
  ],
};

export default NJ_CATALOG;
