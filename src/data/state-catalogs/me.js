/**
 * Maine screening catalog. Drafted 2026-12-13 from public agency pages.
 * A match here is not an eligibility decision.
 */
const catalog = {
  stateCode: 'ME',
  stateName: 'Maine',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'me-dhhs-ofi',
      name: 'Maine Department of Health and Human Services, Office for Family Independence',
      scope: 'state',
      city: null,
      website: 'https://www.maine.gov/dhhs/ofi',
      phone: '1-855-797-4357',
    },
    {
      id: 'me-dhhs-oms',
      name: 'Maine Department of Health and Human Services, Office of MaineCare Services',
      scope: 'state',
      city: null,
      website: 'https://www.maine.gov/dhhs/oms',
      phone: '1-800-977-6740',
    },
    {
      id: 'me-dhhs-ocfs',
      name: 'Maine Department of Health and Human Services, Office of Child and Family Services',
      scope: 'state',
      city: null,
      website: 'https://www.maine.gov/dhhs/ocfs',
      phone: '1-877-680-5866',
    },
    {
      id: 'me-mainehousing',
      name: 'MaineHousing',
      scope: 'state',
      city: null,
      website: 'https://www.mainehousing.org',
      phone: '1-800-452-4668',
    },
    {
      id: 'portland-social-services',
      name: 'City of Portland Social Services Division',
      scope: 'city',
      city: 'Portland',
      website: 'https://www.portlandmaine.gov/social-services',
      phone: '207-482-5131',
    },
    {
      id: 'lewiston-social-services',
      name: 'City of Lewiston Social Services Department',
      scope: 'city',
      city: 'Lewiston',
      website: 'https://www.lewistonmaine.gov/293/Social-Services',
      phone: '207-513-3130',
    },
  ],
  programs: [
    {
      id: 'me-mainecare',
      name: 'MaineCare',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'me-dhhs-ofi',
      summary:
        'MaineCare is Maine Medicaid. The Office for Family Independence decides eligibility, and the Office of MaineCare Services runs coverage after enrollment. Adults, pregnant people, seniors, and people with disabilities may be screened, and children are screened on the same application. Income limits differ by group and are published on the MaineCare page.',
      whoMayQualify: [
        'Adults ages 21 through 64',
        'Pregnant people',
        'People who are elderly or who have a disability',
        'Young adults who were in foster care',
        'People who need long-term care, including a nursing facility, residential care, or in-home nursing',
      ],
      applyUrl: 'https://www.mymaineconnection.gov/benefits/s/?language=en_US',
      phone: '1-855-797-4357',
    },
    {
      id: 'me-chip',
      name: 'MaineCare for Children (CHIP)',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'me-dhhs-ofi',
      summary:
        'Health coverage for children and young adults under 21 is MaineCare, including coverage funded by the Children\'s Health Insurance Program. Maine moved the separate Cub Care program for children into MaineCare. An adopted MaineCare rule set the children\'s income standard at 300% of the federal poverty level, retroactive to October 1, 2023. A separate CHIP group remains for coverage from conception to the end of pregnancy. Families use the same My Maine Connection application.',
      whoMayQualify: [
        'Children and young adults under 21',
        'Maine residents',
        'Households within the children\'s MaineCare income guidelines published by the Office for Family Independence',
      ],
      applyUrl: 'https://www.mymaineconnection.gov/benefits/s/?language=en_US',
      phone: '1-855-797-4357',
    },
    {
      id: 'me-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'me-dhhs-ofi',
      summary:
        'SNAP, published by the Office for Family Independence, provides a monthly benefit to help low-income households buy food. The office\'s current gross-income chart is labeled 200% of the federal poverty level, and some households above that gross limit may still be eligible. Every application must receive a decision.',
      whoMayQualify: [
        'Maine residents',
        'Households at or below the gross monthly income limit on the current Office for Family Independence chart',
        'Some households above that gross limit when other SNAP income and expense rules are met',
      ],
      applyUrl: 'https://www.mymaineconnection.gov/benefits/s/?language=en_US',
      phone: '1-855-797-4357',
    },
    {
      id: 'me-tanf',
      name: 'Temporary Assistance for Needy Families (TANF)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'me-dhhs-ofi',
      summary:
        'TANF provides cash assistance to families while they work toward self-sufficiency. People who enroll may also get help with job training and education. The My Maine Connection portal includes a prescreening tool.',
      whoMayQualify: [
        'Families with dependent children living in the home',
        'Pregnant people',
      ],
      applyUrl: 'https://www.mymaineconnection.gov/benefits/s/?language=en_US',
      phone: '1-855-797-4357',
    },
    {
      id: 'me-heap',
      name: 'Home Energy Assistance Program (HEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'me-mainehousing',
      summary:
        'HEAP is Maine\'s Low Income Home Energy Assistance Program. MaineHousing uses it to help eligible homeowners and renters pay heating costs, and eligibility can also open help with energy-related repairs and utility payments. Local Community Action Agencies take applications. For the 2026–2027 season, MaineHousing listed applications as open from August 3, 2026 through May 29, 2027, or until funds run out.',
      whoMayQualify: [
        'Homeowners who heat their homes',
        'Renters who heat their homes',
        'Households within the HEAP income limits MaineHousing publishes for household size',
      ],
      applyUrl: 'https://ecos.mainehousing.org/login.aspx',
      phone: '1-877-544-3271',
    },
    {
      id: 'me-ccap',
      name: 'Child Care Affordability Program (CCAP)',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'me-dhhs-ocfs',
      summary:
        'CCAP is Maine\'s child care subsidy. It helps eligible families pay an approved provider so a parent can work, attend school, or take part in job training, and it is also open to eligible retired legal guardians. Families at or below 125% of Maine median income may be screened. Families pay a sliding copay, which is waived under 30% of state median income.',
      whoMayQualify: [
        'Families with gross income at or below 125% of Maine median income',
        'Parents or guardians who are employed, in school, in job training, or retired legal guardians of the child',
        'Children who are Maine residents and U.S. citizens or qualified aliens',
      ],
      applyUrl: 'https://som04.my.site.com/family/s/',
      phone: '1-877-680-5866',
    },
    {
      id: 'portland-general-assistance',
      name: 'General Assistance',
      scope: 'city',
      city: 'Portland',
      category: 'cash',
      agencyId: 'portland-social-services',
      summary:
        'Portland General Assistance helps residents with basic needs such as rent, food, medication, fuel, utilities, and other essentials. The city pays vendors with vouchers and does not pay cash to the applicant. Except for first-time applicants, people must show how recent income was spent. Apply in person at Social Services, 39 Forest Avenue.',
      whoMayQualify: [
        'People in Portland who cannot pay for basic necessities',
        'Households whose income and resources are not enough for those necessities under municipal General Assistance rules',
        'People who can document identification, income, and, when required, recent spending on basic needs',
      ],
      applyUrl: 'https://www.portlandmaine.gov/general-assistance',
      phone: '207-482-5122',
    },
    {
      id: 'portland-tbra',
      name: 'Tenant Based Rental Assistance',
      scope: 'city',
      city: 'Portland',
      category: 'housing',
      agencyId: 'portland-social-services',
      summary:
        'Portland\'s Tenant Based Rental Assistance program helps tenants keep housing by working with landlords on problems that could cause a tenancy to end. The city says applications are available by phone, by email at sas@portlandmaine.gov, or as a paper application at the General Assistance front desk. The program page states an immigration-status rule and does not publish an income chart.',
      whoMayQualify: [
        'Applicants who are U.S. citizens or who have a status granted by U.S. Immigration Court',
        'Tenants the program can help stay housed with a landlord',
      ],
      applyUrl: 'https://www.portlandmaine.gov/tenant-based-rental-assistance',
      phone: '207-482-5175',
    },
    {
      id: 'portland-food-distribution',
      name: 'Food Distribution Project',
      scope: 'city',
      city: 'Portland',
      category: 'food',
      agencyId: 'portland-social-services',
      summary:
        'The city publishes a Food Distribution Project that serves meals at 28 Cotton Street, about 12:30 p.m. to 2:00 p.m., seven days a week. The city describes it as food access for people in need, including people experiencing unsheltered homelessness. There is no separate application. The page does not list a program phone.',
      whoMayQualify: [
        'People seeking a meal at the published Cotton Street site',
        'People experiencing unsheltered homelessness in Portland',
      ],
      applyUrl: 'https://www.portlandmaine.gov/food-distribution-project',
      phone: null,
    },
    {
      id: 'portland-project-hope',
      name: 'Project HOPE',
      scope: 'city',
      city: 'Portland',
      category: 'housing',
      agencyId: 'portland-social-services',
      summary:
        'Project HOPE is the city\'s housing navigation program for people living unsheltered in Portland. Housing navigators from partner agencies work to place people in housing. The city tells people to write HOPE@portlandmaine.gov to ask about enrolling. The page does not list a program phone.',
      whoMayQualify: [
        'People experiencing unsheltered homelessness',
        'People living in Portland',
        'People who are not already getting housing help from another program or housing provider',
      ],
      applyUrl: 'https://www.portlandmaine.gov/project-hope',
      phone: null,
    },
    {
      id: 'lewiston-general-assistance',
      name: 'General Assistance',
      scope: 'city',
      city: 'Lewiston',
      category: 'cash',
      agencyId: 'lewiston-social-services',
      summary:
        'Lewiston General Assistance helps residents for a limited time when they cannot provide basic necessities for themselves or their families. Help for rent, food, fuel, utilities, medication, and other essentials is issued as a voucher to a vendor, not as cash. The city says a written decision is due within 24 hours of a completed application. Apply through the Social Services Department at Lewiston City Hall, 27 Pine Street.',
      whoMayQualify: [
        'Lewiston residents who cannot meet basic necessities',
        'Households within the income and resource guidelines used for municipal General Assistance',
        'People who can document expenses, income, and identity as the city requires',
      ],
      applyUrl: 'https://www.lewistonmaine.gov/293/Social-Services',
      phone: '207-513-3130',
    },
  ],
};

export default catalog;
