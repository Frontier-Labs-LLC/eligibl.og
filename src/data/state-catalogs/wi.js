/**
 * Wisconsin benefit catalog. Screening draft (2026-12-13), not a decision.
 * Names, phones, and URLs are taken from Wisconsin DHS, DCF, and DOA pages.
 * Milwaukee, Madison, and Green Bay do not publish a separate city benefit.
 * Their income-maintenance departments are listed as agencies only.
 */

const catalog = {
  stateCode: 'WI',
  stateName: 'Wisconsin',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'wi-dhs',
      name: 'Wisconsin Department of Health Services',
      scope: 'state',
      city: null,
      website: 'https://www.dhs.wisconsin.gov/',
      phone: '1-800-362-3002',
    },
    {
      id: 'wi-dcf',
      name: 'Wisconsin Department of Children and Families',
      scope: 'state',
      city: null,
      website: 'https://dcf.wisconsin.gov/',
      phone: '608-422-7000',
    },
    {
      id: 'wi-doa-dehcr',
      name: 'Wisconsin Department of Administration, Division of Energy, Housing and Community Resources',
      scope: 'state',
      city: null,
      website: 'https://energyandhousing.wi.gov/',
      phone: '1-866-432-8947',
    },
    {
      id: 'milwaukee-miles',
      name: 'Milwaukee Enrollment Services (MilES)',
      scope: 'city',
      city: 'Milwaukee',
      website: 'https://www.dhs.wisconsin.gov/dms/miles.htm',
      phone: '1-888-947-6583',
    },
    {
      id: 'madison-capital-consortium',
      name: 'Capital Consortium (Dane County)',
      scope: 'city',
      city: 'Madison',
      website: 'https://www.dhs.wisconsin.gov/forwardhealth/imagency/capital.htm',
      phone: '1-888-794-5556',
    },
    {
      id: 'green-bay-brown-hhs',
      name: 'Brown County Health & Human Services',
      scope: 'city',
      city: 'Green Bay',
      website: 'https://www.dhs.wisconsin.gov/em/brown.htm',
      phone: '1-888-794-5747',
    },
  ],
  programs: [
    {
      id: 'wi-medicaid',
      name: 'BadgerCare Plus',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'wi-dhs',
      summary:
        'BadgerCare Plus is Wisconsin\'s full-coverage Medicaid program for residents ages 0 through 64 with limited income. Covered services include doctor visits, prescriptions, urgent and emergency care, and lab tests. There is no open enrollment period. Apply through ACCESS, or by phone, mail, or in person at a county or tribal agency. ForwardHealth Member Services is 1-800-362-3002. This is a screening draft, not a decision.',
      whoMayQualify: [
        'Wisconsin resident age 0 through 64',
        'Child age 18 or younger with household income at or below 306% of the federal poverty level',
        'Parent, caretaker, or adult without dependent children with income at or below 100% of the federal poverty level',
        'Pregnant person with income at or below 306% of the federal poverty level',
        'Young adult under 26 who was in a foster home, court-ordered Kinship Care, or subsidized guardianship at age 18',
        'U.S. citizen or qualifying immigrant',
      ],
      applyUrl: 'https://access.wisconsin.gov',
      phone: '1-800-362-3002',
    },
    {
      id: 'wi-chip',
      name: 'BadgerCare Plus (Children\'s Health Insurance Program)',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'wi-dhs',
      summary:
        'Wisconsin covers the Children\'s Health Insurance Program (CHIP) inside BadgerCare Plus. Children above the Medicaid income level for their age, and at or below the published 306% federal poverty level guide, may be funded by CHIP and still receive BadgerCare Plus coverage. The same ACCESS application screens Medicaid-funded and CHIP-funded coverage. This is a screening draft, not a decision.',
      whoMayQualify: [
        'Child ages 1 through 5 in Wisconsin with household income over 191% and at or below 306% of the federal poverty level',
        'Child ages 6 through 18 in Wisconsin with household income over 156% and at or below 306% of the federal poverty level',
        'U.S. citizenship or qualifying immigration status, reviewed on the BadgerCare Plus application',
      ],
      applyUrl: 'https://access.wisconsin.gov',
      phone: '1-800-362-3002',
    },
    {
      id: 'wi-snap',
      name: 'FoodShare',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'wi-dhs',
      summary:
        'FoodShare is Wisconsin\'s Supplemental Nutrition Assistance Program (SNAP). Households that are approved receive a monthly amount on a QUEST card to buy food. Most households are screened on gross monthly income at or below 200% of the federal poverty level, and the local agency must complete an interview. Apply through ACCESS, by phone, in person, or with the paper FoodShare application. This is a screening draft, not a decision.',
      whoMayQualify: [
        'Household living in Wisconsin',
        'Gross monthly income at or below 200% of the federal poverty level for most households',
        'Household with an elderly, blind, or disabled member may be screened under different income rules',
        'Citizenship or immigration status is reviewed; some non-citizens may qualify',
      ],
      applyUrl: 'https://access.wisconsin.gov',
      phone: '1-800-362-3002',
    },
    {
      id: 'wi-tanf',
      name: 'Wisconsin Works (W-2)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'wi-dcf',
      summary:
        'Wisconsin Works (W-2) is Wisconsin\'s Temporary Assistance for Needy Families (TANF) program. It offers job help, training, and cash assistance while a parent prepares for work. The Department of Children and Families says cash assistance may be up to $653 a month depending on hours and activities. Apply through ACCESS or a local W-2 agency. This is a screening draft, not a decision.',
      whoMayQualify: [
        'Parent with a child younger than 18 who lives in the home',
        'Household income at or below 115% of the federal poverty level',
        'Counted assets of $2,500 or less; a vehicle counts only if it is worth more than $10,000',
      ],
      applyUrl: 'https://access.wisconsin.gov',
      phone: '1-855-757-4539',
    },
    {
      id: 'wi-liheap',
      name: 'Wisconsin Home Energy Assistance Program (WHEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'wi-doa-dehcr',
      summary:
        'The Wisconsin Home Energy Assistance Program (WHEAP) helps with heating and electric costs and some energy crises. It is funded by the Low Income Home Energy Assistance Program (LIHEAP) and Wisconsin public benefits. The regular benefit is a one-time heating-season payment and does not cover the full bill. Payments can stop when program funds run out. Apply online at Home Energy Plus, or by phone, mail, or in person through a local WHEAP agency. The Energy Help Line is 1-866-432-8947. This is a screening draft, not a decision.',
      whoMayQualify: [
        'Wisconsin household that pays for heat or electricity',
        'Gross income at or below 60% of Wisconsin state median income for the household size',
        'Household over that income limit may still be screened when every member received W-2 cash, FoodShare, or SSI in the month before applying',
        'Citizenship or immigration status is reviewed for federal energy assistance',
      ],
      applyUrl: 'https://energybenefit.wi.gov/OnlineApps',
      phone: '1-866-432-8947',
    },
    {
      id: 'wi-childcare',
      name: 'Wisconsin Shares Child Care Subsidy',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'wi-dcf',
      summary:
        'Wisconsin Shares Child Care Subsidy helps parents and caregivers pay a regulated child care provider while they work, attend school, or take part in another approved activity. A family is first screened at or below 200% of the federal poverty level in monthly gross income and may remain eligible up to 85% of state median income. Apply through ACCESS or the local income maintenance agency, then complete an eligibility interview. This is a screening draft, not a decision.',
      whoMayQualify: [
        'Parent or caregiver living in Wisconsin who needs child care for an approved activity such as work, education, a W-2 placement, or high school if under age 20',
        'Monthly gross income at or below 200% of the federal poverty level to first qualify',
        'Family already eligible may stay eligible until income reaches 85% of state median income',
        'Child who needs care must meet citizenship rules; the parent does not have to be a U.S. citizen',
        'Child support cooperation is required in many cases when the parents do not live together',
      ],
      applyUrl: 'https://access.wisconsin.gov',
      phone: '1-800-362-3002',
    },
  ],
};

export default catalog;
