/**
 * Mississippi aid catalog — screening draft, not an eligibility decision.
 * Drafted 2026-12-13 from agency pages. A caseworker decides each case.
 *
 * Medicaid and CHIP: Mississippi Division of Medicaid application (rev. 7/1/2025)
 * and the income chart effective March 1, 2026.
 * SNAP, TANF, LIHEAP, and the Child Care Payment Program: mdhs.ms.gov.
 * Jackson and Gulfport: city pages only. No phone or URL was invented.
 */

const catalog = {
  stateCode: 'MS',
  stateName: 'Mississippi',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'ms-division-of-medicaid',
      name: 'Mississippi Division of Medicaid',
      scope: 'state',
      city: null,
      website: 'https://www.medicaid.ms.gov',
      phone: '1-800-421-2408',
    },
    {
      id: 'ms-department-of-human-services',
      name: 'Mississippi Department of Human Services',
      scope: 'state',
      city: null,
      website: 'https://www.mdhs.ms.gov',
      phone: '601-359-4500',
    },
    {
      id: 'jackson-ohcd',
      name: 'City of Jackson Office of Housing and Community Development',
      scope: 'city',
      city: 'Jackson',
      website: 'https://jacksonms.gov/government/city-departments/planning-and-development/office-of-housing-and-community-development/',
      phone: null,
    },
    {
      id: 'gulfport-community-development',
      name: 'City of Gulfport Community Development',
      scope: 'city',
      city: 'Gulfport',
      website: 'https://www.gulfport-ms.gov/residents/community_development_.php',
      phone: '228-868-5862',
    },
  ],
  programs: [
    {
      id: 'ms-medicaid',
      name: 'Mississippi Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'ms-division-of-medicaid',
      summary:
        'Mississippi Medicaid is health coverage from the Mississippi Division of Medicaid. The same Mississippi Application for Health Benefits is used for Medicaid and CHIP. The Division’s income chart effective March 1, 2026 lists infants and children, pregnant women, and parents or caretaker relatives with a dependent child under 18. That chart does not list an adult expansion group; parent and caretaker coverage uses a low dollar limit by household size. People age 65 or older, or who are blind or have a disability, are reviewed under separate rules. Apply online at Access MS, medicaid.ms.gov, or HealthCare.gov, or call for a paper application. This is a screening draft, not a decision.',
      whoMayQualify: [
        'Infants and children living in Mississippi',
        'Pregnant women',
        'Parents or caretaker relatives with a dependent child under 18 in the home',
        'People age 65 or older, or who are blind or have a disability',
      ],
      applyUrl: 'https://www.access.ms.gov/consumer/home',
      phone: '1-800-421-2408',
    },
    {
      id: 'ms-chip',
      name: "Children's Health Insurance Program (CHIP)",
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'ms-division-of-medicaid',
      summary:
        'The Children’s Health Insurance Program (CHIP) is a separate health plan certified by the Mississippi Division of Medicaid for uninsured children under 19. Children are tested for Medicaid first. The Division’s chart effective March 1, 2026 lists CHIP for uninsured children up to 209% of the federal poverty level. A child who already has creditable health coverage is not covered by CHIP. Use the same Mississippi Application for Health Benefits. This is a screening draft, not a decision.',
      whoMayQualify: [
        'Uninsured children under age 19',
        'Children above the Medicaid income level for their age and within the CHIP limit the Division of Medicaid publishes',
        'Children who do not already have creditable health coverage',
      ],
      applyUrl: 'https://www.access.ms.gov/consumer/home',
      phone: '1-800-421-2408',
    },
    {
      id: 'ms-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'ms-department-of-human-services',
      summary:
        'The Supplemental Nutrition Assistance Program (SNAP) helps low-income households buy food. The Mississippi Department of Human Services issues benefits on an EBT card. MDHS says someone who typically qualifies works for low wages, is unemployed or works part-time, receives TANF, SSI, or other assistance, or is elderly or disabled and lives on a small income. Households must also meet income and resource limits. MDHS publishes those limits on its SNAP page (chart effective October 1, 2026). Apply at Access MS or a county office, then complete any interview the caseworker schedules. This is a screening draft, not a decision.',
      whoMayQualify: [
        'People who work for low wages',
        'People who are unemployed or work part-time',
        'People who receive TANF, SSI, or other assistance payments',
        'Older adults or people with a disability who live on a small income',
        'Households within the income and resource limits MDHS publishes',
      ],
      applyUrl: 'https://www.access.ms.gov/consumer/home',
      phone: '800-948-3050',
    },
    {
      id: 'ms-tanf',
      name: 'Temporary Assistance for Needy Families (TANF)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'ms-department-of-human-services',
      summary:
        'Temporary Assistance for Needy Families (TANF) is cash assistance from the Mississippi Department of Human Services for families with a child under 18. MDHS says a family must have at least one child under 18 living at home, monthly income at or below the gross limit for that household size, and no more than $2,000 in counted resources. A home and one car are not counted in that resource limit. Approved benefits are paid on a Way2Go card. Some parents are referred to the TANF Work Program. Apply at Access MS or a county office. This is a screening draft, not a decision.',
      whoMayQualify: [
        'Families with at least one child under 18 living at home',
        'Households at or below the TANF gross monthly income limit MDHS publishes for their size',
        'Households with no more than $2,000 in counted resources, not counting a home and one car',
      ],
      applyUrl: 'https://www.access.ms.gov/consumer/home',
      phone: '800-948-3050',
    },
    {
      id: 'ms-liheap',
      name: 'Low-Income Home Energy Assistance Program (LIHEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'ms-department-of-human-services',
      summary:
        'The Low-Income Home Energy Assistance Program (LIHEAP) helps with home energy bills, an energy crisis, and weatherization. The Mississippi Department of Human Services funds it. A local Community Action Agency takes the full application in person and, if approved, pays the energy provider. MDHS says a household that typically qualifies has income at or below 60% of state median income, an energy bill owed to a utility or landlord, and U.S. citizenship or lawful permanent residence. Funding is limited. Households with an older adult, a person with a disability, or a child age 5 or younger are given priority. Start a pre-application on Access MS and choose Community Services. This is a screening draft, not a decision.',
      whoMayQualify: [
        'Households with income at or below 60% of state median income',
        'Households with an energy bill owed to an energy company or a landlord',
        'U.S. citizens or lawful permanent residents',
        'Households with an older adult, a person with a disability, or a child age 5 or younger (priority when funds are limited)',
      ],
      applyUrl: 'https://www.access.ms.gov/consumer/home',
      phone: '1-800-421-0762',
    },
    {
      id: 'ms-ccpp',
      name: 'Child Care Payment Program (CCPP)',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'ms-department-of-human-services',
      summary:
        'The Child Care Payment Program (CCPP) helps a parent pay a child care provider that accepts the subsidy. If the Mississippi Department of Human Services approves the family, it issues a child care certificate naming the child, the provider location, the subsidy, and any parent co-payment. Most parents apply online after choosing a provider, and must be working at least 25 hours a week, in full-time education or approved job training, or a combination. Income limits depend on the priority group and are tied to state median income. Families referred by TANF, transitional child care, child welfare, Healthy Families Mississippi, or a homeless agency may be enrolled by the referring agency instead of the public application. This is a screening draft, not a decision.',
      whoMayQualify: [
        'Parents working at least 25 hours a week, in full-time education or approved job training, or a combination',
        'Families referred by TANF, transitional child care, foster or protective services, Healthy Families Mississippi, or a homeless agency',
        'Teen parents enrolled full-time in school',
        'Parents or children with documented special needs, and children of deployed service members',
        'Families whose income falls in the state-median-income band for their priority group',
      ],
      applyUrl: 'https://www.apps.mdhs.ms.gov/ccis/NewApplication/AppStartPage.aspx',
      phone: '800-877-7882',
    },
    {
      id: 'jackson-housing-rehabilitation',
      name: 'Housing Rehabilitation Program',
      scope: 'city',
      city: 'Jackson',
      category: 'housing',
      agencyId: 'jackson-ohcd',
      summary:
        'The City of Jackson Office of Housing and Community Development publishes a Housing Rehabilitation Program for owner-occupied homes. It covers health and safety repairs such as a roof, plumbing, electrical work, structural safety, and accessibility changes. The city says the household must meet a low- or moderate-income requirement and should contact the office to confirm the income rules and whether an application window is open. The office page does not publish a separate online application or a department phone number. This is a screening draft, not a decision.',
      whoMayQualify: [
        'Owner-occupants in Jackson',
        'Households that meet the city’s low- or moderate-income requirement',
        'Homes with a major health or safety hazard, such as the roof, plumbing, or electrical system',
      ],
      applyUrl: 'https://jacksonms.gov/government/city-departments/planning-and-development/office-of-housing-and-community-development/housing-rehabilitation/',
      phone: null,
    },
    {
      id: 'gulfport-ehra',
      name: 'Emergency Home Repair and Accessibility Program',
      scope: 'city',
      city: 'Gulfport',
      category: 'housing',
      agencyId: 'gulfport-community-development',
      summary:
        'The City of Gulfport Community Development publishes the Emergency Home Repair and Accessibility (EHRA) Program for income-eligible homeowners. The city may provide a grant or a zero-interest deferred or forgivable loan, up to $25,000 over three years, for repairs that affect health, safety, or accessibility. The city’s page says the current pre-application round is closed and will reopen when funding is available. Applicants must own and live in a home inside the city limits, have lived there at least one year, be current on the mortgage and property taxes, and meet the city’s low-income rules, with priority at or below 60% of area median income. This is a screening draft, not a decision.',
      whoMayQualify: [
        'Homeowners who live in a home inside the Gulfport city limits',
        'Owners who have lived in the home at least one year and still occupy it',
        'Owners who are current on the mortgage and property taxes',
        'Households that meet the city’s low-income limit, with priority at or below 60% of area median income',
      ],
      applyUrl: 'https://www.gulfport-ms.gov/residents/resources_homeowners_renters.php',
      phone: '228-868-5862',
    },
    {
      id: 'gulfport-tbra',
      name: 'Tenant-Based Rental Assistance (TBRA)',
      scope: 'city',
      city: 'Gulfport',
      category: 'housing',
      agencyId: 'gulfport-community-development',
      summary:
        'The City of Gulfport publishes a HOME-funded Tenant-Based Rental Assistance program. Back Bay Mission, Climb CDC, and the South Mississippi Housing Authority administer it. The city says it can help with rent and with security and utility deposits for at least one year. It is not help with back rent. The household pays 30% of monthly adjusted income toward rent. The city says applications are accepted as funding is available and links to those three agencies from its homeowners and renters page. Some funding years also cover unincorporated Harrison County. This is a screening draft, not a decision.',
      whoMayQualify: [
        'Very low- or low-income renters in Gulfport',
        'For some funding years, households in unincorporated Harrison County',
        'Households that can pay 30% of monthly adjusted income toward rent',
      ],
      applyUrl: 'https://www.gulfport-ms.gov/residents/resources_homeowners_renters.php',
      phone: '228-868-5862',
    },
  ],
};

export default catalog;
