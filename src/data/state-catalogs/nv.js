/**
 * Nevada screening catalog. Drafted 2026-12-13 from public state, county, and city pages.
 * A match here is not an eligibility decision. The office that runs the program decides.
 *
 * Clark County programs are listed for both Las Vegas and Henderson because both cities
 * are in Clark County and the county publishes the program for county residents.
 * City of Las Vegas repair programs are limited to the city limits, not the county.
 */

const CLARK_PHONE = '702-455-4270';
const CLARK_PORTAL = 'https://chap.clarkcountynv.gov/';

function clarkProgram(id, city, name, summary, whoMayQualify, applyUrl) {
  return {
    id,
    name,
    scope: 'city',
    city,
    category: 'housing',
    agencyId: 'nv-clark-social-services',
    summary,
    whoMayQualify,
    applyUrl,
    phone: CLARK_PHONE,
  };
}

const catalog = {
  stateCode: 'NV',
  stateName: 'Nevada',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'nv-dss',
      name: 'Nevada Division of Social Services',
      scope: 'state',
      city: null,
      website: 'https://www.dss.nv.gov',
      phone: '1-800-992-0900',
    },
    {
      id: 'nv-clark-social-services',
      name: 'Clark County Social Services',
      scope: 'city',
      city: null,
      website: 'https://www.clarkcountynv.gov/residents/assistance_programs/',
      phone: CLARK_PHONE,
    },
    {
      id: 'nv-washoe-hsa',
      name: 'Washoe County Human Services Agency',
      scope: 'city',
      city: 'Reno',
      website: 'https://www.washoecounty.gov/hsa/',
      phone: '775-328-2700',
    },
    {
      id: 'nv-las-vegas-neighborhood-services',
      name: 'City of Las Vegas Department of Neighborhood Services',
      scope: 'city',
      city: 'Las Vegas',
      website: 'https://www.lasvegasnevada.gov/Government/Departments/Neighborhood-Services/Housing-Services',
      phone: '702-229-7444',
    },
    {
      id: 'nv-henderson-utility-services',
      name: 'City of Henderson Utility Services',
      scope: 'city',
      city: 'Henderson',
      website: 'https://www.cityofhenderson.com/government/departments/utility-services/customer-care-center',
      phone: '702-267-5900',
    },
    {
      id: 'nv-reno-housing',
      name: 'City of Reno Housing and Neighborhood Development',
      scope: 'city',
      city: 'Reno',
      website: 'https://www.reno.gov/government/departments/housing-neighborhood-development/',
      phone: '775-334-3310',
    },
  ],
  programs: [
    {
      id: 'nv-medicaid',
      name: 'Nevada Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'nv-dss',
      summary:
        'Screening draft. Nevada Medicaid is the state Medicaid program. The Division of Social Services determines eligibility for low-income individuals and families, children, Nevada Check Up, and Medical Assistance to the Aged, Blind, and Disabled. Apply through Access Nevada or with the paper Application for Health Insurance. The division decides.',
      whoMayQualify: [
        'People who live in Nevada',
        'Adults, children, pregnant people, seniors, and people with disabilities who meet the income rules for their Medicaid group',
        'Lawfully residing children and pregnant people, whom Access Nevada says may qualify with no waiting period',
      ],
      applyUrl: 'https://accessnevada.nv.gov/public/landing-page',
      phone: '1-800-992-0900',
    },
    {
      id: 'nv-chip',
      name: 'Nevada Check Up',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'nv-dss',
      summary:
        'Screening draft. Nevada Check Up is Nevada\'s Children\'s Health Insurance Program for uninsured children from birth through age 18. The Division of Social Services determines eligibility. The program page says the only enrollee cost is a quarterly premium of $25, $50, or $80 per family, and that American Indian and Alaska Native children are exempt from that premium. Apply through Access Nevada. The division decides.',
      whoMayQualify: [
        'Uninsured children from birth through age 18 who live in Nevada',
        'Children in families with lower income who may be over the Medicaid limit for that child',
        'American Indian children who are members of federally recognized tribes, and Alaska Native children, who the program page says are exempt from the quarterly premium',
      ],
      applyUrl: 'https://accessnevada.nv.gov/public/landing-page',
      phone: '1-800-992-0900',
    },
    {
      id: 'nv-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'nv-dss',
      summary:
        'Screening draft. SNAP helps a household buy groceries. Benefits are issued on an EBT card. The Division of Social Services says the fastest way to apply is Access Nevada, with a paper application as an alternative. Households with little or no money may be able to get benefits within 7 business days. An approved household is told the monthly amount within 30 business days of the application. The division decides.',
      whoMayQualify: [
        'People who live in Nevada',
        'Households with limited income that need help buying food',
        'Households applying for TANF or Medicaid, which the SNAP page says can apply for SNAP at the same time',
      ],
      applyUrl: 'https://accessnevada.nv.gov/public/landing-page',
      phone: '1-800-992-0900',
    },
    {
      id: 'nv-tanf',
      name: 'Temporary Assistance for Needy Families (TANF)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'nv-dss',
      summary:
        'Screening draft. TANF is Nevada\'s temporary cash assistance for the care of dependent children in their own homes or in the homes of relatives. TANF-NEON is the cash program for households with a work-eligible adult, and those adults have work requirements. Child-only TANF can pay a relative caregiver when no work-eligible adult is in the home. Apply through Access Nevada. The division decides.',
      whoMayQualify: [
        'Families in Nevada caring for a dependent child in the child\'s home',
        'Relative caregivers when a parent is not in the home or is ineligible',
        'Households with very low income',
      ],
      applyUrl: 'https://accessnevada.nv.gov/public/landing-page',
      phone: '1-800-992-0900',
    },
    {
      id: 'nv-liheap',
      name: 'Energy Assistance Program (EAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'nv-dss',
      summary:
        'Screening draft. The Energy Assistance Program is Nevada\'s Low Income Home Energy Assistance Program, also funded by the state Universal Energy Charge. It helps with home heating and electric costs. Eligible households receive one payment a year, usually as a credit on the energy bill. The eligibility page says monthly gross income may not exceed 150 percent of the federal poverty guidelines and posts the dollar chart for the program year. Use the Energy Assistance apply page for the application. The division decides.',
      whoMayQualify: [
        'Households that live in Nevada',
        'Households at least partly responsible for paying a home heating or cooling bill',
        'Households whose gross monthly income is within the Energy Assistance limit the state posts',
      ],
      applyUrl: 'https://www.dss.nv.gov/programs/energy/apply-for-assistance/',
      phone: '1-800-992-0900',
    },
    {
      id: 'nv-ccdp',
      name: 'Child Care and Development Program (CCDP)',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'nv-dss',
      summary:
        'Screening draft. The Child Care and Development Program pays part of the cost of child care based on household income and family size. Each adult who must be in an activity needs an approved reason for care, such as work, looking for work, school, or training. The division says new applications can sit on a waitlist and that there is no set wait time. Apply through Access Nevada. The division decides.',
      whoMayQualify: [
        'Families in Nevada who need child care',
        'Parents or caregivers who are working, looking for work, in school, or in training',
        'Households within the income limit on the Child Care chart the division posts',
      ],
      applyUrl: 'https://accessnevada.nv.gov/public/landing-page',
      phone: '775-684-0625',
    },
    clarkProgram(
      'nv-clark-fas-las-vegas',
      'Las Vegas',
      'Financial Assistance Services',
      'Screening draft. Clark County Social Services Financial Assistance Services helps with rent, a mortgage, or a utility bill that is due. The county page says a one-person household may be eligible for up to $400 a month, plus $135 for each additional person, and that a household is generally helped once every twelve months unless the county finds a barrier to employment or a disability in the Social Security Administration Blue Book. Applications can be submitted in person, by fax, or by mail using the form on that page. The county decides.',
      [
        'People who live in Clark County, including Las Vegas',
        'Households with a rent, mortgage, or utility expense that is due',
      ],
      'https://www.clarkcountynv.gov/residents/assistance_programs/housing-expense-assistance',
    ),
    clarkProgram(
      'nv-clark-fas-henderson',
      'Henderson',
      'Financial Assistance Services',
      'Screening draft. Clark County Social Services Financial Assistance Services helps with rent, a mortgage, or a utility bill that is due. The county page says a one-person household may be eligible for up to $400 a month, plus $135 for each additional person, and that a household is generally helped once every twelve months unless the county finds a barrier to employment or a disability in the Social Security Administration Blue Book. Henderson residents use the same county application as other Clark County residents. The county decides.',
      [
        'People who live in Clark County, including Henderson',
        'Households with a rent, mortgage, or utility expense that is due',
      ],
      'https://www.clarkcountynv.gov/residents/assistance_programs/housing-expense-assistance',
    ),
    clarkProgram(
      'nv-clark-fixed-income-rent-las-vegas',
      'Las Vegas',
      'Fixed Income Rent Assistance Program',
      'Screening draft. The Fixed Income Rent Assistance Program serves Clark County residents who live on a fixed income. The county FAQ says applicants need to show rent arrears and a household member on a fixed income, and that the program can also help with utilities. It says help can last up to 12 months, with an additional month to help a household move to more affordable housing. Apply at the county assistance site. The county decides.',
      [
        'People who live in Clark County, including Las Vegas',
        'Households with someone living on a fixed income, such as Social Security, VA benefits, or a pension',
        'Households that can show rent arrears',
      ],
      CLARK_PORTAL,
    ),
    clarkProgram(
      'nv-clark-fixed-income-rent-henderson',
      'Henderson',
      'Fixed Income Rent Assistance Program',
      'Screening draft. The Fixed Income Rent Assistance Program serves Clark County residents who live on a fixed income. The county FAQ says applicants need to show rent arrears and a household member on a fixed income, and that the program can also help with utilities. It says help can last up to 12 months, with an additional month to help a household move to more affordable housing. Henderson residents apply on the same county site. The county decides.',
      [
        'People who live in Clark County, including Henderson',
        'Households with someone living on a fixed income, such as Social Security, VA benefits, or a pension',
        'Households that can show rent arrears',
      ],
      CLARK_PORTAL,
    ),
    clarkProgram(
      'nv-clark-eviction-prevention-las-vegas',
      'Las Vegas',
      'Eviction Prevention',
      'Screening draft. Clark County Eviction Prevention helps residents who are past due on rent or utilities. The county FAQ says past-due rent help is once per lifetime and can cover up to twelve months of past-due rent and three months of future rent, and that the program can also help with utilities. Applicants generally need current rent arrears and a plan to pay rent going forward. Apply at the county assistance site. The county decides.',
      [
        'People who live in Clark County, including Las Vegas',
        'Households with current rent or utility arrears',
        'Households that can describe how they will pay rent after the assistance',
      ],
      CLARK_PORTAL,
    ),
    clarkProgram(
      'nv-clark-eviction-prevention-henderson',
      'Henderson',
      'Eviction Prevention',
      'Screening draft. Clark County Eviction Prevention helps residents who are past due on rent or utilities. The county FAQ says past-due rent help is once per lifetime and can cover up to twelve months of past-due rent and three months of future rent, and that the program can also help with utilities. Applicants generally need current rent arrears and a plan to pay rent going forward. Henderson residents apply on the same county site. The county decides.',
      [
        'People who live in Clark County, including Henderson',
        'Households with current rent or utility arrears',
        'Households that can describe how they will pay rent after the assistance',
      ],
      CLARK_PORTAL,
    ),
    clarkProgram(
      'nv-clark-senior-fas-las-vegas',
      'Las Vegas',
      'Senior Financial Assistance Services',
      'Screening draft. Senior Financial Assistance Services helps senior households in Clark County avoid eviction or foreclosure. The county apply page describes a one-time payment in a twelve-month period for rent and utilities that are due, not above $550 for the household. Apply at the county assistance site. The county decides.',
      [
        'Senior households that live in Clark County, including Las Vegas',
        'Households facing eviction or foreclosure',
      ],
      CLARK_PORTAL,
    ),
    clarkProgram(
      'nv-clark-senior-fas-henderson',
      'Henderson',
      'Senior Financial Assistance Services',
      'Screening draft. Senior Financial Assistance Services helps senior households in Clark County avoid eviction or foreclosure. The county apply page describes a one-time payment in a twelve-month period for rent and utilities that are due, not above $550 for the household. Henderson residents apply on the same county site. The county decides.',
      [
        'Senior households that live in Clark County, including Henderson',
        'Households facing eviction or foreclosure',
      ],
      CLARK_PORTAL,
    ),
    clarkProgram(
      'nv-clark-wsap-las-vegas',
      'Las Vegas',
      'Welfare Set Aside Program (WSAP)',
      'Screening draft. The Welfare Set Aside Program provides emergency help with rent, utilities, and a mortgage for low-income households in Clark County. The county apply page says assistance may cover one month of rent per issuance, up to five issuances in a grant year while funds remain. Apply at the county assistance site. The county decides.',
      [
        'Low-income households that live in Clark County, including Las Vegas',
        'Households that need emergency help with rent, utilities, or a mortgage',
      ],
      CLARK_PORTAL,
    ),
    clarkProgram(
      'nv-clark-wsap-henderson',
      'Henderson',
      'Welfare Set Aside Program (WSAP)',
      'Screening draft. The Welfare Set Aside Program provides emergency help with rent, utilities, and a mortgage for low-income households in Clark County. The county apply page says assistance may cover one month of rent per issuance, up to five issuances in a grant year while funds remain. Henderson residents apply on the same county site. The county decides.',
      [
        'Low-income households that live in Clark County, including Henderson',
        'Households that need emergency help with rent, utilities, or a mortgage',
      ],
      CLARK_PORTAL,
    ),
    {
      id: 'nv-washoe-rental-deposit',
      name: 'Rental and Deposit Assistance Program',
      scope: 'city',
      city: 'Reno',
      category: 'housing',
      agencyId: 'nv-washoe-hsa',
      summary:
        'Screening draft. The Washoe County Rental and Deposit Assistance Program, funded by the Low-Income Housing Trust Fund, can help with rent, a security deposit, or a utility bill. The county says requests are taken only by phone, funding is limited and not guaranteed, and assistance may cover only part of an eligible expense. Call 775-337-4427. The county decides.',
      whoMayQualify: [
        'People who live in Washoe County, including Reno',
        'Households with annual gross income at or below the low-income guideline the county uses',
        'Households whose rent is at or below fair market value and who can remain stable after the help',
      ],
      applyUrl: 'https://www.washoecounty.gov/hsa/adult_services/programs_and_services/rental_assistance/index.php',
      phone: '775-337-4427',
    },
    {
      id: 'nv-reno-rental-deposit',
      name: 'Rental and Deposit Assistance',
      scope: 'city',
      city: 'Reno',
      category: 'housing',
      agencyId: 'nv-reno-housing',
      summary:
        'Screening draft. The City of Reno Housing and Neighborhood Development department accepts rental and deposit assistance requests. The city page lists walk-in hours and the documents to bring, including identification, Social Security cards, income, bank statements, a financial hardship, and a signed lease or move-in cost sheet. The online start is the city rental assistance portal. The city decides.',
      whoMayQualify: [
        'People who live in Reno',
        'Households that need help with rent or a security deposit',
        'Households that can document income and a financial hardship',
      ],
      applyUrl: 'https://portal.neighborlysoftware.com/ERAP-RENONV/Participant',
      phone: '775-334-3310',
    },
    {
      id: 'nv-reno-disaster-recovery',
      name: 'AB 540 Disaster Recovery Assistance',
      scope: 'city',
      city: 'Reno',
      category: 'housing',
      agencyId: 'nv-reno-housing',
      summary:
        'Screening draft. The City of Reno AB 540 Disaster Recovery Assistance Program offers short-term rental assistance for residents affected by the Bug, Fred Mountain, or Hawk fires. The city page says the help is for renters with a disaster-related housing need, and that homeowners may be helped only for short-term motel or deposit assistance. Call the housing staff number on that page, 775-541-8926. The city decides.',
      whoMayQualify: [
        'People affected by the Bug, Fred Mountain, or Hawk fire',
        'Households that can show a disaster-related need and meet the income and housing rules on the city page',
      ],
      applyUrl: 'https://www.reno.gov/government/departments/housing-neighborhood-development/disaster-recovery-assistance.php',
      phone: '775-541-8926',
    },
    {
      id: 'nv-las-vegas-shift',
      name: 'Safe Home Improvements Funding and Training (SHIFT)',
      scope: 'city',
      city: 'Las Vegas',
      category: 'housing',
      agencyId: 'nv-las-vegas-neighborhood-services',
      summary:
        'Screening draft. SHIFT helps eligible homeowners in the city of Las Vegas repair, improve, or remove health and safety hazards and address zoning or municipal code issues. The city says only residents inside the Las Vegas city limits may participate. Apply through the city housing portal or call 702-229-7444. The city decides.',
      whoMayQualify: [
        'Homeowners who live inside the city of Las Vegas',
        'Households that need help fixing a health, safety, or code problem at the home',
      ],
      applyUrl: 'https://portal.neighborlysoftware.com/HCD-LASVEGASNV/Participant',
      phone: '702-229-7444',
    },
    {
      id: 'nv-las-vegas-housing-rehabilitation',
      name: 'Housing Rehabilitation Program',
      scope: 'city',
      city: 'Las Vegas',
      category: 'housing',
      agencyId: 'nv-las-vegas-neighborhood-services',
      summary:
        'Screening draft. The City of Las Vegas Housing Rehabilitation Program pays for critical home repairs that correct health, safety, and energy-conservation problems for low- and moderate-income owners who cannot pay for the work. The city says only residents inside the Las Vegas city limits may participate. Apply through the city housing portal or call 702-229-7444. The city decides.',
      whoMayQualify: [
        'Homeowners who live inside the city of Las Vegas',
        'Low- or moderate-income households that need critical repairs and cannot pay for them',
      ],
      applyUrl: 'https://portal.neighborlysoftware.com/HCD-LASVEGASNV/Participant',
      phone: '702-229-7444',
    },
    {
      id: 'nv-las-vegas-older-adult-home-mod',
      name: 'Older Adults Home Modification Program',
      scope: 'city',
      city: 'Las Vegas',
      category: 'housing',
      agencyId: 'nv-las-vegas-neighborhood-services',
      summary:
        'Screening draft. The City of Las Vegas Older Adults Home Modification Program provides home changes that reduce fall risk and support daily living. The city page says qualified participants may receive up to $5,000, based on an in-home assessment by a licensed occupational therapist. Apply through the city housing portal or call 702-229-7444 for a paper application. The city decides.',
      whoMayQualify: [
        'People age 62 or older who live inside the city of Las Vegas',
        'Households with income at or below 80 percent of area median income',
      ],
      applyUrl: 'https://portal.neighborlysoftware.com/HCD-LASVEGASNV/Participant',
      phone: '702-229-7444',
    },
    {
      id: 'nv-henderson-low-income-utility-discount',
      name: 'Low-Income Discount Program',
      scope: 'city',
      city: 'Henderson',
      category: 'utilities',
      agencyId: 'nv-henderson-utility-services',
      summary:
        'Screening draft. The City of Henderson Low-Income Discount Program waives the monthly basic water and sewer service charge for customers enrolled in the Nevada Energy Assistance Program. The discount starts with the next bill and is not applied to past bills. Customers requalify each year with a current EAP award letter, using Online Forms in the utility Customer Portal. The city decides.',
      whoMayQualify: [
        'The primary account holder on a Henderson water and sewer account who lives in Henderson',
        'Customers currently enrolled in the Nevada Energy Assistance Program',
      ],
      applyUrl: 'https://www.cityofhenderson.com/government/departments/utility-services/customer-care-center/utility-assistance',
      phone: '702-267-5900',
    },
    {
      id: 'nv-henderson-disability-utility-discount',
      name: 'Disability Discount Program',
      scope: 'city',
      city: 'Henderson',
      category: 'utilities',
      agencyId: 'nv-henderson-utility-services',
      summary:
        'Screening draft. The City of Henderson Disability Discount Program waives the monthly basic water and sewer service charge for a customer who is permanently disabled. The discount starts with the next bill and is not applied to past bills. Apply with proof of permanent disability through Online Forms in the utility Customer Portal. The city decides.',
      whoMayQualify: [
        'The primary account holder is permanently disabled',
        'The utility account serves that person\'s primary residence in Henderson',
      ],
      applyUrl: 'https://www.cityofhenderson.com/government/departments/utility-services/customer-care-center/utility-assistance',
      phone: '702-267-5900',
    },
  ],
};

export default catalog;
