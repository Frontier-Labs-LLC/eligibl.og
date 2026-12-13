/**
 * South Dakota benefit catalog.
 * Screening draft dated 2026-12-13. Not an eligibility decision.
 * Phones and URLs are taken from South Dakota Department of Social Services
 * pages and from city pages for Sioux Falls and Rapid City.
 */
const catalog = {
  stateCode: 'SD',
  stateName: 'South Dakota',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'sd-dss',
      name: 'South Dakota Department of Social Services',
      scope: 'state',
      city: null,
      website: 'https://dss.sd.gov/',
      phone: '605-773-3165',
    },
    {
      id: 'sioux-falls-housing',
      name: 'Sioux Falls Housing & Neighborhoods',
      scope: 'city',
      city: 'Sioux Falls',
      website: 'https://www.siouxfalls.gov/resident-services/housing-neighborhoods/housing',
      phone: '605-367-8180',
    },
    {
      id: 'rapid-city-public-works',
      name: 'Rapid City Public Works',
      scope: 'city',
      city: 'Rapid City',
      website: 'https://www.rcgov.org/departments/public-works.html',
      phone: '605-791-5577',
    },
  ],
  programs: [
    {
      id: 'sd-medicaid',
      name: 'South Dakota Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'sd-dss',
      summary:
        'South Dakota Medicaid pays for medically necessary care for people who fall into a coverage group and meet that group’s financial and non-financial rules. Adults ages 19 through 64 may qualify under the adult group, and other groups cover low-income families, pregnant people, children, and some older adults and people with disabilities. Apply online for medical assistance through the South Dakota Benefits Eligibility and Enrollment System. Screening draft only; DSS decides eligibility.',
      whoMayQualify: [
        'Adults ages 19 through 64 who meet the adult-group income limits and other general eligibility requirements',
        'A parent or caretaker relative living with a dependent child, if the family meets the low-income families income limits',
        'Pregnant people who meet the pregnancy coverage income and resource limits',
        'Children under 19, who are reviewed for Medicaid or the Children’s Health Insurance Program',
        'People who are 65 or older, or who are blind or disabled, and who need a nursing-facility level of care and meet income and resource limits',
      ],
      applyUrl: 'https://eaportal.sd.gov/',
      phone: '1-877-999-5612',
    },
    {
      id: 'sd-chip',
      name: 'Children’s Health Insurance Program (CHIP)',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'sd-dss',
      summary:
        'The South Dakota Children’s Health Insurance Program, called CHIP, covers check-ups, well-child care, dental, and vision for children and youth. Children must be under 19 and live in South Dakota. Children with or without private insurance may qualify under separate income guidelines. Medical assistance, including CHIP, is filed online through the same benefits portal as Medicaid. Screening draft only; DSS decides eligibility.',
      whoMayQualify: [
        'Children under 19 who currently live in South Dakota',
        'Children without private health insurance whose household income is within the CHIP limit DSS publishes for that group',
        'Children who already have private health insurance, under a lower CHIP income limit than uninsured children',
      ],
      applyUrl: 'https://eaportal.sd.gov/',
      phone: '1-877-999-5612',
    },
    {
      id: 'sd-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'sd-dss',
      summary:
        'SNAP helps low-income households buy food. Benefits are issued on an EBT card. DSS uses a gross-income test at 130 percent of poverty and a net-income test at 100 percent of poverty. Households can apply online, at a local DSS office, or by mail, and an interview is required. Some households with an immediate need can receive benefits within a few days. Screening draft only; DSS decides eligibility.',
      whoMayQualify: [
        'Households whose gross monthly income is at or below 130 percent of the federal poverty level',
        'Households whose net monthly income is at or below 100 percent of the federal poverty level',
        'Households that can show identity, residency, and income',
        'Households with an immediate need, who may be screened for faster benefits',
      ],
      applyUrl: 'https://eaportal.sd.gov/',
      phone: '1-877-999-5612',
    },
    {
      id: 'sd-tanf',
      name: 'Temporary Assistance for Needy Families (TANF)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'sd-dss',
      summary:
        'TANF provides temporary monthly financial help and work support to families with children who have serious financial need. It is a work program, with a 60-month lifetime limit for an adult. DSS says a TANF request must be a paper application (DSS-EA-301); medical and SNAP can be filed online, but TANF cannot. Mail, fax, or take the application to a local DSS office. An interview is required. Screening draft only; DSS decides eligibility.',
      whoMayQualify: [
        'Families with a child under 18, or under 19 if the child is a full-time high school student',
        'The child lives with a relative and lacks parental support because a parent has died, is absent, is physically or mentally incapacitated, or is unemployed',
        'Families with serious financial need that meet TANF income and resource rules',
      ],
      applyUrl: 'https://dss.sd.gov/formsandpubs/docs/gen/301application.pdf',
      phone: '605-773-4678',
    },
    {
      id: 'sd-lieap',
      name: 'Low Income Energy Assistance Program (LIEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'sd-dss',
      summary:
        'LIEAP helps low-income households pay home heating costs. If approved, the payment goes to the energy supplier. The household must apply, stay within the gross-income guidelines for its size, and be responsible for heating costs, including heat paid in rent. Everyone in the home age 18 or older must sign. A household can receive state LIEAP for only one home in a program year and cannot receive both state and tribal energy assistance in the same year. Screening draft only; DSS decides eligibility.',
      whoMayQualify: [
        'Households responsible for home heating costs paid to a supplier, to a landlord, or as part of rent',
        'Households whose gross income does not exceed the heating-season income guidelines DSS publishes for their household size',
        'Households that have not already received state or tribal energy assistance for another home in the same program year',
      ],
      applyUrl: 'https://www.sd.gov/cs?id=sc_cat_item&sys_id=a254bd6edbf7f410b2fb93d4f3961974',
      phone: '1-800-233-8503',
    },
    {
      id: 'sd-child-care',
      name: 'Child Care Assistance Program',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'sd-dss',
      summary:
        'Child Care Assistance helps low-income families pay a child care provider while parents work, attend school, or both. The payment goes to a provider who meets program rules, and the family may have a copayment based on income and family size. DSS uses a sliding fee scale based on the federal poverty level and family size. Families can apply online or with the Child Care Assistance application. Screening draft only; DSS decides eligibility.',
      whoMayQualify: [
        'Families with income within the Child Care Assistance guidelines',
        'Each parent is working, in school, or both for at least 80 hours a month',
        'A parent attending college, a university, or a technical institute for at least 12 semester credit hours',
        'A parent who is a high school or GED student',
        'Care is with a licensed or registered provider, certain relatives, an in-home provider, or a family friend who cares only for that family’s children, and the provider is at least 18',
      ],
      applyUrl: 'https://eaportal.sd.gov/',
      phone: '1-800-227-3020',
    },
    {
      id: 'sioux-falls-single-family-rehabilitation',
      name: 'Single-Family Rehabilitation Program',
      scope: 'city',
      city: 'Sioux Falls',
      category: 'housing',
      agencyId: 'sioux-falls-housing',
      summary:
        'The City of Sioux Falls Housing division offers financial assistance so low- and moderate-income homeowners can keep a single-family home in decent, safe, and sanitary condition. Income is verified. The city publishes household income limits for this program, including a limit at 80 percent of area median income. Start with Housing & Neighborhoods; the city page does not publish a separate online application. Screening draft only; the city decides eligibility.',
      whoMayQualify: [
        'Low- and moderate-income homeowners in Sioux Falls',
        'Households whose income is within the city’s published limit for Single-Family Rehabilitation, up to 80 percent of area median income',
        'Owner-occupants who need help keeping a single-family home decent, safe, and sanitary',
      ],
      applyUrl: 'https://www.siouxfalls.gov/resident-services/housing-neighborhoods/housing',
      phone: '605-367-8180',
    },
    {
      id: 'sioux-falls-mobile-home-repair',
      name: 'Mobile Home Repair Program',
      scope: 'city',
      city: 'Sioux Falls',
      category: 'housing',
      agencyId: 'sioux-falls-housing',
      summary:
        'The City of Sioux Falls provides financial assistance for repairs to mobile homes occupied by low- and moderate-income residents. The program is income-verified under the same housing income limits the city publishes for Single-Family Rehabilitation, Mobile Home Repair, and Neighborhood Revitalization. Start with Housing & Neighborhoods. Screening draft only; the city decides eligibility.',
      whoMayQualify: [
        'Low- and moderate-income Sioux Falls residents who need repair assistance for a mobile home',
        'Households whose income is within the city’s published housing-program limits, up to 80 percent of area median income',
      ],
      applyUrl: 'https://www.siouxfalls.gov/resident-services/housing-neighborhoods/housing',
      phone: '605-367-8180',
    },
    {
      id: 'rapid-city-utility-rate-relief',
      name: 'Utility Rate Relief Program',
      scope: 'city',
      city: 'Rapid City',
      category: 'utilities',
      agencyId: 'rapid-city-public-works',
      summary:
        'Rapid City Public Works offers a 25 percent reduction on monthly city utility charges for eligible senior citizens and people with disabilities. The applicant must pay the city utility bill and live in the home. New applications are accepted any time. Approved reductions last until the next renewal date, which the city sets as April 30 of odd-numbered years. Download or request the application from the city program page. Screening draft only; the city decides eligibility.',
      whoMayQualify: [
        'The applicant is 65 or older, or has a disability as defined by the Social Security Act',
        'Household income is below the HUD very-low-income limit for the Rapid City metro area',
        'The applicant is the person responsible for paying the utility bill directly to the City of Rapid City',
        'The property is the applicant’s primary residence',
      ],
      applyUrl: 'https://www.rcgov.org/departments/public-works/water-division/urr-587.html',
      phone: '605-791-5577',
    },
  ],
};

export default catalog;
