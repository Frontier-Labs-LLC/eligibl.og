/**
 * New Mexico benefit screening catalog.
 * Drafted 2026-12-13 from official agency pages.
 * This is a screening draft, not an eligibility decision.
 */

const catalog = {
  stateCode: 'NM',
  stateName: 'New Mexico',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'nm-hca',
      name: 'New Mexico Health Care Authority',
      scope: 'state',
      city: null,
      website: 'https://www.hca.nm.gov',
      phone: '1-800-283-4465',
    },
    {
      id: 'nm-ececd',
      name: 'New Mexico Early Childhood Education and Care Department',
      scope: 'state',
      city: null,
      website: 'https://www.nmececd.org',
      phone: '1-800-832-1321',
    },
    {
      id: 'nm-albuquerque-hhh',
      name: 'City of Albuquerque Health, Housing & Homelessness',
      scope: 'city',
      city: 'Albuquerque',
      website: 'https://www.cabq.gov/health-housing-homelessness/',
      phone: '505-768-2000',
    },
    {
      id: 'nm-las-cruces-housing',
      name: 'City of Las Cruces Housing and Neighborhood Services',
      scope: 'city',
      city: 'Las Cruces',
      website: 'https://lascruces.gov/resident/resident-resources/housing-resources/affordable-housing/',
      phone: '575-528-3022',
    },
    {
      id: 'nm-santa-fe-community-services',
      name: 'City of Santa Fe Community Services Department',
      scope: 'city',
      city: 'Santa Fe',
      website: 'https://santafenm.gov/community-services',
      phone: '505-955-6728',
    },
  ],
  programs: [
    {
      id: 'nm-medicaid',
      name: 'New Mexico Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'nm-hca',
      summary:
        'New Mexico Medicaid provides no-cost or low-cost health coverage. The Health Care Authority Medical Assistance Division oversees the program, and the Income Support Division determines eligibility. Most members receive care through Turquoise Care, the statewide managed care program, or through fee-for-service Medicaid. Native American members may be able to choose fee-for-service. Apply at YesNM, by paper application, or at an HCA field office. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Adults ages 19 through 64 with household income up to 138% of the federal poverty level',
        'Pregnant people with household income up to 250% of the federal poverty level',
        'Children and teens; the Health Care Authority says income limits depend on age and coverage category',
        'People with disabilities, and older adults, including some who need long-term services and supports',
        'New Mexico residents who are U.S. citizens or have a qualified immigration status',
      ],
      applyUrl: 'https://yes.nm.gov',
      phone: '1-800-283-4465',
    },
    {
      id: 'nm-chip',
      name: 'Children\'s Health Insurance Program (CHIP)',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'nm-hca',
      summary:
        'New Mexico runs the Children\'s Health Insurance Program (CHIP) as a Medicaid expansion, not as a separate insurance brand. Health Care Authority rule 8.295.600 NMAC describes full Medicaid services for a child age 5 or under with countable income above 240% and under 300% of the federal poverty level, and for a child age 6 through 18 with countable income above 190% and under 240%. Children at or below the lower thresholds are screened for children\'s Medicaid on the same YesNM application. The Health Care Authority decides the category. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'A child age 5 or under living in New Mexico, with household countable income above 240% and under 300% of the federal poverty level',
        'A child age 6 through 18 living in New Mexico, with household countable income above 190% and under 240% of the federal poverty level',
        'Children below those income bands, who are screened for children\'s Medicaid instead of CHIP on the same application',
        'Applicants who meet New Mexico Medicaid residency and citizenship or qualified immigration rules',
      ],
      applyUrl: 'https://yes.nm.gov',
      phone: '1-800-283-4465',
    },
    {
      id: 'nm-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'nm-hca',
      summary:
        'SNAP helps people with low incomes buy groceries. Approved households get a monthly benefit on an EBT card. The Health Care Authority SNAP page says New Mexico uses broad-based categorical eligibility up to 165% of the federal poverty level and says most households have no asset test. The FFY 2027 guideline chart linked from that page (ISD 017, revised September 15, 2026) lists a 130% gross-income standard, a 200% gross-income standard for categorical eligibility, and asset limits. The agency\'s determination controls. Some adults must complete 80 hours of work or approved activities each month unless exempt. Apply at YesNM. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'People living in New Mexico who buy and prepare food together',
        'U.S. citizens or eligible non-citizens who can verify identity and provide a Social Security number unless exempt',
        'Households within the SNAP income limits the Health Care Authority applies; the program page and the FFY 2027 chart describe the gross-income screen differently',
        'Some adults, unless exempt, who can meet the 80-hour monthly work or activity rule the SNAP page describes',
      ],
      applyUrl: 'https://yes.nm.gov',
      phone: '1-800-283-4465',
    },
    {
      id: 'nm-tanf',
      name: 'New Mexico Works (TANF)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'nm-hca',
      summary:
        'The Health Care Authority program page calls this Temporary Assistance for Needy Families (TANF): monthly cash for families with children, plus help with child care and job training. The FFY 2027 cash chart titles the benefit New Mexico Works cash and lists a gross income standard of 85% of the federal poverty guidelines and a net income standard of 100%, along with resource limits. Apply at YesNM, by paper application, or at an HCA field office. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Families living in New Mexico',
        'A child under 18 in the home, or an 18-year-old who is still in high school and will graduate before turning 19',
        'Households within the TANF income and resource limits the Health Care Authority publishes on the New Mexico Works cash chart',
      ],
      applyUrl: 'https://yes.nm.gov',
      phone: '1-800-283-4465',
    },
    {
      id: 'nm-liheap',
      name: 'Low-Income Home Energy Assistance Program (LIHEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'nm-hca',
      summary:
        'LIHEAP helps eligible households pay home heating and cooling costs. The Health Care Authority\'s FFY 2027 income chart screens gross household income through 150% of the federal poverty guidelines and uses a point system for the benefit amount. The same chart says households must also meet residency, citizenship or qualified immigration status, Social Security number, and energy-cost requirements. The program page says to ask for faster help if power is shut off, a disconnect notice has arrived, or the household is running low on wood, propane, or other fuel. Apply at YesNM or with the LIHEAP application. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Households living in New Mexico',
        'Households that meet LIHEAP citizenship or qualified immigration status and Social Security number requirements',
        'Households with gross income within the LIHEAP guidelines the Health Care Authority publishes; the FFY 2027 chart goes through 150% of the federal poverty guidelines',
        'Households that can show a home energy cost, including households facing a shutoff, a disconnect notice, or low bulk fuel',
      ],
      applyUrl: 'https://yes.nm.gov',
      phone: '1-800-283-4465',
    },
    {
      id: 'nm-child-care-assistance',
      name: 'Child Care Assistance',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'nm-ececd',
      summary:
        'Child Care Assistance is the Early Childhood Education and Care Department program that helps families pay for child care. The department\'s universal child care materials say no-cost care is open regardless of income to New Mexico families who are working or in school. The program FAQ still points to income guidelines and says a parent or guardian may qualify while working, in school, looking for work, or in job training, with a possible exemption for a documented incapacity. The online application says parents do not have to provide proof of citizenship, immigration status, or a Social Security number; that information is required for a participating child. Apply at the ECECD eligibility portal, by email, or at a local child care office. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'A parent or legal guardian who lives in New Mexico',
        'An adult who is working, in school, actively looking for a job, or in job training, unless the department grants an incapacity exemption',
        'A child in the home who needs child care',
        'Families the department\'s universal child care materials describe as eligible regardless of income; ECECD still reviews each application',
      ],
      applyUrl: 'https://eligibility.ececd.nm.gov',
      phone: '1-800-832-1321',
    },
    {
      id: 'nm-albuquerque-emergency-rental-utility',
      name: 'Emergency Rental & Utility Assistance Program',
      scope: 'city',
      city: 'Albuquerque',
      category: 'housing',
      agencyId: 'nm-albuquerque-hhh',
      summary:
        'The City of Albuquerque Division of Health and Social Services, in the Health, Housing & Homelessness department, publishes an emergency rental and utility assistance program. It can help renters with unpaid rent and utilities when they are at risk of eviction or a utility shutoff. The city says funding is limited and help depends on available funds. There is no single online application; the city says to contact the Health & Social Services Center for your address. Published center phones are John Marshall 505-848-1345, Alamosa 505-836-8800, Dede Feldman Los Griegos 505-761-4050, and Ruth M. Adams 505-767-5700. The department also lists 311 at 505-768-2000. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Renters who live in Albuquerque',
        'Households behind on rent and at risk of eviction, or behind on utilities and at risk of shutoff',
        'Households the city can help while program funds are available',
      ],
      applyUrl: 'https://www.cabq.gov/health-housing-homelessness/housing/eviction-prevention',
      phone: '505-768-2000',
    },
  ],
};

export default catalog;
