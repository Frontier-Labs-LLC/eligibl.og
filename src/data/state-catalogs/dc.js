/**
 * District of Columbia benefit catalog. Screening draft dated 2026-12-13.
 * Not an eligibility decision. Names, phones, and URLs are from official
 * District pages. The District government is both the state and the city,
 * so these programs are listed once at District scope. No ward programs.
 */
const catalog = {
  stateCode: 'DC',
  stateName: 'District of Columbia',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'dc-dhs',
      name: 'DC Department of Human Services',
      scope: 'state',
      city: null,
      website: 'https://dhs.dc.gov',
      phone: '202-671-4200',
    },
    {
      id: 'dc-esa',
      name: 'Economic Security Administration',
      scope: 'state',
      city: null,
      website: 'https://dhs.dc.gov/page/public-benefits',
      phone: '202-727-5355',
    },
    {
      id: 'dc-dhcf',
      name: 'Department of Health Care Finance',
      scope: 'state',
      city: null,
      website: 'https://dhcf.dc.gov',
      phone: '202-442-5988',
    },
    {
      id: 'dc-doee',
      name: 'Department of Energy and Environment',
      scope: 'state',
      city: null,
      website: 'https://doee.dc.gov',
      phone: '202-535-2600',
    },
    {
      id: 'dc-osse',
      name: 'Office of the State Superintendent of Education',
      scope: 'state',
      city: null,
      website: 'https://osse.dc.gov',
      phone: '202-727-6436',
    },
    {
      id: 'dc-dcha',
      name: 'District of Columbia Housing Authority',
      scope: 'state',
      city: null,
      website: 'https://www.dchousing.org',
      phone: '202-535-1000',
    },
    {
      id: 'dc-cfsa',
      name: 'Child and Family Services Agency',
      scope: 'state',
      city: null,
      website: 'https://cfsa.dc.gov',
      phone: '202-442-6100',
    },
  ],
  programs: [
    {
      id: 'dc-medicaid',
      name: 'DC Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'dc-dhcf',
      summary:
        'DC Medicaid pays for medical services for people who meet rules published by the Department of Health Care Finance. The Department of Human Services Economic Security Administration accepts the application online at District Direct, by phone, by mail or fax, and at an ESA service center. Screening draft only; the District decides eligibility.',
      whoMayQualify: [
        'District residents who meet the Medicaid eligibility requirements DHCF publishes',
        'Children, pregnant women, parents and caretaker relatives, and adults, including people who are aged, blind, or disabled, are groups DHCF describes',
      ],
      applyUrl: 'https://districtdirect.dc.gov',
      phone: '202-727-5355',
    },
    {
      id: 'dc-chip',
      name: 'DC Healthy Families',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'dc-dhcf',
      summary:
        'DC Healthy Families is the children’s health coverage name listed for the District, and DHCF states that its application is the same process used to apply for DC Medicaid. DHCF’s infants and children page describes medical coverage for District children under 21 and publishes income limits that differ for ages 0 through 18 and ages 19 and 20. Apply online at District Direct or by phone at the ESA Public Benefits Call Center. Screening draft only; the District decides whether a child is approved and for which coverage group.',
      whoMayQualify: [
        'Children under 21 who live in the District',
        'U.S. citizens or children with an immigration status DHCF treats as eligible',
        'Children ages 0 through 18 in households within the income limit DHCF publishes for that group (the infants and children page lists 319% of the federal poverty level plus a 5% disregard)',
        'Young people ages 19 and 20 in households within the separate limit that page lists (216% of the federal poverty level plus a 5% disregard)',
      ],
      applyUrl: 'https://districtdirect.dc.gov',
      phone: '202-727-5355',
    },
    {
      id: 'dc-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'dc-esa',
      summary:
        'SNAP, run by the DC Department of Human Services, provides monthly benefits on an EBT card to buy food. DHS states that eligibility and the benefit amount depend on income, expenses, and household size, and that most District applicants are found categorically eligible. The SNAP page points applicants to the public benefits application, which is submitted through District Direct. Screening draft only; DHS decides eligibility.',
      whoMayQualify: [
        'People who live in the District and apply as a household that buys and prepares meals together',
        'Households that meet the gross and net income limits DHS publishes; the eligibility page describes those limits as 130% and 100% of the federal poverty level for October 1, 2026 through September 30, 2027',
        'Households with a person age 60 or older or a person with a disability, which DHS says need to meet only the net income limit',
        'Households receiving TANF or SSI, which DHS describes as categorically eligible for SNAP',
      ],
      applyUrl: 'https://districtdirect.dc.gov',
      phone: '202-727-5355',
    },
    {
      id: 'dc-tanf',
      name: 'Temporary Cash Assistance for Needy Families (TANF)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'dc-esa',
      summary:
        'The District’s TANF program provides cash assistance and supportive services to families DHS describes as income-eligible with a child in the home. Apply through District Direct or the public benefits application accepted by the Economic Security Administration. Screening draft only; DHS decides eligibility.',
      whoMayQualify: [
        'Families in the District with a child in the home',
        'Households that meet the income rules DHS uses for TANF',
      ],
      applyUrl: 'https://districtdirect.dc.gov',
      phone: '202-727-5355',
    },
    {
      id: 'dc-liheap',
      name: 'Low-Income Home Energy Assistance Program (LIHEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'dc-doee',
      summary:
        'LIHEAP, run by the Department of Energy and Environment, helps income-eligible District households with heating and cooling costs. DOEE states that a regular benefit is a one-time payment between $250 and $1,800 based on household size, income, heating source, and type of dwelling, and that DOEE is the only entity authorized to accept the application. Apply through the online portal linked from the DOEE LIHEAP page. Screening draft only; DOEE decides eligibility.',
      whoMayQualify: [
        'District households that need help with heating or cooling costs',
        'Households that meet the income guidelines DOEE publishes on its LIHEAP page',
      ],
      applyUrl: 'https://dc-ecosproduction.azurewebsites.us/login.aspx',
      phone: '202-737-4404',
    },
    {
      id: 'dc-child-care-subsidy',
      name: 'DC Child Care Subsidy Program',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'dc-osse',
      summary:
        'The DC Child Care Subsidy Program, run by the Office of the State Superintendent of Education, helps families pay for child care. OSSE states that a waitlist is in effect for new applicants and that families found eligible are assigned a priority group. Families may apply online through the DC Family Child Care Subsidy Portal. Screening draft only; OSSE and DHS decide eligibility and enrollment.',
      whoMayQualify: [
        'DC families with low or moderate incomes, or other circumstances OSSE describes as a need for child care assistance',
        'Families applying for care at a licensed child development facility that accepts the subsidy, or with an in-home provider, under the rules OSSE publishes',
      ],
      applyUrl: 'https://data.osse.dc.gov/childcare-subsidy/',
      phone: '202-727-6436',
    },
    {
      id: 'dc-public-housing',
      name: 'Public Housing',
      scope: 'state',
      city: null,
      category: 'housing',
      agencyId: 'dc-dcha',
      summary:
        'DCHA administers the federally funded Public Housing program and describes it as safe, quality, affordable housing for extremely low- to moderate-income residents and people with disabilities in the District. DCHA states that the public housing waitlist is closed to new applicants and that existing applicants can check or update status through RentCafe. Screening draft only; a closed waitlist is not a finding about a household, and DCHA decides eligibility when it accepts applications.',
      whoMayQualify: [
        'Extremely low- to moderate-income District residents, and persons with disabilities, under the public housing rules DCHA publishes',
        'New applications are not being accepted while DCHA states the public housing waitlist is closed',
      ],
      applyUrl: 'https://www.dchousing.org/public-housing-overview/',
      phone: '202-535-1000',
    },
    {
      id: 'dc-housing-choice-voucher',
      name: 'Housing Choice Voucher Program',
      scope: 'state',
      city: null,
      category: 'housing',
      agencyId: 'dc-dcha',
      summary:
        'DCHA’s Housing Choice Voucher Program is federally funded rental assistance that helps eligible households afford housing in the District’s private rental market. DCHA states that the HCVP waitlist is closed to new applicants and that existing applicants can check or update status through RentCafe. Screening draft only; DCHA decides eligibility when it pulls applicants from the waitlist.',
      whoMayQualify: [
        'Extremely low- through moderate-income individuals and families in the District, under the voucher rules DCHA publishes',
        'New applications are not being accepted while DCHA states the Housing Choice Voucher Program waitlist is closed',
      ],
      applyUrl: 'https://www.dchousing.org/voucher-rental-assistance-programs-overview/',
      phone: '202-535-1000',
    },
    {
      id: 'dc-grandparent-caregiver',
      name: 'Grandparent Caregiver Program',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'dc-cfsa',
      summary:
        'The Grandparent Caregiver Program, run by the Child and Family Services Agency, provides monthly financial assistance to a District resident raising a grandchild, great-grandchild, great-niece, or great-nephew who lives with them. CFSA states that the program is for caregivers not involved in the child welfare system and directs applications to Kinship Navigator. Screening draft only; CFSA decides the subsidy.',
      whoMayQualify: [
        'A District resident raising a grandchild, great-grandchild, great-niece, or great-nephew who lives with them',
        'Caregivers CFSA describes as not involved in the child welfare system',
        'Households that meet the relationship and income rules CFSA publishes for the program',
      ],
      applyUrl: 'https://www.kinshipdc.org/apply',
      phone: '202-442-6009',
    },
    {
      id: 'dc-close-relative-caregiver',
      name: 'Close Relative Caregiver Program',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'dc-cfsa',
      summary:
        'The Close Relative Caregiver Program, run by the Child and Family Services Agency, provides monthly financial assistance to a District resident raising a sibling, niece, nephew, or cousin who lives with them. CFSA states that the program is for caregivers not involved in the child welfare system and directs applications to Kinship Navigator. Screening draft only; CFSA decides the subsidy.',
      whoMayQualify: [
        'A District resident raising a sibling, niece, nephew, or cousin who lives with them',
        'Caregivers CFSA describes as not involved in the child welfare system',
        'Households that meet the relationship and income rules CFSA publishes for the program',
      ],
      applyUrl: 'https://www.kinshipdc.org/apply',
      phone: '1-866-326-5461',
    },
  ],
};

export default catalog;
