/**
 * North Dakota screening catalog. Drafted 2026-12-13 from public state and city pages.
 * A match here is not an eligibility decision. The office that runs the program decides.
 */

const catalog = {
  stateCode: 'ND',
  stateName: 'North Dakota',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'nd-hhs',
      name: 'North Dakota Department of Health and Human Services',
      scope: 'state',
      city: null,
      website: 'https://www.hhs.nd.gov',
      phone: '1-866-614-6005',
    },
    {
      id: 'fargo-public-health',
      name: 'Fargo Cass Public Health',
      scope: 'city',
      city: 'Fargo',
      website: 'https://fargond.gov/city-government/departments/fargo-cass-public-health',
      phone: '701-241-1360',
    },
    {
      id: 'fargo-special-assessments',
      name: 'City of Fargo Special Assessments',
      scope: 'city',
      city: 'Fargo',
      website: 'https://fargond.gov/city-government/departments/engineering/special-assessments',
      phone: '701-241-1326',
    },
    {
      id: 'bismarck-public-health',
      name: 'Bismarck-Burleigh Public Health',
      scope: 'city',
      city: 'Bismarck',
      website: 'https://www.bismarcknd.gov/95/Public-Health',
      phone: '701-355-1540',
    },
    {
      id: 'bismarck-planning',
      name: 'City of Bismarck Planning Department',
      scope: 'city',
      city: 'Bismarck',
      website: 'https://www.bismarcknd.gov/138/Planning',
      phone: '701-355-1840',
    },
  ],
  programs: [
    {
      id: 'nd-medicaid',
      name: 'North Dakota Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'nd-hhs',
      summary:
        'Screening draft. North Dakota Medicaid helps pay for health care for people who fit a coverage group and that group’s income rules. Groups include children, pregnant women, parents and caretakers, older adults, people who are blind or disabled, and adults ages 19 through 64 under Medicaid Expansion who are not on Medicare or Supplemental Security Income. Apply online in the Self-Service Portal. HHS has said some Medicaid Expansion members ages 19 to 64 may need to meet work or other activity rules starting January 1, 2027. HHS decides.',
      whoMayQualify: [
        'North Dakota residents who are U.S. citizens or qualified noncitizens',
        'Children',
        'Pregnant women',
        'Parents and caretaker relatives of a child under 18',
        'Adults ages 19 through 64 under Medicaid Expansion who are not on Medicare or Supplemental Security Income',
        'Older adults and people who are blind or disabled',
      ],
      applyUrl: 'https://dhsbenefits.dhs.nd.gov/SSPPortal/public/?userType=client',
      phone: '1-866-614-6005',
    },
    {
      id: 'nd-chip',
      name: "Children's Health Insurance Program (CHIP)",
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'nd-hhs',
      summary:
        'Screening draft. North Dakota’s Children’s Health Insurance Program (CHIP) covers uninsured children through the month they turn 19 when family income is above the Medicaid level for that child and not over 205 percent of the federal poverty level, using the figures HHS publishes. The same health care application is used to see whether a child qualifies for CHIP or Medicaid. Apply online in the Self-Service Portal. HHS decides.',
      whoMayQualify: [
        'Children through the month they turn 19',
        'North Dakota residents',
        'U.S. citizens or qualified noncitizens',
        'Children who do not have other health insurance',
        'Families with income above the Medicaid level for that child and at or below the CHIP limit HHS publishes',
      ],
      applyUrl: 'https://dhsbenefits.dhs.nd.gov/SSPPortal/public/?userType=client',
      phone: '1-866-614-6005',
    },
    {
      id: 'nd-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'nd-hhs',
      summary:
        'Screening draft. SNAP adds to a household’s food budget. Benefits are issued on an EBT card for food at participating grocery stores, farmers markets, and other approved vendors. HHS publishes gross income figures at 200 percent, 130 percent, and 100 percent of the poverty level, and the test that applies depends on the household. Apply online in the Self-Service Portal. HHS decides.',
      whoMayQualify: [
        'People living in North Dakota',
        'Households within the income limits HHS publishes for SNAP',
        'People who live together and buy and prepare meals together, counted as one household',
      ],
      applyUrl: 'https://dhsbenefits.dhs.nd.gov/SSPPortal/public/?userType=client',
      phone: '1-866-614-6005',
    },
    {
      id: 'nd-tanf',
      name: 'Temporary Assistance for Needy Families (TANF)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'nd-hhs',
      summary:
        'Screening draft. TANF is cash assistance on an Electronic Payment Card, plus work readiness, training, and job placement, for families moving toward self-sufficiency. Benefits can last up to 60 months, with some exceptions. Adults may be required to take part in the Job Opportunities and Basic Skills program. Apply online in the Self-Service Portal. HHS decides.',
      whoMayQualify: [
        'A relative caring for a child under 18, or a child who will finish high school by age 19, when the child is without parental support because of death, disability, age, or continued absence',
        'A person who is pregnant',
        'Families within the income and other rules HHS applies',
      ],
      applyUrl: 'https://dhsbenefits.dhs.nd.gov/SSPPortal/public/?userType=client',
      phone: '1-866-614-6005',
    },
    {
      id: 'nd-liheap',
      name: 'Low Income Home Energy Assistance Program (LIHEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'nd-hhs',
      summary:
        'Screening draft. LIHEAP helps with home heating and weatherization for households with income at or below 60 percent of North Dakota median income. It can help pay for fuel, and approved households may also get help with weatherization, furnace cleaning or repair, cooling equipment, or a heating emergency. Applications are accepted year-round. Apply online in the Self-Service Portal. HHS decides.',
      whoMayQualify: [
        'Households responsible for home heating costs',
        'Households with income at or below 60 percent of North Dakota median income',
      ],
      applyUrl: 'https://dhsbenefits.dhs.nd.gov/SSPPortal/public/?userType=client',
      phone: '1-866-614-6005',
    },
    {
      id: 'nd-ccap',
      name: 'Child Care Assistance Program (CCAP)',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'nd-hhs',
      summary:
        'Screening draft. CCAP helps pay part of the cost of child care for families who are working or in an allowable education or training program. Most families pay a copay. New applications submitted on or after December 1, 2025 may be placed on a waitlist. HHS gives priority to families at or below 30 percent of state median income and to households experiencing homelessness. Apply online in the Self-Service Portal. HHS decides.',
      whoMayQualify: [
        'Families living in North Dakota',
        'Parents who are working or in an allowable education or training program',
        'Families within the income and asset limits HHS publishes',
        'Children within the age limits for the program, including some children with special needs at older ages',
      ],
      applyUrl: 'https://dhsbenefits.dhs.nd.gov/SSPPortal/public/?userType=client',
      phone: '1-866-614-6005',
    },
    {
      id: 'fargo-wic',
      name: 'Women, Infants and Children Nutrition Program (WIC)',
      scope: 'city',
      city: 'Fargo',
      category: 'food',
      agencyId: 'fargo-public-health',
      summary:
        'Screening draft. Fargo Cass Public Health runs WIC for Cass County. It provides nutrition help and an eWIC card for WIC-approved foods. Enrollment is in person. To apply, call the WIC line and ask for an appointment. Fargo does not run its own Medicaid, SNAP, cash assistance, or heating program; those go through the state. The clinic decides.',
      whoMayQualify: [
        'Pregnant women',
        'Women who are breastfeeding or recently had a baby',
        'Infants and children under 5',
        'Other caregivers applying for a child under 5 in the household',
        'Families within the income guideline the clinic publishes, or families receiving Medicaid or SNAP',
      ],
      applyUrl: 'https://fargond.gov/city-government/departments/fargo-cass-public-health/women-infants-children-nutrition-program-wic',
      phone: '701-277-1455',
    },
    {
      id: 'fargo-special-assessment-assistance',
      name: 'Special Assessment Assistance Program',
      scope: 'city',
      city: 'Fargo',
      category: 'housing',
      agencyId: 'fargo-special-assessments',
      summary:
        'Screening draft. The City of Fargo Special Assessment Assistance Program pays part of the yearly special assessment on an owner-occupied home when funds are available. The city does not take an application until it mails the program notice for that assessment. After the notice, the homeowner asks the Special Assessment Office for the application and has about three weeks to return it. The city decides, and funds may not cover every qualifying household.',
      whoMayQualify: [
        'Owner-occupants in Fargo, not a rental and not a home owned on a contract for deed',
        'A special assessment with an initial balance greater than $500 for infrastructure work in an existing neighborhood',
        'Household income under the limits the city publishes for that program year',
        'Households that have received the city’s mailed notice for that assessment',
      ],
      applyUrl: 'https://fargond.gov/city-government/departments/engineering/special-assessments/assistance-program',
      phone: '701-241-1326',
    },
  ],
};

export default catalog;
