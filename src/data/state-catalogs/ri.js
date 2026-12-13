/**
 * Rhode Island benefit catalog.
 * Screening draft dated 2026-12-13. Not an eligibility decision.
 * Income limits and pathways are copied from agency pages and 210-RICR-30-00-1.
 * An agency must decide whether a household qualifies.
 *
 * Providence publishes housing programs. Its emergency food page is a pantry
 * directory, not a city-run food benefit, so no city food program is listed.
 */

const catalog = {
  stateCode: 'RI',
  stateName: 'Rhode Island',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'ri-eohhs',
      name: 'Rhode Island Executive Office of Health and Human Services',
      scope: 'state',
      city: null,
      website: 'https://eohhs.ri.gov',
      phone: '(401) 462-5274',
    },
    {
      id: 'ri-dhs',
      name: 'Rhode Island Department of Human Services',
      scope: 'state',
      city: null,
      website: 'https://dhs.ri.gov',
      phone: '1-855-697-4347',
    },
    {
      id: 'providence-housing-human-services',
      name: 'City of Providence Department of Housing & Human Services',
      scope: 'city',
      city: 'Providence',
      website: 'https://www.providenceri.gov/housing-human-services/',
      phone: '401-680-5000',
    },
    {
      id: 'providence-housing-authority',
      name: 'Providence Housing Authority',
      scope: 'city',
      city: 'Providence',
      website: 'https://www.provhousing.org/',
      phone: '(401) 751-6400',
    },
  ],
  programs: [
    {
      id: 'ri-medicaid',
      name: 'Rhode Island Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'ri-eohhs',
      summary:
        'EOHHS administers Rhode Island Medicaid. Adults ages 19 to 64 who are not enrolled in Medicare and do not qualify for another Medicaid group may be covered as ACA expansion adults, with care delivered through Rhody Health Partners. DHS processes applications. Other pathways cover children, pregnant people, older adults, and people with disabilities. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Rhode Island residents',
        'Adults ages 19 to 64 who are not eligible for or enrolled in Medicare and do not qualify for another Medicaid group, with income up to 133% of the federal poverty level (138% after the 5% disregard in 210-RICR-30-00-1)',
        'U.S. citizens or qualified non-citizens on the adult expansion pathway',
        'Older adults and people with disabilities may have separate non-MAGI pathways',
      ],
      applyUrl: 'https://healthyrhode.ri.gov',
      phone: '1-855-697-4347',
    },
    {
      id: 'ri-chip',
      name: "Children's Health Insurance Program (CHIP)",
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'ri-eohhs',
      summary:
        'Rhode Island administers CHIP through Medicaid rather than as a separate state program. Children and families receive that coverage through RIte Care, the managed care program for children under 19, pregnant people, and families with children. The same HealthyRhode application is used for Medicaid. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Children under 19 with family income up to 261% of the federal poverty level (266% with the 5% disregard in the state Medicaid rule)',
        'Lawfully present qualified non-citizen children under 19 on the CHIP pathway described in the state rule',
        'Pregnant people with income up to 253% of the federal poverty level; the rule treats income above 190% of the federal poverty level as CHIP when citizenship or immigration rules are met',
        'Rhode Island residents applying through the Medicaid application',
      ],
      applyUrl: 'https://healthyrhode.ri.gov',
      phone: '1-855-697-4347',
    },
    {
      id: 'ri-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'ri-dhs',
      summary:
        'SNAP, formerly called food stamps, helps Rhode Island households buy food. Benefits are issued on an EBT card. DHS decides eligibility from income, expenses, resources, and household size, usually within 30 days, or within 7 days for expedited cases. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'People who live in Rhode Island and apply in Rhode Island',
        'Households without a person age 60 or older or a person with a disability, with gross income under 185% of the federal poverty level',
        'Households with a person age 60 or older or a person with a disability, with gross income under 200% of the federal poverty level',
        'Most households must also meet a net income test of 100% of the federal poverty level',
      ],
      applyUrl: 'https://healthyrhode.ri.gov',
      phone: '1-855-697-4347',
    },
    {
      id: 'ri-works',
      name: 'Rhode Island Works',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'ri-dhs',
      summary:
        'Rhode Island Works is the state’s cash assistance program for families, funded as TANF. Cash is paid twice a month on an EBT card. The monthly amount depends on income, household size, and housing, and DHS publishes a payment chart. Adults can generally receive cash assistance for up to 60 months. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Rhode Island residents who are U.S. citizens or eligible non-citizens',
        'Pregnant people or families with a dependent child',
        'Households that meet the program income limits and the asset limit of $5,000 in countable resources, with the home excluded',
        'Most families must meet work requirements',
      ],
      applyUrl: 'https://healthyrhode.ri.gov',
      phone: '1-855-697-4347',
    },
    {
      id: 'ri-liheap',
      name: 'Low Income Home Energy Assistance Program (LIHEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'ri-dhs',
      summary:
        'LIHEAP helps pay heating costs. DHS administers the program and local Community Action agencies take applications, usually from September through May. A grant is paid to the utility or fuel vendor. New applicants are asked to apply in person, and DHS also offers an online application. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Households at or below 60% of Rhode Island state median income for the program year',
        'Renters or owners',
        'Households do not have to be on public assistance or have an unpaid heating bill',
      ],
      applyUrl: 'https://pro.hancocksoftware.com/RI_ClientSelfIntake/?Agency=DHS',
      phone: '1-855-697-4347',
    },
    {
      id: 'ri-ccap',
      name: 'Child Care Assistance Program (CCAP)',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'ri-dhs',
      summary:
        'CCAP pays all or part of the cost of care with a CCAP-approved provider. Families at or below 261% of the federal poverty level at application may qualify, and transitional child care can continue while income stays at or below 300% of the federal poverty level. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Rhode Island residents',
        'Families with household income at or below 261% of the federal poverty level when they apply',
        'A child at least 6 weeks old and under 13, or through age 18 if a documented disability makes the child incapable of self-care',
        'Parents working at least 20 hours a week at or above the state minimum wage, in an approved education or training activity, enrolled in a degree program at CCRI, Rhode Island College, or the University of Rhode Island, receiving Rhode Island Works, or pregnant or parenting teens in the Teen and Family Development program',
        'The child is a U.S. citizen or qualified immigrant; the adult applicant is not required to prove citizenship or immigration status',
      ],
      applyUrl: 'https://healthyrhode.ri.gov',
      phone: '1-855-697-4347',
    },
    {
      id: 'providence-public-housing',
      name: 'Providence Housing Authority Public Housing',
      scope: 'city',
      city: 'Providence',
      category: 'housing',
      agencyId: 'providence-housing-authority',
      summary:
        'The Providence Housing Authority accepts online applications for public housing. As of January 1, 2026, open lists include studios, one-bedroom apartments, and family apartments of two to seven bedrooms. The authority screens income, household composition, and housing history before offering a unit. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Households within the low-income limits (80% of area median income) posted on the PHA public housing page',
        'Studio applicants: one-person households age 18 or older with a disability, or age 50 or older',
        'One-bedroom applicants: elderly and/or disabled households',
        'Two- to seven-bedroom applicants: family households',
      ],
      applyUrl: 'https://pha-web.com/portals/onlineApplication/2023',
      phone: '(401) 751-6400',
    },
    {
      id: 'providence-hcv',
      name: 'Providence Housing Choice Voucher Program',
      scope: 'city',
      city: 'Providence',
      category: 'housing',
      agencyId: 'providence-housing-authority',
      summary:
        'The Housing Choice Voucher program, also called Section 8, helps very low-income families rent housing in the private market. Providence’s voucher waitlist is open through the Rhode Island centralized wait list. Applications are online only. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Households seeking rental assistance through the Providence Housing Authority voucher waitlist',
        'Applicants whose income is within the annual income limits used for the voucher program',
        'Applicants who are not already on the Providence list; the authority rejects duplicate applications',
      ],
      applyUrl: 'https://www.waitlist-centralri.com/',
      phone: '(844) 459-3600',
    },
    {
      id: 'providence-cdbg-home-repair',
      name: 'CDBG Home Repair Program',
      scope: 'city',
      city: 'Providence',
      category: 'housing',
      agencyId: 'providence-housing-human-services',
      summary:
        'The City of Providence offers a deferred-payment, 0% interest loan for owner-occupied homes that need emergency repairs. The city is prioritizing emergencies and has a waitlist for other repairs. The department has not published a separate online application and tells people to call. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Owners of owner-occupied properties in Providence with emergency repair needs',
        'Non-emergency repairs are waitlisted',
      ],
      applyUrl: 'https://www.providenceri.gov/housing-human-services/',
      phone: '401-680-8400',
    },
  ],
};

export default catalog;
