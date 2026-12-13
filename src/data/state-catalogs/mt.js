/**
 * Montana (MT) aid catalog.
 * Screening draft dated 2026-12-13. It is not an eligibility decision.
 * Names, phones, and URLs come from DPHHS and city pages.
 */

const mtCatalog = {
  stateCode: 'MT',
  stateName: 'Montana',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'mt-dphhs',
      name: 'Montana Department of Public Health and Human Services',
      scope: 'state',
      city: null,
      website: 'https://dphhs.mt.gov/',
      phone: '1-888-706-1535',
    },
    {
      id: 'billings-community-development',
      name: 'City of Billings Community Development Division',
      scope: 'city',
      city: 'Billings',
      website: 'https://www.billingsmt.gov/114/Community-Development',
      phone: '406-657-8281',
    },
    {
      id: 'missoula-utility-operations',
      name: 'City of Missoula Utility Operations & Maintenance',
      scope: 'city',
      city: 'Missoula',
      website: 'https://www.missoula.gov/1256/Utility-Operations-Maintenance',
      phone: '406-552-6000',
    },
  ],
  programs: [
    {
      id: 'mt-medicaid',
      name: 'Montana Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'mt-dphhs',
      summary:
        'Montana Medicaid pays for covered medical care for eligible residents. Adults may be screened for the HELP expansion plan, and children may be screened for Healthy Montana Kids Plus. Apply through the Office of Public Assistance. This is a screen, not a coverage decision.',
      whoMayQualify: [
        'Montana residents who are not already determined ineligible for every Medicaid category',
        'Adults ages 19 through 64 with household income up to 138% of the federal poverty level, who cannot get Medicare and are not incarcerated, for the HELP plan',
        'Children with household income at or below 143% of the federal poverty level under the Healthy Montana Kids Plus standard effective April 1, 2026',
        'Pregnant women, seniors, and people with disabilities, under separate Medicaid categories',
        'HELP adults who can show about 80 hours a month of work, school, training, or community service, or an exemption listed in the 2026 Montana Medicaid Member Guide',
      ],
      applyUrl: 'https://apply.mt.gov/',
      phone: '1-888-706-1535',
    },
    {
      id: 'mt-healthy-montana-kids',
      name: 'Healthy Montana Kids (HMK)',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'mt-dphhs',
      summary:
        'Healthy Montana Kids is Montana’s Children’s Health Insurance Program. It offers free or low-cost coverage for eligible children up to age 19 whose family income is above Healthy Montana Kids Plus. The same public-assistance application screens children for Medicaid and HMK.',
      whoMayQualify: [
        'Children under 19 who live in Montana',
        'Household income above the Healthy Montana Kids Plus standard and at or below 261% of the federal poverty level, using the DPHHS standard effective April 1, 2026',
        'Children who do not already have creditable health insurance',
      ],
      applyUrl: 'https://apply.mt.gov/',
      phone: '1-888-706-1535',
    },
    {
      id: 'mt-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'mt-dphhs',
      summary:
        'SNAP provides a monthly food benefit for households that buy and prepare meals together and meet Montana’s income and resource rules. Households in an immediate food crisis may be screened for expedited benefits. The DPHHS overview, not this catalog, is the income chart.',
      whoMayQualify: [
        'People who live together and buy and prepare meals together, including spouses and children under 22 who live with a parent',
        'Household members who are U.S. citizens or qualifying noncitizens and who will provide or apply for a Social Security number',
        'Households within the gross and net income standards and resource guidelines on the DPHHS SNAP overview',
        'Able-bodied members ages 16 through 59 who register for work, unless a published exemption applies',
      ],
      applyUrl: 'https://apply.mt.gov/',
      phone: '1-888-706-1535',
    },
    {
      id: 'mt-tanf',
      name: 'Temporary Assistance for Needy Families (TANF)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'mt-dphhs',
      summary:
        'TANF cash assistance is temporary monthly cash help for needy families with a child, and for some pregnant women in the last trimester. Adults must sign and follow an employability plan. Receipt is generally limited to 60 months in an adult’s lifetime unless the state grants an extension.',
      whoMayQualify: [
        'A minor child living with a specified caretaker relative, that child’s eligible siblings, or a pregnant woman in the last trimester who has no other eligible children',
        'Families with countable resources under $3,000 and countable income within the gross and net standards on the DPHHS TANF page',
        'Montana residents who meet citizenship or immigration rules and provide a Social Security number',
        'Caretakers who cooperate with child support and with the employability plan',
        'Adults who have not already received 60 months of TANF cash assistance, unless the state grants an extension',
      ],
      applyUrl: 'https://apply.mt.gov/',
      phone: '1-888-706-1535',
    },
    {
      id: 'mt-liheap',
      name: 'Low Income Home Energy Assistance Program (LIHEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'mt-dphhs',
      summary:
        'LIHEAP can pay part of a winter energy bill for eligible homeowners and renters, and may help with a furnace emergency. DPHHS takes heating applications during the October 1 through April 30 heating season. Households can start online or at the local or tribal energy office, which makes the decision.',
      whoMayQualify: [
        'Homeowners and renters who are responsible for residential energy costs',
        'Households within the 2026–2027 LIHEAP income and resource limits published by DPHHS',
        'Households receiving SNAP, Supplemental Security Income, or TANF, who may be screened as automatically eligible',
      ],
      applyUrl: 'https://apply.mt.gov/',
      phone: null,
    },
    {
      id: 'mt-best-beginnings',
      name: 'Best Beginnings Child Care Scholarship',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'mt-dphhs',
      summary:
        'The Best Beginnings Child Care Scholarship helps eligible families pay a licensed provider or approved family, friend, and neighbor caregiver. Families pay a sliding-scale copay to the provider. Parents apply in the MAQCS parent portal with a State of Montana Okta account, and the local child care agency decides the case.',
      whoMayQualify: [
        'Families with a child who needs care in licensed care or with an approved family, friend, or neighbor provider',
        'Families earning less than 185% of the federal poverty level',
        'Two-parent families working at least 120 hours a month, or a single parent working at least 60 hours a month',
        'Parents in school or training full time, and teen parents attending high school or an equivalency program',
        'Households that cooperate with child support unless they receive TANF or have an approved reason not to',
      ],
      applyUrl: 'https://okta.loginmt.com/app/salesforce/exkvcgnmbujVua7xl4x7/sso/saml',
      phone: null,
    },
    {
      id: 'billings-first-time-homebuyer',
      name: 'First Time Homebuyer Program',
      scope: 'city',
      city: 'Billings',
      category: 'housing',
      agencyId: 'billings-community-development',
      summary:
        'The City of Billings offers a zero-interest, deferred-payment loan of up to 20% of the purchase price to help an income-eligible household buy a first home. Applicants must finish a homebuyer education class before buying. Funding is first-come, first-served and was listed as available as of December 1, 2026.',
      whoMayQualify: [
        'Households or individuals earning no more than 80% of the area median income, using the HUD limits the city posts',
        'Buyers using the city loan to purchase a first home',
        'Applicants who complete the required homebuyer education class before buying',
      ],
      applyUrl: 'https://www.surveymonkey.com/r/BillingsFTHB',
      phone: '406-657-8281',
    },
    {
      id: 'missoula-low-income-water-discount',
      name: 'Low-Income Water Discount',
      scope: 'city',
      city: 'Missoula',
      category: 'utilities',
      agencyId: 'missoula-utility-operations',
      summary:
        'The City of Missoula publishes a discount on the water portion of the city utility bill for households enrolled in a low-income program through the Human Resource Council. The city does not publish a separate application form; the discount amount is in the utility rate schedule.',
      whoMayQualify: [
        'Households enrolled in a low-income program through the Human Resource Council',
        'Customers whose city utility bill includes Missoula water charges',
      ],
      applyUrl: 'https://www.missoula.gov/2856/Utility-Assistance-Programs',
      phone: '406-552-6000',
    },
  ],
};

export default mtCatalog;
