/**
 * Delaware benefit catalog. Screening draft dated 2026-12-13.
 * Not an eligibility decision. Names, phones, and URLs are from
 * official state and city pages.
 */
const catalog = {
  stateCode: 'DE',
  stateName: 'Delaware',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'de-dmma',
      name: 'Delaware Division of Medicaid and Medical Assistance',
      scope: 'state',
      city: null,
      website: 'https://dhss.delaware.gov/dmma/',
      phone: '1-800-372-2022',
    },
    {
      id: 'de-dss',
      name: 'Delaware Division of Social Services',
      scope: 'state',
      city: null,
      website: 'https://dhss.delaware.gov/dss/',
      phone: '1-866-843-7212',
    },
    {
      id: 'wilmington-real-estate-housing',
      name: 'City of Wilmington Department of Real Estate and Housing',
      scope: 'city',
      city: 'Wilmington',
      website: 'https://www.wilmingtonde.gov/government/city-departments/department-of-real-estate-and-housing',
      phone: '302-576-3000',
    },
    {
      id: 'dover-community-development',
      name: 'City of Dover Community Development Office',
      scope: 'city',
      city: 'Dover',
      website: 'https://www.cityofdover.gov/departments/Planning/community-development',
      phone: '302-736-7005',
    },
  ],
  programs: [
    {
      id: 'de-medicaid',
      name: 'Delaware Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'de-dmma',
      summary:
        'Delaware Medicaid is health coverage run by the Division of Medicaid and Medical Assistance. It can pay for doctor visits, hospital care, labs, prescriptions, transportation, children’s shots, and mental health and substance use services. Apply online through Delaware ASSIST. Screening draft only; the state decides eligibility.',
      whoMayQualify: [
        'Delaware residents seeking health coverage',
        'Low-income uninsured adults ages 19 to 65',
        'Adults in the expansion group, ages 19 through 64, with household income up to 133% of the federal poverty level, as the state Medicaid ENGAGE page describes that group',
        'Low-income pregnant women and children under 19',
        'Eligible older adults and people who are blind or have a disability whose income does not cover necessary medical care',
      ],
      applyUrl: 'https://assist.dhss.delaware.gov/',
      phone: '1-800-372-2022',
    },
    {
      id: 'de-chip',
      name: 'Delaware Healthy Children Program',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'de-dss',
      summary:
        'The Delaware Healthy Children Program is Delaware’s Children’s Health Insurance Program for uninsured children. The Division of Social Services determines eligibility. Apply through Delaware ASSIST, or request an application from the number on the program page. Screening draft only; the state decides eligibility.',
      whoMayQualify: [
        'Children under 19 who live in Delaware',
        'Children without comprehensive health insurance in the month of application',
        'U.S. citizens or qualified noncitizens',
        'Children who are not dependents of a permanent State of Delaware employee in the month of application',
        'Families within the published income limit; the program eligibility section cites 212% of the federal poverty level',
      ],
      applyUrl: 'https://assist.dhss.delaware.gov/',
      phone: '1-800-996-9969',
    },
    {
      id: 'de-snap',
      name: 'Food Supplement Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'de-dss',
      summary:
        'Delaware administers SNAP as the Food Supplement Program. Approved households get food benefits on an EBT card. Apply through Delaware ASSIST or at a Division of Social Services office. Screening draft only; the state decides eligibility.',
      whoMayQualify: [
        'Delaware residents',
        'U.S. citizens or lawful aliens in an eligible immigration status',
        'Households within the Food Supplement Program income limit for their size',
        'People who live together and buy and prepare meals together, who generally must apply as one household',
        'Applicants under 22 who live with a parent and must apply with that parent',
      ],
      applyUrl: 'https://assist.dhss.delaware.gov/',
      phone: '1-866-843-7212',
    },
    {
      id: 'de-tanf',
      name: 'Temporary Assistance for Needy Families (TANF)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'de-dss',
      summary:
        'Temporary Assistance for Needy Families is Delaware’s main cash assistance program for families with children. Most people who receive it can do so for up to 36 months and must take part in work or approved activities for at least 30 hours a week. Apply through Delaware ASSIST, with a paper application, or at a State Service Center. Screening draft only; the state decides eligibility.',
      whoMayQualify: [
        'A person responsible for a related minor child, or a person in the ninth month of pregnancy',
        'Households within the income guidelines and the published $10,000 resource limit',
        'An 18-year-old high school student expected to graduate before turning 19, a situation the state page also describes',
      ],
      applyUrl: 'https://assist.dhss.delaware.gov/',
      phone: '1-866-843-7212',
    },
    {
      id: 'de-liheap',
      name: 'Delaware Energy Assistance Program (LIHEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'de-dss',
      summary:
        'The Delaware Energy Assistance Program uses federal LIHEAP funds to help with heating, cooling, and energy crises. The Division of Social Services runs it with community partners, including Catholic Charities. Winter heating help is October 1 through March 31; crisis help is year-round. Apply through Delaware ASSIST. Screening draft only; the state decides eligibility.',
      whoMayQualify: [
        'Delaware households with income at or below 60% of state median income after federal and local taxes',
        'Homeowners and renters who need help paying for heat',
        'Households facing a utility shutoff, a fuel tank at or below 10%, or a past-due energy bill',
        'Households that already applied for LIHEAP in the program year and need summer cooling help',
      ],
      applyUrl: 'https://assist.dhss.delaware.gov/',
      phone: '302-255-9875',
    },
    {
      id: 'de-purchase-of-care',
      name: 'Purchase of Care',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'de-dss',
      summary:
        'Purchase of Care is Delaware’s child care subsidy for early learning and after-school care. The Division of Social Services pays part of the cost to a provider that accepts the program, and the family pays a weekly copay. Apply through Delaware ASSIST or at a State Service Center. Screening draft only; the state decides eligibility.',
      whoMayQualify: [
        'Families with a child under 13 who need child care',
        'Families with gross monthly income at or below 225% of the federal poverty level when they apply',
        'Parents or caretakers who are working, in approved school or job training, in TANF or food-benefit employment and training, receiving protective services, or who verify a special need',
        'Families who will use a provider that accepts Purchase of Care',
        'A child with special needs may be screened for care past age 13 when a qualified professional documents the need',
      ],
      applyUrl: 'https://assist.dhss.delaware.gov/',
      phone: '302-255-9561',
    },
    {
      id: 'dover-first-start',
      name: 'First Start Homeownership Downpayment and Settlement Assistance Program',
      scope: 'city',
      city: 'Dover',
      category: 'housing',
      agencyId: 'dover-community-development',
      summary:
        'The City of Dover First Start program can help with up to $20,000 of down payment and settlement costs on a home inside Dover city limits. The city places a second mortgage that is forgiven after ten years if the home stays the buyer’s principal residence. Funding is first-come, first-served. The city publishes program rules and a contact in its settlement assistance guidelines; it does not publish a separate online application. Screening draft only; the city decides.',
      whoMayQualify: [
        'First-time homebuyers who have not owned a home in the past three years',
        'Buyers purchasing a principal residence inside Dover city limits',
        'Households with income between 60% and 80% of area median income for their household size',
        'Buyers with at least $1,000 in cash, not counting gifts, and no more than $20,000 in cash or cash-equivalent assets',
        'Buyers with a credit score of 620 or higher, a mortgage from a program-approved lender, and HUD-certified homeownership counseling completed before closing',
      ],
      applyUrl: 'https://www.cityofdover.gov/media/Community%20Development/City_of_Dover_Settlement_Assistance_Program_Guidelines.pdf',
      phone: '302-736-7175',
    },
  ],
};

export default catalog;
