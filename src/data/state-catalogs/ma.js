/**
 * Massachusetts screening catalog.
 * Drafted 2026-12-13 from official state and city pages.
 * A record here is a screening draft. It is not an eligibility decision.
 */

const catalog = {
  stateCode: 'MA',
  stateName: 'Massachusetts',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'masshealth',
      name: 'MassHealth',
      scope: 'state',
      city: null,
      website: 'https://www.mass.gov/orgs/masshealth',
      phone: '1-800-841-2900',
    },
    {
      id: 'dta',
      name: 'Massachusetts Department of Transitional Assistance',
      scope: 'state',
      city: null,
      website: 'https://www.mass.gov/orgs/department-of-transitional-assistance',
      phone: '1-877-382-2363',
    },
    {
      id: 'eohlc',
      name: 'Executive Office of Housing and Livable Communities',
      scope: 'state',
      city: null,
      website: 'https://www.mass.gov/orgs/executive-office-of-housing-and-livable-communities',
      phone: '1-617-573-1100',
    },
    {
      id: 'eec',
      name: 'Massachusetts Department of Early Education and Care',
      scope: 'state',
      city: null,
      website: 'https://www.mass.gov/orgs/department-of-early-education-and-care',
      phone: '1-617-988-6600',
    },
    {
      id: 'boston-housing',
      name: "Mayor's Office of Housing",
      scope: 'city',
      city: 'Boston',
      website: 'https://www.boston.gov/departments/housing',
      phone: '1-617-635-3880',
    },
    {
      id: 'boston-veterans',
      name: 'Boston Veterans Services',
      scope: 'city',
      city: 'Boston',
      website: 'https://www.boston.gov/departments/veterans-services',
      phone: '1-617-635-3026',
    },
    {
      id: 'worcester-hhs',
      name: 'Worcester Department of Health and Human Services',
      scope: 'city',
      city: 'Worcester',
      website: 'https://www.worcesterma.gov/hhs',
      phone: '1-508-799-8486',
    },
    {
      id: 'worcester-veterans',
      name: "Worcester Veterans' Services",
      scope: 'city',
      city: 'Worcester',
      website: 'https://www.worcesterma.gov/veterans-services',
      phone: '1-508-799-1041',
    },
    {
      id: 'springfield-hhs',
      name: 'Springfield Department of Health and Human Services',
      scope: 'city',
      city: 'Springfield',
      website: 'https://www.springfield-ma.gov/hhs/',
      phone: '1-413-787-6741',
    },
    {
      id: 'springfield-veterans',
      name: 'Springfield Veterans Service Office',
      scope: 'city',
      city: 'Springfield',
      website: 'https://www.springfield-ma.gov/hhs/vets-apply',
      phone: '1-413-787-6141',
    },
  ],
  programs: [
    {
      id: 'ma-masshealth',
      name: 'MassHealth',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'masshealth',
      summary:
        'MassHealth is Massachusetts Medicaid. It can pay for doctor visits, hospital care, prescriptions, and other health services for people who qualify. Apply through the MassHealth application for health and dental coverage. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Massachusetts residents under 65 who need health coverage and are not moving into a nursing facility may use the standard MassHealth application.',
        'Parents and caretaker relatives of a child under 19 may use that application at any age.',
        'People 65 or older, and people who need long-term care, use a separate MassHealth application. MassHealth decides.',
      ],
      applyUrl:
        'https://www.mass.gov/how-to/apply-for-masshealth-the-health-safety-net-or-the-childrens-medical-security-plan',
      phone: '1-800-841-2900',
    },
    {
      id: 'ma-chip',
      name: "MassHealth (Children's Health Insurance Program)",
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'masshealth',
      summary:
        "Massachusetts combines Medicaid and the Children's Health Insurance Program into MassHealth. Children's coverage uses the same MassHealth application as other family health coverage. This is a screening draft, not an eligibility decision.",
      whoMayQualify: [
        'Children and young adults living in Massachusetts may be reviewed for MassHealth, including CHIP-funded coverage when family income is above the Medicaid level for children.',
        'MassHealth says most children under 19 keep coverage for at least 12 months after they are found eligible.',
        'MassHealth decides which coverage type applies.',
      ],
      applyUrl:
        'https://www.mass.gov/how-to/apply-for-masshealth-the-health-safety-net-or-the-childrens-medical-security-plan',
      phone: '1-800-841-2900',
    },
    {
      id: 'ma-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'dta',
      summary:
        'SNAP, formerly called food stamps, is the Massachusetts food benefit administered by the Department of Transitional Assistance. Approved households get monthly grocery funds on an EBT card. Apply online in DTA Connect, by phone on the DTA Assistance Line, or with a paper application. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'People living in Massachusetts may qualify based on who is in the household, income, and certain expenses such as rent and child care.',
        'DTA tells households to apply even when they are unsure, and some households may get expedited benefits while the application is pending.',
        'DTA decides after an interview.',
      ],
      applyUrl: 'https://dtaconnect.eohhs.mass.gov/apply',
      phone: '1-877-382-2363',
    },
    {
      id: 'ma-tafdc',
      name: 'Transitional Aid to Families with Dependent Children (TAFDC)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'dta',
      summary:
        'TAFDC is Massachusetts cash assistance for families with children and is the state TANF program. The Department of Transitional Assistance administers it and accepts applications in DTA Connect, by phone with a local office, or at a DTA office kiosk. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Pregnant people, families with children, and caregivers of a related child who live in Massachusetts may be reviewed.',
        'DTA says income must be below the TAFDC limits and that the applicant or someone in the family must be a U.S. citizen or an eligible immigrant.',
        'A caregiver may apply only for the child. DTA decides within 30 days of a complete application.',
      ],
      applyUrl: 'https://dtaconnect.eohhs.mass.gov/apply',
      phone: '1-877-382-2363',
    },
    {
      id: 'ma-liheap',
      name: 'Home Energy Assistance Program (HEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'eohlc',
      summary:
        'HEAP is the Massachusetts Low Income Home Energy Assistance Program (LIHEAP), also called fuel assistance. The Executive Office of Housing and Livable Communities runs it through local agencies. It can pay a portion of winter heating bills for oil, gas, electricity, propane, and other primary heat sources. Households apply each heating season. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Massachusetts homeowners and renters, including households whose heat is included in the rent, may be reviewed.',
        'The state says household income cannot exceed 60 percent of estimated state median income, and other factors also affect the benefit.',
        'The local HEAP agency decides.',
      ],
      applyUrl: 'https://www.mass.gov/how-to/apply-for-home-heating-and-energy-assistance',
      phone: '1-800-632-8175',
    },
    {
      id: 'ma-ccfa',
      name: 'Child Care Financial Assistance',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'eec',
      summary:
        'Child Care Financial Assistance, from the Department of Early Education and Care, helps families pay a child care or out-of-school-time provider. Families apply in the MyChildCareMA portal or through Mass 211. If funding is not open, an eligible family may be placed on the waitlist. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Massachusetts families who need child care or before- and after-school care may be reviewed.',
        'EEC says a parent or caregiver generally needs a service need such as work, education or training, job search, a disability, military deployment, or homelessness.',
        'Income rules apply for many families. Families referred by DTA or DCF follow a shorter verification path. EEC or a family access administrator decides.',
      ],
      applyUrl: 'https://childcare.mass.gov/families/login',
      phone: '1-877-211-6277',
    },
    {
      id: 'boston-first-time-homebuyer',
      name: 'First-Time Homebuyer Program',
      scope: 'city',
      city: 'Boston',
      category: 'housing',
      agencyId: 'boston-housing',
      summary:
        'The Boston Home Center, in the Mayor\'s Office of Housing, offers down payment and closing-cost help for income-eligible first-time homebuyers. The city page describes Boston-resident assistance as a grant and nonresident assistance as a deferred loan. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'People buying a one- to three-family home or condominium in Boston as a primary residence may be reviewed.',
        'The city says the buyer must be a first-time homebuyer, complete a CHAPA-approved Homebuying 101 class, and have a mortgage pre-approval from a participating lender.',
        'The city page describes household income under 135 percent of area median income and household assets under $100,000. The Boston Home Center decides.',
      ],
      applyUrl: 'https://www.boston.gov/departments/housing/first-time-homebuyer-program',
      phone: '1-617-635-4663',
    },
    {
      id: 'boston-chapter-115',
      name: 'MGL Chapter 115 Financial Assistance',
      scope: 'city',
      city: 'Boston',
      category: 'cash',
      agencyId: 'boston-veterans',
      summary:
        'Boston Veterans Services takes applications for Massachusetts General Law Chapter 115 financial assistance for veterans and dependents living in Boston. Help can include living expenses, medical costs, and rent. State regulation 108 CMR sets the conditions. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Veterans living in Boston, and certain dependents, may be reviewed.',
        'The city page says an honorable discharge, proof of Boston residency, and income verification are part of the review.',
        'Boston Veterans Services decides.',
      ],
      applyUrl: 'https://www.boston.gov/departments/veterans-services/mgl-ch-115-financial-assistance',
      phone: '1-617-635-3026',
    },
    {
      id: 'worcester-chapter-115',
      name: "M.G.L. Chapter 115 Veterans' Safety Net",
      scope: 'city',
      city: 'Worcester',
      category: 'cash',
      agencyId: 'worcester-veterans',
      summary:
        "Worcester Veterans' Services, a division of Health and Human Services, publishes a Chapter 115 pre-eligibility screening and then an in-person appointment. The city describes Chapter 115 as needs-based financial and medical assistance. This is a screening draft, not an eligibility decision.",
      whoMayQualify: [
        'Worcester veterans and their dependents may be reviewed for Chapter 115 assistance with costs such as food, shelter, clothing, fuel, and medical care.',
        'The city page says an honorable discharge, proof of Worcester residency, and income documents are part of the review.',
        "Worcester Veterans' Services decides.",
      ],
      applyUrl: 'https://forms.worcesterma.gov/ng/fa/VeteransSafetyNetProgram',
      phone: '1-508-799-1041',
    },
    {
      id: 'springfield-chapter-115',
      name: 'Chapter 115 Public Assistance',
      scope: 'city',
      city: 'Springfield',
      category: 'cash',
      agencyId: 'springfield-veterans',
      summary:
        'Springfield\'s Veterans Agent takes Chapter 115 public assistance applications at City Hall. The city page says walk-ins are welcome on weekdays. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Veterans and certain dependents living in Springfield may apply with the city Veterans Agent.',
        'The city page lists a discharge record, income verification, and shelter verification among the papers to bring.',
        'The Springfield Veterans Agent decides.',
      ],
      applyUrl: 'https://www.springfield-ma.gov/hhs/vets-apply',
      phone: '1-413-787-6141',
    },
  ],
};

export default catalog;
