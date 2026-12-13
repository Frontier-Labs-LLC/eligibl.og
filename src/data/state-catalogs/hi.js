/**
 * Hawaii screening catalog.
 * Drafted 2026-12-13 from official agency pages. A match here is a screening
 * draft, not an eligibility decision. Phones and URLs are the ones those
 * pages publish. Honolulu's Department of Community Services publishes a
 * Housing Choice Voucher program. Its early childhood page is a resource
 * coordinator, not a child care subsidy, so no city child care benefit is listed.
 */

const catalog = {
  stateCode: 'HI',
  stateName: 'Hawaii',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'hi-med-quest',
      name: 'Department of Human Services, Med-QUEST Division',
      scope: 'state',
      city: null,
      website: 'https://medquest.hawaii.gov/',
      phone: '1-800-316-8005',
    },
    {
      id: 'hi-bessd',
      name: 'Department of Human Services, Benefit, Employment & Support Services Division',
      scope: 'state',
      city: null,
      website: 'https://humanservices.hawaii.gov/bessd/',
      phone: '1-855-643-1643',
    },
    {
      id: 'hi-honolulu-dcs',
      name: 'City and County of Honolulu Department of Community Services',
      scope: 'city',
      city: 'Honolulu',
      website: 'https://www.honolulu.gov/dcs/',
      phone: '(808) 768-7762',
    },
  ],
  programs: [
    {
      id: 'hi-medicaid',
      name: 'Med-QUEST (Medicaid)',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'hi-med-quest',
      summary:
        'Med-QUEST is the Department of Human Services division that provides Medicaid in Hawaii. Its FAQ lists income screens of up to 313% of the federal poverty level for children, 196% for pregnant women, 105% for parents and caretaker relatives, and 138% for adults under 65 who are not receiving Supplemental Security Income or Medicare. People 65 or older, or who are blind or disabled, are screened with separate income and asset rules, including a medically needy spend-down. The Apply for Medicaid page says to apply online, call 1-800-316-8005, or use the DHS 1100 form. mybenefits.hawaii.gov redirects to that online application. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Children, up to 313% of the federal poverty level on the Med-QUEST FAQ',
        'Pregnant women, up to 196% of the federal poverty level on the Med-QUEST FAQ',
        'Parents and caretaker relatives, up to 105% of the federal poverty level on the Med-QUEST FAQ',
        'Adults under 65 who are not receiving Supplemental Security Income or Medicare, up to 138% of the federal poverty level on the Med-QUEST FAQ',
        'People 65 or older, or who are blind or disabled, with income up to 100% of the federal poverty level and assets up to $2,000 for one person or $3,000 for two, or through the medically needy spend-down Med-QUEST describes',
      ],
      applyUrl: 'https://medical.mybenefits.hawaii.gov',
      phone: '1-800-316-8005',
    },
    {
      id: 'hi-chip',
      name: "Children's Health Insurance Program (CHIP)",
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'hi-med-quest',
      summary:
        "Hawaii's Children's Health Insurance Program (CHIP) is part of Medicaid and is run by the Med-QUEST Division. The division says CHIP started in Hawaii in July 2000. The same application covers Medicaid and CHIP. The Med-QUEST FAQ lists children up to 313% of the federal poverty level, and its 2026 income chart has a separate S-CHIP group for a child under 19 at that top band. A child at a lower income may be placed in a Medicaid group instead. Med-QUEST decides. This is a screening draft, not an eligibility decision.",
      whoMayQualify: [
        'Children under 19 living in Hawaii',
        'Children within the income level Med-QUEST publishes for CHIP, up to 313% of the federal poverty level on the FAQ and the 2026 S-CHIP line of the income chart',
        'Families who use the same Med-QUEST application that asks about Medicaid and CHIP',
      ],
      applyUrl: 'https://medical.mybenefits.hawaii.gov',
      phone: '1-800-316-8005',
    },
    {
      id: 'hi-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'hi-bessd',
      summary:
        'SNAP is the food benefit the Benefit, Employment & Support Services Division administers in Hawaii. Approved households get benefits on an EBT card. The division publishes gross income standards at 130% of the federal poverty level and, under broad-based categorical eligibility, 200%. It says that as of February 1, 2025, most broad-based categorical eligibility households are not subject to the net income test, and that its income chart is for reference only. An intake worker decides. Apply through the Public Assistance Information System. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Hawaii residents',
        'U.S. citizens and some non-citizens admitted for permanent residence, as the SNAP page describes',
        'Households within the 130% gross income standard, or within the 200% broad-based categorical eligibility standard the division publishes',
        'Households in which every member receives or is authorized to receive TANF or SSI cash assistance',
        'Households with an elderly or disabled member, which the division says are subject only to the net income test unless another rule applies',
      ],
      applyUrl: 'https://pais.dhs.hawaii.gov/PAIS/#!/',
      phone: '1-855-643-1643',
    },
    {
      id: 'hi-tanf',
      name: 'Temporary Assistance for Needy Families (TANF)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'hi-bessd',
      summary:
        'TANF is Hawaii\'s federal cash assistance program for families with a minor child living with a parent or other specified relative. The division says family members must be U.S. citizens for TANF, and that state-funded Temporary Assistance for Other Needy Families (TAONF) follows the same rules for families that include a non-citizen. It publishes a gross income test below 185% of the 2006 federal poverty level ($2,941 for a family of three) and an adjusted net income test below 100% of that 2006 level ($1,590 for a family of three). Assets are disregarded. Help is limited to 60 months, and adults generally must take part in First-To-Work. Apply through the same Public Assistance Information System used for SNAP. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'A family with a minor child living with a parent or other specified relative',
        'An 18-year-old who is a full-time high school student, or in an equivalent vocational or technical program, until graduation or age 19',
        'U.S. citizen family members for federal TANF',
        'Families that include a non-citizen, which the division says are screened for state-funded TAONF instead of federal TANF',
        'Families under the gross and net income tests the TANF page publishes',
      ],
      applyUrl: 'https://pais.dhs.hawaii.gov/PAIS/#!/',
      phone: '1-855-643-1643',
    },
    {
      id: 'hi-liheap',
      name: 'Hawaii Home Energy Assistance Program (H-HEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'hi-bessd',
      summary:
        'H-HEAP is Hawaii\'s Low Income Home Energy Assistance Program (LIHEAP). It can make one payment in a program year (October 1 through September 30) toward an electric or gas bill. Energy Crisis Intervention is for a household with a disconnect notice and is accepted year-round, with limited monthly approvals. Energy Credit is accepted only in June. Do not send the application to a Department of Human Services office. The community action agency for the island accepts it, and the state application packet lists those agencies. There is no single statewide application phone. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Hawaii households that pay an electric or gas bill for the home',
        'Households whose electric or gas service has been or will be disconnected and that have a disconnect notice, for Energy Crisis Intervention',
        'Households that are not in a shutoff crisis and that apply in June, for Energy Credit',
        'Households that can document identity, Social Security numbers for members over 1 year old, residence, the utility bill, and the prior month\'s income',
      ],
      applyUrl: 'https://humanservices.hawaii.gov/bessd/files/2026/06/2026-Application-Packet.pdf',
      phone: null,
    },
    {
      id: 'hi-child-care',
      name: 'Child Care Subsidy',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'hi-bessd',
      summary:
        'The Child Care Subsidy, formerly Child Care Connection Hawaii, helps pay a DHS-approved provider so a parent can work, attend school, or take part in job training. Gross monthly income must not exceed 85% of the state median income for the family size. In a two-parent family, both parents generally must be in one of those activities unless care is required for protective reasons. Applications are accepted year-round. Apply online or send the DHS 911 to the Child Care Subsidy Unit. Preschool Open Doors is a separate preschool subsidy with its own season and is not this program. The unit decides. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'A child under 13, or a child from 13 to 18 who cannot do self-care and lives with a parent or caretaker',
        'A parent or caretaker who is employed, in school, or in job training',
        'In a two-parent family, both parents in work, school, or job training, unless care is for protective purposes',
        'Gross monthly income at or below 85% of the state median income for the family size',
      ],
      applyUrl: 'https://childcaresubsidyapplication.dhs.hawaii.gov/',
      phone: '1-855-643-1643',
    },
    {
      id: 'hi-honolulu-hcv',
      name: 'Housing Choice Voucher Program (Section 8)',
      scope: 'city',
      city: 'Honolulu',
      category: 'housing',
      agencyId: 'hi-honolulu-dcs',
      summary:
        'The City and County of Honolulu Department of Community Services publishes a Housing Choice Voucher (Section 8) program that can help a qualifying family pay rent to a participating landlord. The city says the waiting list is closed and is not expected to reopen for about three years. When the list is open, the city says the pre-application is online and there is no fee. The 2026 income limits on the city page include $53,900 for one person and $77,000 for a family of four. Being placed on a past list is not an approval. This is a screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Households within the income limits the city publishes for the Housing Choice Voucher program',
        'Households that meet HUD\'s definition of a family, as the city states',
        'Households that can provide a Social Security number for each member, as required',
        'People who can document citizenship or eligible immigration status',
        'Applicants who meet the city\'s background screening rules',
      ],
      applyUrl: 'https://www.honolulu.gov/dcs/dcs-cad-section-8-housing-choice-voucher/',
      phone: '(808) 768-7077',
    },
  ],
};

export default catalog;
