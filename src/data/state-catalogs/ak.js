/**
 * Alaska screening catalog. Drafted 2026-12-13 from public state and city pages.
 * A match here is not an eligibility decision. The office that runs the program decides.
 */

const catalog = {
  stateCode: 'AK',
  stateName: 'Alaska',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'ak-dpa',
      name: 'Alaska Division of Public Assistance',
      scope: 'state',
      city: null,
      website: 'https://health.alaska.gov/en/division-of-public-assistance/',
      phone: '1-800-478-7778',
    },
    {
      id: 'ak-ccpo',
      name: 'Alaska Child Care Program Office',
      scope: 'state',
      city: null,
      website: 'https://health.alaska.gov/en/services/child-care-assistance/',
      phone: '1-888-268-4632',
    },
    {
      id: 'anchorage-health',
      name: 'Anchorage Health Department',
      scope: 'city',
      city: 'Anchorage',
      website: 'https://www.muni.org/departments/health_department/',
      phone: '907-343-6718',
    },
    {
      id: 'fairbanks-hss',
      name: 'Fairbanks North Star Borough Health and Social Services',
      scope: 'city',
      city: 'Fairbanks',
      website: 'https://www.fnsb.gov/206/Health-Social-Services',
      phone: '907-459-1000',
    },
    {
      id: 'juneau-housing',
      name: 'City and Borough of Juneau Housing and Homeless Services',
      scope: 'city',
      city: 'Juneau',
      website: 'https://juneau.org/homeless-services',
      phone: '907-586-5240',
    },
  ],
  programs: [
    {
      id: 'ak-medicaid',
      name: 'Alaska Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'ak-dpa',
      summary:
        'Screening draft. Alaska Medicaid is medical coverage run by the Division of Public Assistance for Alaskans who meet a covered group and the income rules for that group. The state says the easiest way for many people to apply is at healthcare.gov, and it also takes applications through Alaska Connect. The division decides.',
      whoMayQualify: [
        'Children',
        'Pregnant women',
        'Parents, caretakers, and families',
        'Some adults ages 19 through 64 without dependent children',
        'People who are elderly, blind, or permanently disabled',
      ],
      applyUrl: 'https://alaskaconnect.ilinx.com/engage/dpa',
      phone: '1-800-478-7778',
    },
    {
      id: 'ak-chip',
      name: 'Denali KidCare',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'ak-dpa',
      summary:
        'Screening draft. Denali KidCare is Alaska’s Medicaid coverage for children from birth through age 18 and for pregnant women who meet the income standards. The state says its CHIP categories cover uninsured children up to age 19 whose family income is too high for other Medicaid. The fastest way the state names to apply is healthcare.gov. Alaska Connect is also listed. The division decides.',
      whoMayQualify: [
        'Children from birth through age 18 who meet the income standards',
        'Pregnant women who meet the income standards',
        'Uninsured children up to age 19 in the CHIP categories the state describes',
      ],
      applyUrl: 'https://www.healthcare.gov/',
      phone: '1-800-478-7778',
    },
    {
      id: 'ak-snap',
      name: 'Alaska Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'ak-dpa',
      summary:
        'Screening draft. Alaska SNAP puts food benefits on an Alaska Quest card for households that pass the income and resource tests. Benefits can be higher in rural areas, and some hunting and fishing supplies can be bought with benefits. Apply through Alaska Connect. The division decides.',
      whoMayQualify: [
        'Alaska residents',
        'Households that pass the income and resource tests the state publishes',
        'People who live together and buy and prepare food together, counted as one household',
      ],
      applyUrl: 'https://alaskaconnect.ilinx.com/engage/dpa',
      phone: '1-800-478-7778',
    },
    {
      id: 'ak-tanf',
      name: 'Alaska Temporary Assistance Program (ATAP)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'ak-dpa',
      summary:
        'Screening draft. ATAP is Alaska’s Temporary Assistance for Needy Families program. It provides cash assistance and work services to low-income families with children who are within the resource and income limits and who take part in work activities. Help is time-limited. Apply through Alaska Connect. The division decides.',
      whoMayQualify: [
        'Low-income families with children',
        'Families under the countable resource limit the state publishes',
        'Families under the ATAP income limit for their family type and size',
        'Adults willing to look for work or take part in work activities',
      ],
      applyUrl: 'https://alaskaconnect.ilinx.com/engage/dpa',
      phone: '1-800-478-7778',
    },
    {
      id: 'ak-liheap',
      name: 'Heating Assistance Program',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'ak-dpa',
      summary:
        'Screening draft. The Heating Assistance Program helps with home heating. It includes the Low-Income Home Energy Assistance Program (LIHEAP) for households up to 150 percent of the federal poverty guidelines, and the state-funded Alaska Affordable Heating Program up to 225 percent. It is a once-a-year vendor credit, not a guarantee of ongoing help. Apply through the Alaska Connect link on the Heating Assistance page. The division decides.',
      whoMayQualify: [
        'Alaska residents who live in the home',
        'Households with at least $200 in out-of-pocket heating costs a year',
        'Households within the income limits for LIHEAP or the Alaska Affordable Heating Program',
      ],
      applyUrl: 'https://alaskaconnect.ilinx.com/engage/dpa?param=d0x2RkRHamk1NGtaSHJ6QUl4WndNdyUzRCUzRCAg',
      phone: '1-800-478-7778',
    },
    {
      id: 'ak-child-care',
      name: 'Child Care Assistance Program (PASS)',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'ak-ccpo',
      summary:
        'Screening draft. Child Care Assistance, called Parents Achieving Self Sufficiency (PASS), helps eligible families pay for child care. PASS II and PASS III families apply in the Alaska Child Care Information System (AKCCIS). PASS I is requested through an Alaska Temporary Assistance work-services case manager, and PASS IV is requested through an Office of Children’s Services case manager. The Child Care Program Office decides.',
      whoMayQualify: [
        'Families receiving Alaska Temporary Assistance who ask their work services case manager (PASS I)',
        'Families whose Temporary Assistance case closed with earned income (PASS II)',
        'Families who are not on PASS I or PASS II and who meet the income and other rules (PASS III)',
        'Caregivers of children in Office of Children’s Services protective services, through the OCS case manager (PASS IV)',
      ],
      applyUrl: 'https://akccis.com/client/home',
      phone: '1-888-268-4632',
    },
    {
      id: 'ak-anchorage-wic',
      name: 'Anchorage Women, Infants, and Children (WIC)',
      scope: 'city',
      city: 'Anchorage',
      category: 'food',
      agencyId: 'anchorage-health',
      summary:
        'Screening draft. The Anchorage Health Department runs WIC for the municipality. It offers nutrition help and an electronic food benefit for pregnant women, new mothers, infants, and young children who meet the clinic’s rules. Anchorage does not run its own Medicaid, SNAP, cash assistance, or heating program; those go through the state. The clinic decides.',
      whoMayQualify: [
        'Pregnant women',
        'Women who are breastfeeding or postpartum',
        'Infants and children under 5',
        'People living in the Municipality of Anchorage who meet the income guidelines the clinic publishes',
      ],
      applyUrl: 'https://www.muni.org/departments/health_department/women_infants_children/wic_how_to_apply.php',
      phone: '907-343-4668',
    },
  ],
};

export default catalog;
