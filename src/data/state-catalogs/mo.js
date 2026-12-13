/**
 * Missouri screening draft, dated 2026-12-13.
 * Not an eligibility decision. Phones and URLs are copied from the agency
 * pages named below. Where a page says only "the current income limit,"
 * this file does not fill in a number.
 *
 * State programs: Missouri Department of Social Services (dss.mo.gov) and
 * the Department of Elementary and Secondary Education child care subsidy
 * (dese.mo.gov). City programs are included only where the city publishes
 * one. Kansas City home-repair applications are closed, so that department
 * is listed as an agency and not as a benefit.
 */

const catalog = {
  stateCode: 'MO',
  stateName: 'Missouri',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'mo-dss',
      name: 'Missouri Department of Social Services',
      scope: 'state',
      city: null,
      website: 'https://dss.mo.gov/',
      phone: '1-855-373-4636',
    },
    {
      id: 'mo-dese',
      name: 'Missouri Department of Elementary and Secondary Education',
      scope: 'state',
      city: null,
      website: 'https://dese.mo.gov/',
      phone: '573-751-4212',
    },
    {
      id: 'kc-water',
      name: 'KC Water',
      scope: 'city',
      city: 'Kansas City',
      website: 'https://www.kcwater.us/',
      phone: '816-513-1313',
    },
    {
      id: 'kc-housing',
      name: 'Housing and Community Development',
      scope: 'city',
      city: 'Kansas City',
      website: 'https://www.kcmo.gov/city-hall/housing',
      phone: '816-513-3200',
    },
    {
      id: 'stl-human-services',
      name: 'Department of Human Services',
      scope: 'city',
      city: 'St. Louis',
      website: 'https://www.stlouis-mo.gov/government/departments/human-services/index.cfm',
      phone: '314-612-5900',
    },
    {
      id: 'springfield-planning',
      name: 'Planning and Development',
      scope: 'city',
      city: 'Springfield',
      website: 'https://www.springfieldmo.gov/2387/Housing-Assistance-Programs',
      phone: '417-864-1031',
    },
  ],
  programs: [
    {
      id: 'mo-healthnet',
      name: 'MO HealthNet',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'mo-dss',
      summary:
        'MO HealthNet is Missouri Medicaid. The Family Support Division accepts applications online, by phone, or on paper. Coverage groups include expansion adults, parents and caretakers, seniors, people with disabilities, and pregnant women. A child can be screened on the same application. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Adults age 19-64 who live in Missouri, are U.S. citizens or qualified non-citizens, and are under the annual income limit DSS publishes',
        'Parents or caretakers of a child under 19 who live in Missouri and are under the published income limit',
        'People age 65 or older; DSS states an income screen of 85% of the federal poverty level, with a resource test and a possible spend-down',
        'People who are permanently and totally disabled, under the published income and resource limits',
        'Pregnant women who live in Missouri and are under the published income limit',
      ],
      applyUrl: 'https://dss.mo.gov/healthcare/apply',
      phone: '855-373-9994',
    },
    {
      id: 'mo-healthnet-for-kids',
      name: 'MO HealthNet for Kids',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'mo-dss',
      summary:
        'MO HealthNet for Kids is Missouri health coverage for children, including the Children\'s Health Insurance Program (CHIP). Families use the same MO HealthNet application. DSS publishes a CHIP premium chart, and some households pay a monthly premium. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'A child age 18 or under who lives in Missouri',
        'The child has, or will apply for, a Social Security number',
        'The child is a U.S. citizen or a qualified non-citizen',
        'Household income is under the annual income limit DSS publishes for the household size',
      ],
      applyUrl: 'https://dss.mo.gov/healthcare/apply',
      phone: '855-373-9994',
    },
    {
      id: 'mo-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'mo-dss',
      summary:
        'SNAP is a monthly food benefit loaded to an EBT card. Missouri accepts the application online or on paper, then may require an interview. You typically hear whether you are approved within 30 days. In some emergency cases, benefits can arrive in seven days or less. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'People who live in Missouri',
        'Households at or below the current SNAP income limit',
        'Households with resources of $3,000 or less, or $4,750 or less if a member is over 60 or disabled',
        'Households that have, or agree to apply for, a Social Security number for members who are applying',
      ],
      applyUrl: 'https://dss.mo.gov/food-assistance/apply-for-snap',
      phone: '1-855-373-4636',
    },
    {
      id: 'mo-temporary-assistance',
      name: 'Temporary Assistance',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'mo-dss',
      summary:
        'Temporary Assistance (TA) is Missouri\'s monthly cash benefit for low-income families with children and is the state\'s TANF program. Approved adults take part in the Missouri Work Assistance program. Applicants watch an orientation before applying. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'A parent or guardian of a child under 18, or of a child in high school who is expected to graduate before age 19',
        'The family lives in Missouri',
        'Countable resources are not more than $1,000, not counting the home and one vehicle',
        'Household income is at or below the current Temporary Assistance income limit',
        'The household has, or agrees to apply for, a Social Security number for members who are applying',
      ],
      applyUrl: 'https://dss.mo.gov/temporary-assistance/apply',
      phone: '1-855-373-4636',
    },
    {
      id: 'mo-liheap',
      name: 'Low Income Home Energy Assistance Program (LIHEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'mo-dss',
      summary:
        'LIHEAP can make a one-time Energy Assistance payment toward heating or cooling costs and, when funds allow, Energy Crisis Intervention Program help after a shutoff notice or a similar fuel emergency. Applications go to the contracted agency for the county. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Missouri residents who are responsible for home energy costs, including renters',
        'U.S. citizens, or people legally admitted for permanent residence',
        'Households with $3,000 or less in bank accounts, retirement accounts, or investments',
        'Households at or below the LIHEAP income guidelines for their size',
      ],
      applyUrl: 'https://dss.mo.gov/utility-assistance/liheap',
      phone: '855-373-4636',
    },
    {
      id: 'mo-child-care-subsidy',
      name: 'Child Care Subsidy Program',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'mo-dese',
      summary:
        'The Missouri Child Care Subsidy Program helps pay for child care so a parent can work, look for work, attend job training, or go to school. Families apply in the Child Care Subsidy Parent Portal. The Childhood Resource and Referral Call Center can help with the application. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'A child from birth to age 13, or a child with special needs, or a child receiving protective services',
        'The family needs child care to work, search for work, attend job training, or attend school',
        'Household income is at or below 150% of the federal poverty level',
      ],
      applyUrl: 'https://childcare.mo.gov/parent/s/programs',
      phone: '573-415-8605',
    },
    {
      id: 'kc-water-services-fund',
      name: 'KC Water Services Fund',
      scope: 'city',
      city: 'Kansas City',
      category: 'utilities',
      agencyId: 'kc-water',
      summary:
        'KC Water publishes a bill-payment fund run with the Mid America Assistance Coalition and local social-service agencies. Funds are first-come, first-served. The city points customers to the KC Water Services Fund FAQ for eligibility. KC Water does not process the application itself. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'KC Water customers who need help paying a water bill',
        'The account is in the customer\'s name, or the customer is an authorized user, according to the fund FAQ the city links',
        'The account is not disconnected or charged off, according to that FAQ',
        'Household income is under the poverty guideline published on that FAQ',
      ],
      applyUrl: 'https://www.kcwater.us/customer-support/financial-assistance-resources/',
      phone: '816-513-1313',
    },
    {
      id: 'stl-impacted-tenants-fund',
      name: 'Impacted Tenants Fund',
      scope: 'city',
      city: 'St. Louis',
      category: 'housing',
      agencyId: 'stl-human-services',
      summary:
        'The City of St. Louis Department of Human Services, with Employment Connection, offers one-time help equal to one month of rent at the HUD fair-market rent for the unit being left. It is for renters displaced by a city condemnation or by the May 16 tornado, not general rent relief. Applications are first-come, first-served. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Renters who live in the City of St. Louis',
        'Renters forced to relocate because the City Building Division condemned the rented unit since January 1, 2025',
        'Renters who lived in the City of St. Louis on May 16 and whose rental unit was made uninhabitable by the May 16 tornado',
      ],
      applyUrl: 'https://www.stlouis-mo.gov/government/departments/human-services/impacted-tenants-fund.cfm',
      phone: '314-333-5627',
    },
    {
      id: 'springfield-down-payment-assistance',
      name: 'Down Payment Assistance',
      scope: 'city',
      city: 'Springfield',
      category: 'housing',
      agencyId: 'springfield-planning',
      summary:
        'The City of Springfield offers a deferred, no-interest down-payment and closing-cost loan of up to $9,000 for a primary home inside the city limits. The loan is forgiven over ten years if the buyer keeps it as a primary residence. Buyers need a qualified first mortgage. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'First-time home buyers, or certain displaced persons, purchasing a primary residence',
        'The home is inside the Springfield city limits and the purchase price does not exceed $214,000',
        'Household income is at or below 80% of the Springfield median income, using the city\'s current buyer guide',
        'The buyer is pre-qualified for a qualified first mortgage',
      ],
      applyUrl: 'https://www.springfieldmo.gov/685/Down-Payment-Assistance/',
      phone: '417-864-1098',
    },
  ],
};

export default catalog;
