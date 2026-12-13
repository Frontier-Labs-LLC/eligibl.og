/**
 * Oklahoma screening catalog, drafted 2026-12-13.
 * Names, phones, and URLs are taken from the agencies that publish them.
 * This is a screening draft, not an eligibility decision.
 */

const catalog = {
  stateCode: 'OK',
  stateName: 'Oklahoma',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'ohca',
      name: 'Oklahoma Health Care Authority',
      scope: 'state',
      city: null,
      website: 'https://oklahoma.gov/ohca.html',
      phone: '405-522-7300',
    },
    {
      id: 'oklahoma-human-services',
      name: 'Oklahoma Human Services',
      scope: 'state',
      city: null,
      website: 'https://oklahoma.gov/okdhs.html',
      phone: '(405) 522-5050',
    },
    {
      id: 'okc-utilities',
      name: 'Oklahoma City Utilities Department',
      scope: 'city',
      city: 'Oklahoma City',
      website: 'https://www.okc.gov/utilities',
      phone: '(405) 297-2833',
    },
    {
      id: 'tulsa-housing-office',
      name: 'City of Tulsa Housing Office',
      scope: 'city',
      city: 'Tulsa',
      website: 'https://www.cityoftulsa.org/developmentbusiness/housing-office/',
      phone: '918-596-7507',
    },
  ],
  programs: [
    {
      id: 'ok-soonercare',
      name: 'SoonerCare',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'ohca',
      summary:
        'SoonerCare is the Oklahoma Medicaid program, run by the Oklahoma Health Care Authority. It helps pay for medical care for people who meet agency citizenship, income, and category rules, including adults ages 19-64 under Medicaid expansion. Most of those groups can start the online application; the agency says people who are 65 or older, blind, or disabled, and some long-term care groups, apply through Oklahoma Human Services instead. Screening draft only; the agency decides.',
      whoMayQualify: [
        'Adults ages 19-64 who are not eligible for Medicare and whose income is at or below 138% of the federal poverty level (the agency describes this as 133% with a 5% disregard)',
        'Children under 19 and pregnant women who meet SoonerCare guidelines',
        'Parents or caretakers of children under 19 who meet SoonerCare income guidelines',
        'People 65 or older, and people who are blind or have a disability, when Oklahoma Human Services finds they meet SoonerCare rules',
        'Women under 65 who need treatment for breast or cervical cancer',
      ],
      applyUrl: 'https://www.apply.okhca.org/Site/Rights.aspx',
      phone: '800-987-7767',
    },
    {
      id: 'ok-chip',
      name: 'SoonerCare (Children\'s Health Insurance Program)',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'ohca',
      summary:
        'The Oklahoma Health Care Authority says the Children\'s Health Insurance Program and Medicaid operate together as SoonerCare. Children from newborn up to age 19 use the same SoonerCare application, and the agency places a child who qualifies into the coverage that fits the household. The agency also uses CHIP funds for separate programs, Soon-to-be-Sooners and Insure Oklahoma employer-sponsored insurance for some children. Screening draft only; the agency decides.',
      whoMayQualify: [
        'Children from newborn up to age 19',
        'Children in households that meet the citizenship and income guidelines the Oklahoma Health Care Authority publishes for SoonerCare',
      ],
      applyUrl: 'https://www.apply.okhca.org/Site/Rights.aspx',
      phone: '800-987-7767',
    },
    {
      id: 'ok-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'oklahoma-human-services',
      summary:
        'SNAP is the food benefit run by Oklahoma Human Services. An approved household gets a monthly amount on an EBT card to buy food. Apply at OKDHSLive, then complete an interview and turn in verification. The agency says a decision is made within 30 days, and unemployed adults ages 18 to 53 may have to meet work rules. Screening draft only; the agency decides.',
      whoMayQualify: [
        'U.S. citizens or qualified non-citizens',
        'Households that meet the income standards Oklahoma Human Services publishes',
        'Households that provide Social Security numbers for members included in the benefit',
      ],
      applyUrl: 'https://www.okdhslive.org/',
      phone: '1-866-411-1877',
    },
    {
      id: 'ok-tanf',
      name: 'Temporary Assistance for Needy Families (TANF)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'oklahoma-human-services',
      summary:
        'TANF is time-limited cash assistance from Oklahoma Human Services for families with a minor child who is deprived of parental support because of absence, death, incapacity, or unemployment. The agency also ties the benefit to a work plan and says the interview must be in person at a local office. Apply at OKDHSLive or with Form 08MP001E. Screening draft only; the agency decides.',
      whoMayQualify: [
        'Families responsible for a minor child living in the home',
        'Families in which a child is deprived of parental support because of absence, death, incapacity, or unemployment',
        'U.S. citizens or legal aliens who meet the TANF income standards',
        'Households that agree to cooperate with child support and a TANF work plan',
      ],
      applyUrl: 'https://www.okdhslive.org/',
      phone: '1-866-411-1877',
    },
    {
      id: 'ok-liheap',
      name: 'Low-Income Home Energy Assistance Program (LIHEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'oklahoma-human-services',
      summary:
        'LIHEAP helps eligible households with winter heating, summer cooling, and energy-crisis bills. Oklahoma Human Services takes applications at OKDHSLive during open enrollment, and only one payment per household is allowed for each part of the program. For federal fiscal year 2027 the agency posted winter heating as opening December 15, 2026, energy-crisis assistance as opening April 13, 2027, and summer cooling as opening July 13, 2027. It says those dates can slip and each part stays open until the funds run out. A life-threatening energy crisis can be reported year-round at (405) 522-5050. A household that includes a citizen of a federally recognized Native nation may apply through Oklahoma Human Services or a tribal program, not both for the same component in the same federal fiscal year. Screening draft only; the agency decides.',
      whoMayQualify: [
        'Households responsible for paying their home energy bill',
        'U.S. citizens or people legally admitted for permanent residence',
        'Households that meet the income guidelines for their size',
        'Everyone on the same utility meter, who must apply together',
      ],
      applyUrl: 'https://www.okdhslive.org/',
      phone: '(405) 522-5050',
    },
    {
      id: 'ok-child-care-subsidy',
      name: 'Child Care Subsidy',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'oklahoma-human-services',
      summary:
        'Child Care Subsidy helps parents who meet income rules pay a licensed child care provider while they work, attend training, or go to school. Oklahoma Human Services pays the provider, and the family may owe a copay based on income and household size. Apply at OKDHSLive; an interview and verification are required. People who cannot apply online can call (405) 522-5050 or visit a local Oklahoma Human Services Center. Screening draft only; the agency decides.',
      whoMayQualify: [
        'Parents or caretakers who are working, in school, or in training and who meet income and household-size rules',
        'Children from birth through age 13',
        'Children with disabilities up to age 19',
        'Families using a licensed child care provider that contracts with Oklahoma Human Services',
      ],
      applyUrl: 'https://www.okdhslive.org/',
      phone: '(405) 521-3431',
    },
    {
      id: 'okc-h2o',
      name: 'Help 2 Others (H2O)',
      scope: 'city',
      city: 'Oklahoma City',
      category: 'utilities',
      agencyId: 'okc-utilities',
      summary:
        'Help 2 Others (H2O) is the Oklahoma City Utilities Department program that uses customer donations for one-time help paying an Oklahoma City Utilities bill. The city says the Salvation Army screens requests and schedules appointments. The city tells customers to call the Salvation Army to ask whether they can apply. Screening draft only; the city and the Salvation Army decide.',
      whoMayQualify: [
        'Oklahoma City Utilities customers who need help paying a utilities bill',
        'Households that can bring the documents the city lists for an appointment, including photo ID, proof of residency, and proof of household income',
      ],
      applyUrl: 'https://www.okc.gov/Services/Water-Trash-Recycling/Pay-Bill/Bill-Pay-Assistance',
      phone: '(405) 246-1100',
    },
    {
      id: 'okc-reduced-trash-rate',
      name: 'Reduced Trash Rate',
      scope: 'city',
      city: 'Oklahoma City',
      category: 'utilities',
      agencyId: 'okc-utilities',
      summary:
        'The Oklahoma City Utilities Department offers a reduced trash rate to customers who meet the Federal Poverty Guidelines for the current year. The department says qualifying customers may be enrolled when service starts, and other customers can ask Utilities Customer Service for a review. That review can require an affidavit and a copy of a federal tax return. Screening draft only; the department decides.',
      whoMayQualify: [
        'Oklahoma City Utilities customers who meet the Federal Poverty Guidelines for the current year',
      ],
      applyUrl: 'https://www.okc.gov/Services/Water-Trash-Recycling/Pay-Bill/Bill-Pay-Assistance',
      phone: '(405) 297-2833',
    },
    {
      id: 'tulsa-emergency-repair-grant',
      name: 'Emergency Repair Grant',
      scope: 'city',
      city: 'Tulsa',
      category: 'housing',
      agencyId: 'tulsa-housing-office',
      summary:
        'The City of Tulsa Housing Office Emergency Repair Grant pays for emergency repairs to owner-occupied homes inside Tulsa city limits when the problem threatens health or safety. The city says the grant does not have to be repaid, household income must be at or below 50% of area median income, and the home cannot be in a designated floodplain. Homeowners email the Housing Office or call to ask how to turn in an application. The rehabilitation loan from that office is not taking applications. Screening draft only; the Housing Office decides.',
      whoMayQualify: [
        'Homeowners who own and live in a home inside Tulsa city limits',
        'Households with income at or below 50% of area median income',
        'Homes that are not in a designated floodplain and need a health or safety repair, such as electrical, plumbing, roof, heating, doors and windows, or service lines',
      ],
      applyUrl: 'https://www.cityoftulsa.org/developmentbusiness/housing-office/emergency-repair-and-rehab-programs/',
      phone: '(918) 576-5552',
    },
  ],
};

export default catalog;
