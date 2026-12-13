/**
 * Kentucky benefit catalog.
 * Screening draft dated 2026-12-13. The agency makes the eligibility decision.
 * Names, phones, and URLs come from Cabinet for Health and Family Services,
 * kynect, Community Action Kentucky, Louisville Metro, and Lexington-Fayette
 * Urban County Government pages checked on that date.
 */

const catalog = {
  stateCode: 'KY',
  stateName: 'Kentucky',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'ky-dms',
      name: 'Kentucky Department for Medicaid Services',
      scope: 'state',
      city: null,
      website: 'https://www.chfs.ky.gov/agencies/dms/Pages/default.aspx',
      phone: '855-306-8959',
    },
    {
      id: 'ky-dcbs',
      name: 'Kentucky Department for Community Based Services',
      scope: 'state',
      city: null,
      website: 'https://www.chfs.ky.gov/agencies/dcbs/Pages/default.aspx',
      phone: '855-306-8959',
    },
    {
      id: 'louisville-oss',
      name: 'Louisville Metro Office of Social Services',
      scope: 'city',
      city: 'Louisville',
      website: 'https://louisvilleky.gov/government/office-social-services',
      phone: '502-574-4377',
    },
    {
      id: 'lexington-crs',
      name: 'Lexington Community & Resident Services',
      scope: 'city',
      city: 'Lexington',
      website: 'https://www.lexingtonky.gov/government/departments-programs/housing-advocacy-community-development/community-resident-services',
      phone: '859-300-5300',
    },
  ],
  programs: [
    {
      id: 'ky-medicaid',
      name: 'Kentucky Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'ky-dms',
      summary:
        'Kentucky Medicaid is health coverage for residents with lower incomes, including children, parents, pregnant women, adults 65 or older, and people with disabilities. The Cabinet MAGI scale, revised April 13, 2026, places the low-income adult category (ages 19 through 64) at 133% of the federal poverty level, or 138% with the 5% disregard. The Department for Community Based Services accepts applications for the Department for Medicaid Services. Screening draft. The agency makes the eligibility decision.',
      whoMayQualify: [
        'Kentucky residents',
        'Adults ages 19 through 64 in the low-income adult category, at the Cabinet MAGI income scale',
        'Children, pregnant women, parents and caretaker relatives, adults 65 or older, and people with disabilities may qualify in other categories',
        'U.S. citizens and certain qualified immigrants',
      ],
      applyUrl: 'https://kynect.ky.gov/benefits/s/?language=en_US',
      phone: '855-306-8959',
    },
    {
      id: 'ky-kchip',
      name: 'Kentucky Children\'s Health Insurance Program (KCHIP)',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'ky-dms',
      summary:
        'KCHIP is free health insurance described by the Department for Medicaid Services for uninsured children under 19, pregnant women, and women within 12 months after pregnancy, with household income at or less than 218% of the federal poverty level. Dollar limits change when federal poverty guidelines change. Apply on kynect benefits or at a DCBS office. Screening draft. The agency makes the eligibility decision.',
      whoMayQualify: [
        'Uninsured children younger than 19',
        'Pregnant women',
        'Women within 12 months after pregnancy',
        'Household income at or less than 218% of the federal poverty level, as published on the KCHIP eligibility page',
      ],
      applyUrl: 'https://kynect.ky.gov/benefits/s/?language=en_US',
      phone: '844-407-8398',
    },
    {
      id: 'ky-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'ky-dcbs',
      summary:
        'SNAP, formerly called food stamps, adds to a household food budget through an EBT card. The Cabinet page says income limits depend on household size and states countable cash and bank assets of no more than $2,250, or $3,500 if a member is 60 or older. Many adults must register for work. As of the CHFS SNAP page, adults 18 through 64 with no disability and no child under 14 must work or train about 20 hours a week to keep benefits past three months in a 36-month period, with Elliott, Lewis, Magoffin, Martin, and Wolfe counties exempt from that time limit as of December 1, 2025. The benefind apply link now opens kynect benefits. Screening draft. The agency makes the eligibility decision.',
      whoMayQualify: [
        'People who live in Kentucky and buy and prepare food together',
        'U.S. citizens and some lawfully present noncitizens',
        'Households within the income limit for their size',
        'Households within the resource amounts stated on the CHFS SNAP page',
      ],
      applyUrl: 'https://kynect.ky.gov/benefits/s/?language=en_US',
      phone: '855-306-8959',
    },
    {
      id: 'ky-ktap',
      name: 'Kentucky Transitional Assistance Program (KTAP)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'ky-dcbs',
      summary:
        'KTAP is Kentucky cash assistance funded by the federal Temporary Assistance for Needy Families block grant. It pays needy dependent children and the parents or relatives they live with, and it connects families to work or training through the Kentucky Works Program. CHFS states a 60-month lifetime limit. Payments depend on family size and income. Apply on kynect, by phone, or at a DCBS office. Screening draft. The agency makes the eligibility decision.',
      whoMayQualify: [
        'Kentucky residents with low income',
        'U.S. citizens or qualified immigrants',
        'A parent or caretaker relative responsible for a child up to age 18, or age 19 if school attendance rules are met',
        'Families that still have months left in the 60-month lifetime limit',
      ],
      applyUrl: 'https://kynect.ky.gov/benefits/s/?language=en_US',
      phone: '855-306-8959',
    },
    {
      id: 'ky-liheap',
      name: 'Low Income Home Energy Assistance Program (LIHEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'ky-dcbs',
      summary:
        'LIHEAP helps eligible households pay home heating costs and, when funds are available, cooling costs. The Cabinet contracts with community action agencies to take applications. Subsidy and crisis components are open only in set seasons and while funds last. The Cabinet LIHEAP page describes the subsidy at or below 130% of the federal poverty level and a $2,000 liquid-resource limit, or $4,000 when a member has a catastrophic illness. Community Action Kentucky January 2026 crisis notice and the LIHEAP Clearinghouse profile updated April 20, 2026 describe income eligibility at 150% of the federal poverty guidelines. Louisville Metro fall 2026 subsidy page for Jefferson County lists gross monthly income up to $1,995 for one person and $4,125 for four, and gives the Office of Social Services scheduler at 502-991-8391. Call 800-456-3452 or use the Community Action Kentucky office finder to reach the local agency. Screening draft. The local agency makes the eligibility decision.',
      whoMayQualify: [
        'Households responsible for home heating or cooling costs, paid directly or as an undesignated part of rent',
        'Income at or below the limit the local agency is using this season',
        'Crisis help is for a heating emergency during the crisis season, while funds last',
      ],
      applyUrl: 'https://www.capky.org/network/',
      phone: '800-456-3452',
    },
    {
      id: 'ky-ccap',
      name: 'Child Care Assistance Program (CCAP)',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'ky-dcbs',
      summary:
        'CCAP helps families pay a child care provider. The Division of Child Care handles provider support, and the Division of Family Support takes applications. CHFS says applicants must meet 922 KAR 2:160. kynect has a prescreening tool, and the state decides the application. Apply on the kynect CCAP page or by phone. Screening draft. The agency makes the eligibility decision.',
      whoMayQualify: [
        'Families who need help paying a child care provider',
        'Applicants who meet 922 KAR 2:160',
      ],
      applyUrl: 'https://kynect.ky.gov/benefits/s/program-page?language=en_US&program=CC',
      phone: '855-306-8959',
    },
    {
      id: 'louisville-housing-stabilization',
      name: 'Housing Stabilization Program',
      scope: 'city',
      city: 'Louisville',
      category: 'housing',
      agencyId: 'louisville-oss',
      summary:
        'Louisville Metro Neighborhood Place Housing Stabilization Program offers short-term and long-term rental assistance with case management for income-eligible households. The city page says households must be willing to take part in case management and must meet other criteria, including work history. Appointments are first come, first served. Call 502-308-3344 and select option 1, or use the scheduler linked from the city page. The city does not publish an income percentage on that page. Screening draft. The office makes the eligibility decision.',
      whoMayQualify: [
        'Louisville households within the program income guidelines',
        'Willing to participate in case management',
        'Meet the work-history and other criteria on the Neighborhood Place page',
      ],
      applyUrl: 'https://louisvilleky.gov/government/neighborhood-place/assistance-programs',
      phone: '502-308-3344',
    },
    {
      id: 'louisville-hope',
      name: 'HOPE Assistance Program',
      scope: 'city',
      city: 'Louisville',
      category: 'housing',
      agencyId: 'louisville-oss',
      summary:
        'Louisville Metro HOPE Assistance Program helps seniors and people with disabilities who live on a fixed income reduce debt owed to a leasing agent, LG&E, or Louisville Water. The city limits help to households that cannot grow their income because of age, retirement, or disability. Call 502-308-3344 and select option 2, or schedule from the city assistance page. Screening draft. The office makes the eligibility decision.',
      whoMayQualify: [
        'Louisville seniors living on a fixed income',
        'Louisville residents with a disability living on a fixed income',
        'Households that cannot increase income because of age, retirement, or disability',
        'Debt owed to a leasing agent, LG&E, or Louisville Water',
      ],
      applyUrl: 'https://louisvilleky.gov/government/neighborhood-place/assistance-programs',
      phone: '502-308-3344',
    },
    {
      id: 'lexington-emergency-financial-assistance',
      name: 'Emergency Financial Assistance',
      scope: 'city',
      city: 'Lexington',
      category: 'housing',
      agencyId: 'lexington-crs',
      summary:
        'Lexington Community & Resident Services can pay rent, a mortgage, or a utility bill to prevent eviction or a utility disconnection at the current home, when funds are available. The city prescreen asks for at least one year in Fayette County, no rent or utility help from this office in the last three years, and a disconnect notice, a bill 30 or more days past due, a seven-day notice, an eviction notice, or rent or a mortgage more than 30 days past due. Schedule by calling 859-300-5300. Screening draft. The office makes the eligibility decision.',
      whoMayQualify: [
        'Fayette County residents for 12 consecutive months',
        'Community & Resident Services has not paid rent or utilities for the household in the last three years',
        'A utility disconnect or a bill 30 or more days past due, or a rent, mortgage, or eviction notice as the city page describes',
      ],
      applyUrl: 'https://www.lexingtonky.gov/government/departments-programs/housing-advocacy-community-development/community-resident-services/emergency-financial-assistance',
      phone: '859-300-5300',
    },
    {
      id: 'lexington-lexserv',
      name: 'LEXserv Financial Assistance',
      scope: 'city',
      city: 'Lexington',
      category: 'utilities',
      agencyId: 'lexington-crs',
      summary:
        'Lexington Community & Resident Services offers help for residents who may lose LEXserv service because the bill is delinquent. The city page says household income must be at or below 150% of the federal poverty guidelines, and the account must have a 10-day shutoff notice, a defaulted payment plan, a disconnection for nonpayment, or a balance in collections. Call 859-300-5300 for an appointment. Walk-ins are not accepted. Help is paid when funds are available. Screening draft. The office makes the eligibility decision.',
      whoMayQualify: [
        'Lexington residents with a delinquent LEXserv account',
        'Household income at or below 150% of the federal poverty guidelines',
        'A 10-day shutoff notice, a defaulted payment plan, disconnected service, or a LEXserv account in collections',
      ],
      applyUrl: 'https://www.lexingtonky.gov/government/departments-programs/housing-advocacy-community-development/community-resident-services/utility-repair-support-programs',
      phone: '859-300-5300',
    },
    {
      id: 'lexington-sewer-landfill-fee',
      name: 'Sewer and Landfill User Fee Program',
      scope: 'city',
      city: 'Lexington',
      category: 'utilities',
      agencyId: 'lexington-crs',
      summary:
        'Lexington Community & Resident Services can pay a portion of the monthly sewer, water quality management, and landfill fees owed to LEXserv. Clients recertify each year. The city page does not publish an income percentage for this program. Eligible clients receive help when funds are available. Call 859-300-5300 for an appointment. Screening draft. The office makes the eligibility decision.',
      whoMayQualify: [
        'Lexington residents billed by LEXserv for sewer, water quality, and landfill fees',
        'Clients who recertify each year',
        'Help is available when funds are available',
      ],
      applyUrl: 'https://www.lexingtonky.gov/government/departments-programs/housing-advocacy-community-development/community-resident-services/utility-repair-support-programs',
      phone: '859-300-5300',
    },
    {
      id: 'lexington-housing-repair',
      name: 'Housing Repair Assistance Program',
      scope: 'city',
      city: 'Lexington',
      category: 'housing',
      agencyId: 'lexington-crs',
      summary:
        'Lexington Community & Resident Services offers housing repair help to property owners after Code Enforcement issues a repair notice. The city asks for photo ID, Social Security documentation, the notice of violations, household income, proof of ownership, and proof of occupancy. Call 859-300-5300 for an appointment. Walk-ins are not accepted. Help is paid when funds are available. The city page does not publish an income percentage. Screening draft. The office makes the eligibility decision.',
      whoMayQualify: [
        'Property owners who received a Lexington Code Enforcement repair notice',
        'Households that can document income, ownership, and occupancy',
        'Help is available when funds are available',
      ],
      applyUrl: 'https://www.lexingtonky.gov/government/departments-programs/housing-advocacy-community-development/community-resident-services/housing-repair-assistance-program',
      phone: '859-300-5300',
    },
  ],
};

export default catalog;
