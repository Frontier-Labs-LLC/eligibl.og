/**
 * Nebraska aid screening catalog.
 * Drafted 2026-12-13 from pages published by the Nebraska Department of
 * Health and Human Services, iServe Nebraska, the City of Omaha Planning
 * Department, and the City of Lincoln Urban Development Department.
 * Screening draft. The agency that runs each program decides eligibility.
 */

const catalog = {
  stateCode: 'NE',
  stateName: 'Nebraska',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'ne-dhhs',
      name: 'Nebraska Department of Health and Human Services',
      scope: 'state',
      city: null,
      website: 'https://dhhs.ne.gov/',
      phone: '(402) 471-3121',
    },
    {
      id: 'omaha-hcd',
      name: 'Omaha Planning Department, Housing and Community Development Division',
      scope: 'city',
      city: 'Omaha',
      website: 'https://planning.omaha.gov/housing-and-community-development-division/',
      phone: '(402) 444-5150',
    },
    {
      id: 'lincoln-urban-development',
      name: 'Lincoln Urban Development Department',
      scope: 'city',
      city: 'Lincoln',
      website: 'https://www.lincoln.ne.gov/City/Departments/Urban-Development',
      phone: '(402) 441-7606',
    },
  ],
  programs: [
    {
      id: 'ne-medicaid',
      name: 'Nebraska Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'ne-dhhs',
      summary:
        'Nebraska Medicaid pays for covered medical care for people who meet a coverage group and the income rules for that group. Adults ages 19 to 64 who do not fit another Medicaid category are screened as Heritage Health Adult. People with Medicare are not screened for Heritage Health Adult. DHHS publishes that adult group at 133% of the federal poverty level, and an extra 5% income disregard may apply to some groups. Apply on iServe Nebraska, by phone, or at a local DHHS office.',
      whoMayQualify: [
        'Adults ages 19 to 64 who are not eligible for another Medicaid category',
        'Children 18 and younger, pregnant women, and parents or caretakers',
        'People 65 or older, and people under 65 who have a disability or are visually impaired under Social Security guidelines',
        'Former foster care youth',
      ],
      applyUrl: 'https://iserve.nebraska.gov/apply/start',
      phone: '(855) 632-7633',
    },
    {
      id: 'ne-chip',
      name: "Children's Health Insurance Program (CHIP)",
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'ne-dhhs',
      summary:
        'CHIP covers children age 18 and younger in Nebraska who are uninsured and do not qualify for Medicaid. It uses the same covered services as Nebraska Medicaid. DHHS publishes the CHIP income level at 213% of the federal poverty level. 599 CHIP is a related coverage type for prenatal and delivery care when the pregnant woman is not eligible for Medicaid, published at 197% of the federal poverty level. The same iServe application is used for Medicaid and CHIP.',
      whoMayQualify: [
        'Children age 18 and younger who do not qualify for Medicaid',
        'Children who do not have other health insurance',
        'Households within the CHIP income level DHHS publishes (213% of the federal poverty level)',
      ],
      applyUrl: 'https://iserve.nebraska.gov/apply/start',
      phone: '(855) 632-7633',
    },
    {
      id: 'ne-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'ne-dhhs',
      summary:
        'SNAP helps households buy food. Benefits are issued on an EBT card. A household is one person, or people who buy and prepare food together. DHHS standards effective October 1, 2026 use a 130% of poverty gross-income test for most households and a 165% test for Expanded Resource Program households. Resource limits on that standard are $4,750 when someone in the household is elderly or disabled, $3,000 for other households, and $25,000 for Expanded Resource Program households. Work rules, including rules for adults without dependents, can also apply.',
      whoMayQualify: [
        'Households that buy and prepare food together',
        'Households that meet the SNAP income and resource tests for their household type',
        'Nebraska residents who meet citizenship or qualifying noncitizen rules',
      ],
      applyUrl: 'https://iserve.nebraska.gov/apply/start',
      phone: '(800) 383-4278',
    },
    {
      id: 'ne-adc',
      name: 'Aid to Dependent Children (ADC)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'ne-dhhs',
      summary:
        'Aid to Dependent Children is the Nebraska Temporary Assistance for Needy Families program. It provides cash assistance to low-income families with children 18 and younger living in the household. A parent or relative caregiver who is eligible to work must take part in Employment First. Apply on iServe Nebraska. DHHS decides the grant after income, resource, and household rules are reviewed.',
      whoMayQualify: [
        'Families with a child 18 or younger living in the household',
        'Families with low income that meet ADC resource and citizenship or immigration rules',
        'Nebraska residents, including a parent or relative caregiver who can take part in Employment First when required',
      ],
      applyUrl: 'https://iserve.nebraska.gov/apply/start',
      phone: '(800) 383-4278',
    },
    {
      id: 'ne-liheap',
      name: 'Low Income Home Energy Assistance Program (LIHEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'ne-dhhs',
      summary:
        'LIHEAP helps eligible households pay heating and cooling costs. Heating assistance runs October 1 through March 31. Cooling assistance runs June 1 through August 31 and has extra household rules. A household that already has an active or pending Economic Assistance case can request LIHEAP without a new application. Other households apply online, in person at a DHHS office, or by phone. Income limits below are the levels DHHS published for October 1, 2026 through September 30, 2027.',
      whoMayQualify: [
        'Households with income at or below 150% of the federal poverty level',
        'Households that meet LIHEAP citizenship and Nebraska residency rules and are responsible for home energy utilities',
        'For cooling assistance, a household that also includes a child under 6 who receives ADC, a person age 70 or older, a person with a severe heat-related illness verified by a licensed provider, or a person who received a DHHS air conditioner within the prior four years',
      ],
      applyUrl: 'https://iserve.nebraska.gov/apply/start',
      phone: '(800) 383-4278',
    },
    {
      id: 'ne-child-care-subsidy',
      name: 'Child Care Subsidy',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'ne-dhhs',
      summary:
        'The Child Care Subsidy Program helps families pay a DHHS-approved child care provider. The first step is an iServe application and a phone interview. Care is for children age 12 and younger, and it can continue through the rest of an authorization if a child turns 13. A child up to age 19 can be included when care is needed because of a special need. Income guidelines DHHS lists as effective October 1, 2026 start eligibility at 185% of the federal poverty level. Reviews use 200% of poverty, and ongoing eligibility can reach 85% of state median income. Families over 100% of poverty pay a monthly fee of 7% of gross income.',
      whoMayQualify: [
        'Parents who are working, in Employment First, in school or training, attending medical or therapy visits, or ill or injured as confirmed by a doctor',
        'Two-parent families only when both parents are in one of those activities at the same time',
        'Families with a child age 12 or younger, or up to age 19 when the child has a special need that requires care',
        'Families within the Child Care Subsidy income guidelines for initial eligibility',
      ],
      applyUrl: 'https://iserve.nebraska.gov/apply/start',
      phone: '(800) 383-4278',
    },
    {
      id: 'omaha-emergency-repair',
      name: 'Emergency Repair Program',
      scope: 'city',
      city: 'Omaha',
      category: 'housing',
      agencyId: 'omaha-hcd',
      summary:
        'The City of Omaha Emergency Repair Program fixes home problems that threaten the health, safety, and well-being of very low-income households. The city lists furnace, air conditioner, and hot water heater repair or replacement as the eligible work, and it limits the program to households at or below 60% of median family income. The city publishes the program on its homeowner page and takes applications through the Housing and Community Development Division.',
      whoMayQualify: [
        'Households at or below 60% of median family income',
        'Households that need repair or replacement of a furnace, air conditioner, or hot water heater',
        'Households that apply through the Housing and Community Development homeowner repair programs',
      ],
      applyUrl: 'https://planninghcd.cityofomaha.org/for-homeowners',
      phone: '(402) 444-5150 ext. 2029',
    },
    {
      id: 'lincoln-home-rehabilitation',
      name: 'Home Rehabilitation',
      scope: 'city',
      city: 'Lincoln',
      category: 'housing',
      agencyId: 'lincoln-urban-development',
      summary:
        'The Lincoln Home Rehabilitation program offers 0% interest loans so low- and moderate-income homeowners can repair their homes. Direct loans have a minimum payment of $50 a month. Deferred loans postpone payment for two years, and in some cases until the home is sold or is no longer the primary residence of the owner. The owner must live in the property, which can have one to four units, inside the Lincoln city limits. Household income cannot exceed 80% of the Lincoln median income, and every household member must be a U.S. citizen or a qualified alien. Because funding is limited, the city is funding only Tier 1 projects. Submit the application linked from the Lincoln Home Rehabilitation page in person, by mail, or by email.',
      whoMayQualify: [
        'Homeowners who live in a one- to four-unit property inside the Lincoln city limits',
        'Households whose annual income does not exceed 80% of the Lincoln median income',
        'Households in which every member is a U.S. citizen or a qualified alien',
      ],
      applyUrl: 'https://www.lincoln.ne.gov/City/Departments/Urban-Development/Housing/Home-Rehabilitation',
      phone: '(402) 441-5668',
    },
  ],
};

export default catalog;
