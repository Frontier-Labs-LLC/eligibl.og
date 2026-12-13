/**
 * Ohio screening catalog. Drafted 2026-12-13 from Ohio Department of Medicaid,
 * Ohio Benefits, Ohio Department of Job and Family Services, Ohio Department
 * of Children and Youth, and City of Columbus Housing Division pages.
 * A match here is not an eligibility decision. The office that runs the program decides.
 *
 * Columbus, Cleveland, Cincinnati, and Toledo benefits are taken at the county
 * Job and Family Services office. Those departments are listed so the local
 * office is on record. They do not publish a separate city Medicaid, SNAP,
 * cash, energy, or child-care benefit. Cleveland home-repair intake was paused
 * on the city page, so no Cleveland benefit is listed. Cincinnati and Toledo
 * pages did not publish a resident application with an apply address.
 */

const catalog = {
  stateCode: 'OH',
  stateName: 'Ohio',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'oh-odm',
      name: 'Ohio Department of Medicaid',
      scope: 'state',
      city: null,
      website: 'https://medicaid.ohio.gov',
      phone: '1-800-324-8680',
    },
    {
      id: 'oh-odjfs',
      name: 'Ohio Department of Job and Family Services',
      scope: 'state',
      city: null,
      website: 'https://jfs.ohio.gov',
      phone: '1-844-640-6446',
    },
    {
      id: 'oh-dcy',
      name: 'Ohio Department of Children and Youth',
      scope: 'state',
      city: null,
      website: 'https://childrenandyouth.ohio.gov',
      phone: '1-844-234-5437',
    },
    {
      id: 'columbus-jfs',
      name: 'Franklin County Department of Job and Family Services',
      scope: 'city',
      city: 'Columbus',
      website: 'https://www.franklincountyohio.gov/Agency-Directory/Job-and-Family-Services',
      phone: '614-233-2000',
    },
    {
      id: 'columbus-development',
      name: 'City of Columbus Department of Development',
      scope: 'city',
      city: 'Columbus',
      website: 'https://www.columbus.gov/Services/Housing-Assistance-Programs/Housing-Programs',
      phone: '614-645-7896',
    },
    {
      id: 'cleveland-jfs',
      name: 'Cuyahoga Job and Family Services',
      scope: 'city',
      city: 'Cleveland',
      website: 'https://hhs.cuyahogacounty.gov/departments/cjfs',
      phone: '216-987-7000',
    },
    {
      id: 'cincinnati-jfs',
      name: 'Hamilton County Job and Family Services',
      scope: 'city',
      city: 'Cincinnati',
      website: 'https://www.hcjfs.org',
      phone: '513-946-1000',
    },
    {
      id: 'toledo-jfs',
      name: 'Lucas County Department of Job and Family Services',
      scope: 'city',
      city: 'Toledo',
      website: 'https://lucascountyoh.gov/858/Job-and-Family-Services',
      phone: '419-213-8800',
    },
  ],
  programs: [
    {
      id: 'oh-medicaid',
      name: 'Ohio Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'oh-odm',
      summary:
        'Screening draft. Ohio Medicaid is health coverage for Ohioans who meet a covered group and the income rules for that group. Healthy Start Medicaid covers children and pregnant women. Healthy Families covers some parents and caretakers. Group VIII covers non-pregnant adults ages 19 through 64 with income at or below 138% of the federal poverty level. The Department of Medicaid says a work and community-engagement rule for that adult group is scheduled for January 1, 2027, and is not in effect yet. Apply in the Ohio Benefits Self-Service Portal, by calling the consumer hotline, or at a county Job and Family Services office. The county office decides.',
      whoMayQualify: [
        'Ohio residents who are U.S. citizens or qualified non-citizens',
        'Insured or uninsured children up to age 19 in families with income up to 156% of the federal poverty level',
        'Pregnant women in families with income up to 200% of the federal poverty level',
        'Families with income up to 90% of the federal poverty level and a child younger than 19',
        'Non-pregnant adults ages 19 through 64 with income at or below 138% of the federal poverty level',
        'People who are aged, blind, or disabled and meet the income rules for that group',
      ],
      applyUrl: 'https://ssp.benefits.ohio.gov',
      phone: '1-800-324-8680',
    },
    {
      id: 'oh-chip',
      name: 'Healthy Start (CHIP)',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'oh-odm',
      summary:
        'Screening draft. Healthy Start includes the Children\'s Health Insurance Program. The Department of Medicaid says CHIP is for uninsured children up to age 19 in families with income up to 206% of the federal poverty level. Ohio uses CHIP as an expansion of Medicaid rather than a separate insurance plan. The same Ohio Benefits application used for Medicaid also checks CHIP. The county office decides.',
      whoMayQualify: [
        'Uninsured children up to age 19',
        'Children in families with income up to 206% of the federal poverty level',
        'Ohio residents who are U.S. citizens or qualified non-citizens',
      ],
      applyUrl: 'https://ssp.benefits.ohio.gov',
      phone: '1-800-324-8680',
    },
    {
      id: 'oh-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'oh-odjfs',
      summary:
        'Screening draft. SNAP helps people with low incomes buy food. Ohio Benefits says gross monthly income is generally at or below 130% of the federal poverty guidelines. Households that are categorically eligible, or that include a person who is elderly or disabled, may be allowed up to 200%. Apply in the Ohio Benefits Self-Service Portal, by phone at the benefits line, or at a county Job and Family Services office. The county office decides.',
      whoMayQualify: [
        'Households with gross monthly income at or below 130% of the federal poverty guidelines',
        'Households that are categorically eligible, or include an elderly or disabled person, which the state says may be allowed up to 200% of the federal poverty guidelines',
        'People who live together and buy and prepare meals together, counted as one household',
      ],
      applyUrl: 'https://ssp.benefits.ohio.gov',
      phone: '1-844-640-6446',
    },
    {
      id: 'oh-owf',
      name: 'Ohio Works First (OWF)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'oh-odjfs',
      summary:
        'Screening draft. Ohio Works First is the cash part of the state Temporary Assistance for Needy Families program. It pays cash to eligible families for up to 36 months. Families must meet a gross monthly income test. Apply in the Ohio Benefits Self-Service Portal, by phone at the benefits line, or at a county Job and Family Services office. The county office decides.',
      whoMayQualify: [
        'Ohio residents who are U.S. citizens or qualified non-citizens',
        'People who are pregnant, or responsible for a child under 18, or for a child who is 19 and still in secondary school',
        'People who are underemployed, unemployed, or about to be unemployed',
        'Families that meet the gross monthly income test',
      ],
      applyUrl: 'https://ssp.benefits.ohio.gov',
      phone: '1-844-640-6446',
    },
    {
      id: 'oh-heap',
      name: 'Home Energy Assistance Program (HEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'oh-odjfs',
      summary:
        'Screening draft. HEAP is the Ohio Low-Income Home Energy Assistance Program. It is a one-time benefit applied to the utility bill or bulk fuel bill. The program page says households of eight or fewer qualify at or below 175% of the federal poverty guidelines, and households of nine or more are screened at 60% of state median income. Homeowners and renters may apply. The Department of Job and Family Services has administered HEAP since April 6, 2026. Apply through Energy Help or a local energy assistance provider. The agency decides.',
      whoMayQualify: [
        'Households of eight or fewer with income at or below 175% of the federal poverty guidelines',
        'Households of nine or more with income at or below 60% of state median income',
        'Homeowners and renters',
      ],
      applyUrl: 'https://energyhelp.ohio.gov',
      phone: '1-800-282-0880',
    },
    {
      id: 'oh-pfcc',
      name: 'Publicly Funded Child Care (PFCC)',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'oh-dcy',
      summary:
        'Screening draft. Publicly Funded Child Care helps eligible parents pay for child care while they work, attend school, or take part in job training. The Department of Children and Youth says income is at or below 145% of the federal poverty level, or 150% when the family needs care for a child with a county-verified special need. A family may owe a copay. County Job and Family Services offices determine eligibility. Apply in the Ohio Benefits Self-Service Portal or with form JFS 07200. The county office decides.',
      whoMayQualify: [
        'Parents or guardians who are employed, in school, or in job training',
        'Parents receiving Ohio Works First, parents who are homeless, or families with a children\'s services case plan that requires protective child care',
        'Families with income at or below 145% of the federal poverty level',
        'Families at or below 150% of the federal poverty level who need care for a child with a county-verified special need',
        'Children under 13, or under 18 when a special need has been verified',
      ],
      applyUrl: 'https://ssp.benefits.ohio.gov',
      phone: '1-844-640-6446',
    },
    {
      id: 'oh-columbus-emergency-repair',
      name: 'Emergency Repair Program',
      scope: 'city',
      city: 'Columbus',
      category: 'housing',
      agencyId: 'columbus-development',
      summary:
        'Screening draft. The City of Columbus Housing Division says the Emergency Repair Program pays for immediate correction of an emergency condition that presents an imminent danger to the health or safety of people in a Columbus home, including heating, plumbing, and electrical repairs. The city lists an intake line for housing programs. The Housing Division decides.',
      whoMayQualify: [
        'Occupants of residential property in the City of Columbus',
        'Homes with an emergency heating, plumbing, or electrical condition that presents an imminent danger to health or safety',
      ],
      applyUrl: 'https://www.columbus.gov/Services/Housing-Assistance-Programs/Housing-Programs',
      phone: '614-645-8526',
    },
    {
      id: 'oh-columbus-chores',
      name: 'Chores Program',
      scope: 'city',
      city: 'Columbus',
      category: 'housing',
      agencyId: 'columbus-development',
      summary:
        'Screening draft. The City of Columbus Housing Division says the Chores Program assists senior citizens and disabled persons with minor repairs that are for the safety or health of that person. The city lists an intake line for housing programs. The Housing Division decides.',
      whoMayQualify: [
        'Senior citizens seeking minor home repairs from the City of Columbus Housing Division',
        'Disabled persons seeking minor home repairs from the City of Columbus Housing Division',
        'Repairs needed for the safety or health of the senior or disabled person',
      ],
      applyUrl: 'https://www.columbus.gov/Services/Housing-Assistance-Programs/Housing-Programs',
      phone: '614-645-8526',
    },
  ],
};

export default catalog;
