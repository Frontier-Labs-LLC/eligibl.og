/**
 * Indiana benefit catalog for screening only.
 * Drafted 2026-12-13 from official state and city pages. Not an eligibility decision.
 */

const catalog = {
  stateCode: 'IN',
  stateName: 'Indiana',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'in-fssa-dfr',
      name: 'Indiana Family and Social Services Administration, Division of Family Resources',
      scope: 'state',
      city: null,
      website: 'https://www.in.gov/fssa/dfr/',
      phone: '1-800-403-0864',
    },
    {
      id: 'in-oecosl',
      name: 'Office of Early Childhood and Out-of-School Learning',
      scope: 'state',
      city: null,
      website: 'https://www.in.gov/fssa/carefinder/',
      phone: '1-800-299-1627',
    },
    {
      id: 'in-ihcda',
      name: 'Indiana Housing and Community Development Authority',
      scope: 'state',
      city: null,
      website: 'https://www.in.gov/ihcda/',
      phone: '1-800-872-0371',
    },
    {
      id: 'indy-dmd',
      name: 'Department of Metropolitan Development',
      scope: 'city',
      city: 'Indianapolis',
      website: 'https://www.indy.gov/agency/department-of-metropolitan-development',
      phone: '317-327-5155',
    },
    {
      id: 'fort-wayne-ohns',
      name: 'Office of Housing and Neighborhood Services',
      scope: 'city',
      city: 'Fort Wayne',
      website: 'https://www.cityoffortwayne.in.gov/1505/Homeowner-Programs',
      phone: '260-427-1127',
    },
    {
      id: 'evansville-dmd',
      name: 'Department of Metropolitan Development',
      scope: 'city',
      city: 'Evansville',
      website: 'https://www.evansvillegov.org/city/department/index.php?structureid=128',
      phone: '812-436-7823',
    },
  ],
  programs: [
    {
      id: 'in-medicaid',
      name: 'Indiana Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'in-fssa-dfr',
      summary:
        'Screening draft, not an eligibility decision. Indiana Medicaid applications are the Indiana Application for Health Coverage, taken by the Division of Family Resources online, by phone, by mail, or at a local office. Many adults ages 19 to 64 who are not eligible for another Medicaid category are considered for the Healthy Indiana Plan (HIP). Other Indiana Health Coverage Programs include Hoosier Care Connect and PathWays for Aging. Children and pregnant people are screened for Hoosier Healthwise.',
      whoMayQualify: [
        'Indiana residents who may meet an Indiana Health Coverage Program income and non-financial test',
        'Adults ages 19 to 64 who may be screened for the Healthy Indiana Plan; the state HIP page lists 2026 examples such as $22,026 a year for one person',
        'People who may qualify under another Medicaid category, including aged, blind, or disabled coverage',
      ],
      applyUrl: 'https://fssabenefits.in.gov/bp/',
      phone: '1-800-403-0864',
    },
    {
      id: 'in-hoosier-healthwise',
      name: 'Hoosier Healthwise',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'in-fssa-dfr',
      summary:
        'Screening draft, not an eligibility decision. Hoosier Healthwise is health coverage for children up to age 19 and pregnant people. Package A is a full plan without premiums or copays. Package C is Indiana\'s Children\'s Health Insurance Program (CHIP) for children in families with slightly higher incomes, and it can include a monthly premium and copays. Income charts are published by the state and updated annually. Apply with the same Indiana Application for Health Coverage used for other Medicaid programs.',
      whoMayQualify: [
        'Children up to age 19 who live in Indiana',
        'Pregnant people who live in Indiana',
        'Children who may be screened for CHIP Package C when family income is above Package A limits',
      ],
      applyUrl: 'https://fssabenefits.in.gov/bp/',
      phone: '1-800-403-0864',
    },
    {
      id: 'in-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'in-fssa-dfr',
      summary:
        'Screening draft, not an eligibility decision. SNAP, called food assistance in Indiana, puts grocery benefits on an EBT card. The Division of Family Resources runs it. Most households must pass a gross income test at 130% of poverty. The state publishes resource limits of $3,000, or $4,750 when a member is 60 or older or disabled. Households with an elderly or disabled member are not subject to that same gross income test.',
      whoMayQualify: [
        'Indiana residents who may meet SNAP income, resource, and non-financial rules',
        'Households that may pass the gross income test at 130% of poverty, unless a member is elderly or disabled',
        'Applicants who meet state residency, citizenship or immigration status, and work-registration rules',
      ],
      applyUrl: 'https://fssabenefits.in.gov/bp/',
      phone: '1-800-403-0864',
    },
    {
      id: 'in-tanf',
      name: 'Temporary Assistance for Needy Families (TANF)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'in-fssa-dfr',
      summary:
        'Screening draft, not an eligibility decision. TANF provides cash assistance and supportive services to families with children under 18. The Division of Family Resources states that the gross income limit is 35% of the federal poverty level and that countable assets generally cannot exceed $1,000 at application, with a vehicle equity exclusion. Adults who are mandatory for IMPACT, the state\'s employment and training program, must complete applicant job search.',
      whoMayQualify: [
        'Families with a child under 18 living with a parent or a relative caretaker',
        'Households whose countable income may meet Indiana TANF income standards',
        'Applicants who meet residency, citizenship or immigration, and child-support assignment rules',
      ],
      applyUrl: 'https://fssabenefits.in.gov/bp/',
      phone: '1-800-403-0864',
    },
    {
      id: 'in-eap',
      name: 'Energy Assistance Program (EAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'in-ihcda',
      summary:
        'Screening draft, not an eligibility decision. EAP is Indiana\'s Low Income Home Energy Assistance Program (LIHEAP). The Indiana Housing and Community Development Authority funds it, and local service providers take applications and decide eligibility. It is a once-a-year benefit paid to the utility vendor for heating and electric costs, including help when service is off or about to be shut off. Households at or below 60% of state median income may qualify, based on the most recent three months of income. Program year 2027 online applications use the LITT portal. Applicants can also apply by mail, phone, or in person through the local service provider.',
      whoMayQualify: [
        'Indiana households with income at or below 60% of state median income',
        'Households responsible for home heating or electric costs, including some renters whose utilities are included in rent',
        'Heads of household age 18 or older who have lived in the Indiana dwelling for at least 30 days before applying, as the LITT applicant guide describes',
      ],
      applyUrl: 'https://eap.mylitt.com/',
      phone: '1-800-872-0371',
    },
    {
      id: 'in-ccdf',
      name: 'Child Care and Development Fund (CCDF)',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'in-oecosl',
      summary:
        'Screening draft, not an eligibility decision. CCDF vouchers help pay for child care so parents can work, go to school, or attend training. The Office of Early Childhood and Out-of-School Learning administers the program. A family\'s gross monthly income must be at or below 135% of the federal poverty level, the family must live in the county where it applies, and the child must be a U.S. citizen or qualified alien in care with a CCDF-eligible provider. Apply through Early Ed Connect. Confirm current enrollment status with the local eligibility office: the state\'s child care assistance page has described both a cleared waitlist and placement on a waitlist.',
      whoMayQualify: [
        'Indiana families with gross monthly income at or below 135% of the federal poverty level',
        'Parents or guardians who need child care in order to work, attend school, or attend training',
        'A child under 13, or a child with documented special needs until the 19th birthday',
        'Care for a child who is a U.S. citizen or qualified alien, with a CCDF-eligible provider',
      ],
      applyUrl: 'https://earlyedconnect.fssa.in.gov/onlineApp/home',
      phone: '1-800-299-1627',
    },
    {
      id: 'fort-wayne-hope-through-heat',
      name: 'Hope Through Heat',
      scope: 'city',
      city: 'Fort Wayne',
      category: 'housing',
      agencyId: 'fort-wayne-ohns',
      summary:
        'Screening draft, not an eligibility decision. The City of Fort Wayne Office of Housing and Neighborhood Services offers a grant to replace a non-functioning heating system for owner-occupied households. The city decides the scope of work. Funding is from the Community Development Block Grant and is limited. The program page says applications are open. Paper applications are available by calling the program line.',
      whoMayQualify: [
        'Owner-occupants on the deed who live in the home as their primary residence inside Fort Wayne city limits',
        'Households with income at or below 60% of area median income',
        'Owners of a single-family, single-unit dwelling or condominium with a non-functioning gas forced-air system, electric heat kit, heat pump, or boiler',
      ],
      applyUrl: 'https://portal.neighborlysoftware.com/CITYOFFORTWAYNEIN/Participant',
      phone: '260-427-8585',
    },
    {
      id: 'fort-wayne-accessibility-modifications',
      name: 'Accessibility Modifications Program',
      scope: 'city',
      city: 'Fort Wayne',
      category: 'housing',
      agencyId: 'fort-wayne-ohns',
      summary:
        'Screening draft, not an eligibility decision. The City of Fort Wayne Office of Housing and Neighborhood Services offers financial assistance, described as a grant up to $20,000, for accessibility improvements in owner-occupied homes where someone has a permanent disability. The program page says applications are open. Properties must be inside Fort Wayne city limits and pass the city\'s habitability and environmental review unless an eligible repair addresses the deficiency.',
      whoMayQualify: [
        'People on the deed who occupy the home, or who will return once the accessibility work is done',
        'Households that include a person with a documented permanent disability',
        'Households with income at or below 80% of area median income and current homeowners insurance',
        'Owners of a single-family dwelling or condominium inside Fort Wayne city limits',
      ],
      applyUrl: 'https://portal.neighborlysoftware.com/CITYOFFORTWAYNEIN/Participant',
      phone: '260-427-8585',
    },
    {
      id: 'evansville-ahtf-home-repair',
      name: 'Affordable Housing Trust Fund Home Repair Program',
      scope: 'city',
      city: 'Evansville',
      category: 'housing',
      agencyId: 'evansville-dmd',
      summary:
        'Screening draft, not an eligibility decision. The City of Evansville Department of Metropolitan Development and the Affordable Housing Fund Advisory Committee assist low-income homeowners with health and safety repairs. The city\'s 2026 application describes assistance up to $25,000 as a forgivable loan if the owner remains in the home for five years, with a possible additional repayable zero-interest loan. The city page asks households to join the waitlist before a full application is taken.',
      whoMayQualify: [
        'Homeowners who have owned and occupied a single-family home in Evansville as their principal residence for at least one year',
        'Households with income at or below 80% of area median income',
        'Owners with current homeowners insurance, property taxes, and mortgage',
      ],
      applyUrl: 'https://forms.office.com/g/3e1BkPBjVd',
      phone: '812-436-7823',
    },
  ],
};

export default catalog;
