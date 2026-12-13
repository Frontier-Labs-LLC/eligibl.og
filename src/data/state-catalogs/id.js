/**
 * Idaho screening catalog, drafted 2026-12-13 from Department of Health and
 * Welfare and city pages. A match here is a lead for a person to check, not
 * an eligibility decision. A null phone means the official page does not
 * publish one number for that record.
 */

const idahoCatalog = {
  stateCode: 'ID',
  stateName: 'Idaho',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'id-dhw',
      name: 'Idaho Department of Health and Welfare',
      scope: 'state',
      city: null,
      website: 'https://healthandwelfare.idaho.gov',
      phone: '1-877-456-1233',
    },
    {
      id: 'boise-hcd',
      name: 'Housing and Community Development Division, City of Boise',
      scope: 'city',
      city: 'Boise',
      website: 'https://www.cityofboise.org/departments/planning-and-development-services/housing-and-community-development/',
      phone: '(208) 570-6830',
    },
    {
      id: 'meridian-utility-billing',
      name: 'Utility Billing Division, City of Meridian',
      scope: 'city',
      city: 'Meridian',
      website: 'https://www.meridiancity.org/finance/utility-billing/',
      phone: '208-888-4439',
    },
    {
      id: 'nampa-utility-billing',
      name: 'Utility Billing Department, City of Nampa',
      scope: 'city',
      city: 'Nampa',
      website: 'https://www.cityofnampa.us/utilities',
      phone: '(208) 468-5711',
    },
  ],
  programs: [
    {
      id: 'id-medicaid',
      name: 'Idaho Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'id-dhw',
      summary:
        'Idaho Medicaid is the Department of Health and Welfare health-coverage program. The department lists categories such as Adult Medicaid (including expansion) and Aid to the Aged, Blind, and Disabled Medicaid, and children may be enrolled in Medicaid or CHIP from the same application. Apply online at Idalink, or call 1-877-456-1233. This screening draft does not decide eligibility.',
      whoMayQualify: [
        'Idaho residents who are U.S. citizens or legal immigrants',
        'Households whose income and resources are within the limit for the Medicaid category',
        'Adults who may be reviewed for Adult Medicaid, including expansion',
        'Children under 19 who may be reviewed for Medicaid for children',
        'People who are aged, blind, or disabled and may be reviewed for AABD Medicaid',
      ],
      applyUrl: 'https://idalink.idaho.gov/',
      phone: '1-877-456-1233',
    },
    {
      id: 'id-chip',
      name: "Children's Health Insurance Program (CHIP)",
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'id-dhw',
      summary:
        "The Children's Health Insurance Program (CHIP) is low-cost health coverage for children under 19 whose family income is too high to qualify for Medicaid. A small monthly premium may apply, depending on income. Families use the same Idalink health-coverage application, and the department decides whether a child is enrolled in Medicaid or CHIP. This screening draft does not decide eligibility.",
      whoMayQualify: [
        'Children under 19 who live in Idaho',
        'U.S. citizens or legal residents',
        'Children in families within the department income guidelines and above the Medicaid income limit',
        'Children who do not have private health insurance',
      ],
      applyUrl: 'https://idalink.idaho.gov/',
      phone: '1-877-456-1233',
    },
    {
      id: 'id-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'id-dhw',
      summary:
        'SNAP, formerly called Food Stamps, helps low-income Idaho households buy food with an EBT card. The department food assistance page directs households to apply at Idalink, and the SNAP apply page also takes applications by phone at 1-877-456-1233. Immediate help within seven days may be available when the department criteria for expedited service are met. This screening draft does not decide eligibility.',
      whoMayQualify: [
        'Idaho residents who are citizens or legal immigrants',
        'Households with income under the monthly limits the department publishes',
        'Most households must also have resources under $3,000',
        'Households that, with some exceptions, work or take part in employment and training',
        'Households that are not receiving SNAP from another state',
      ],
      applyUrl: 'https://idalink.idaho.gov/',
      phone: '1-877-456-1233',
    },
    {
      id: 'id-tafi',
      name: 'Temporary Assistance for Families in Idaho (TAFI)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'id-dhw',
      summary:
        "Temporary Assistance for Families in Idaho (TAFI) is Idaho's cash assistance program for eligible low-income families. The department says it pays up to $309 a month and has a 24-month lifetime limit. A caretaker relative may be reviewed for a relative grant. Apply by phone at 1-877-456-1233, or by mail, email, or fax as the apply page describes. This screening draft does not decide eligibility.",
      whoMayQualify: [
        'U.S. citizens or lawful permanent residents',
        'Households that meet the income and resource limits on the TAFI apply page',
        'Families with children, including a caretaker relative responsible for a related child',
        'Adults who may be required to take part in the Employment and Training Program',
        'Caretakers who may be required to cooperate with Child Support Services',
      ],
      applyUrl: 'https://healthandwelfare.idaho.gov/services-programs/financial-assistance/apply-tafi',
      phone: '1-877-456-1233',
    },
    {
      id: 'id-liheap',
      name: 'Low-Income Home Energy Assistance Program (LIHEAP)',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'id-dhw',
      summary:
        'LIHEAP helps eligible Idaho households pay a heating bill. The Department of Health and Welfare publishes the rules and the Application for Energy Assistance, and local Community Action Agencies take the applications. Seasonal help is one payment per program year, October through September. Crisis help is separate and is for households at risk of losing heat or already without it. This screening draft does not decide eligibility.',
      whoMayQualify: [
        'Households that live in Idaho',
        'Households in which at least one member is a U.S. citizen or lawful permanent resident',
        'Households that can show identity and a heating expense',
        'Households within the income guidelines on the heating-assistance apply page',
        'For crisis help, households facing disconnection, already shut off, past due, or with less than 48 hours of bulk fuel, and that have not received a crisis payment in the last 12 months',
      ],
      applyUrl: 'https://healthandwelfare.idaho.gov/services-programs/financial-assistance/home-heating-and-utility-assistance/apply-heating-assistance',
      phone: null,
    },
    {
      id: 'id-iccp',
      name: 'Idaho Child Care Program (ICCP)',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'id-dhw',
      summary:
        'The Idaho Child Care Program (ICCP) helps parents and caretakers pay part of child care costs while they work, go to school, or take part in approved training. The child must be under 13, or older with special needs, and the provider must be registered with ICCP. Apply by phone at 1-877-456-1233, or by mail, email, or fax as the apply page describes. This screening draft does not decide eligibility.',
      whoMayQualify: [
        'Families that live in Idaho',
        'Children who are U.S. citizens or lawful permanent residents',
        'Children under 13, or older children with special needs',
        'Parents or caretakers who are working or in a qualified training or education program',
        'Families using a provider registered as an ICCP provider',
        'Families that meet the income guidelines on the child care apply page',
      ],
      applyUrl: 'https://healthandwelfare.idaho.gov/services-programs/children-families-older-adults/apply-child-care-assistance',
      phone: '1-877-456-1233',
    },
    {
      id: 'boise-home-improvement',
      name: 'Home Improvement Program',
      scope: 'city',
      city: 'Boise',
      category: 'housing',
      agencyId: 'boise-hcd',
      summary:
        'The City of Boise Home Improvement Program helps homeowners inside city limits pay for repairs that keep a home safe, up to code, accessible, or more energy efficient. Assistance is a forgivable, deferred, or traditional loan, recorded as a lien, for households under 80 percent of area median income. Apply through the city Neighborly portal. Funding, staff capacity, and a waitlist affect when work starts. This screening draft does not decide eligibility.',
      whoMayQualify: [
        'Homeowners who live in the home as their primary residence inside Boise city limits',
        'Households with income under 80 percent of area median income',
        'Homes that need eligible safety, code, accessibility, or energy-efficiency repairs',
      ],
      applyUrl: 'https://portal.neighborlysoftware.com/boiseid/Participant',
      phone: '(208) 570-6830',
    },
    {
      id: 'meridian-payment-assistance',
      name: 'Payment Assistance',
      scope: 'city',
      city: 'Meridian',
      category: 'utilities',
      agencyId: 'meridian-utility-billing',
      summary:
        'The City of Meridian, with El-Ada Community Action Partnership, offers eligible utility customers up to $100 a year toward water, sewer, and garbage bills. El-Ada determines whether a customer meets its financial criteria. Schedule an eligibility appointment at 208-377-0700 in Garden City or 208-345-2820 on Vista. This screening draft does not decide eligibility.',
      whoMayQualify: [
        'City of Meridian water, sewer, or garbage customers',
        'Customers who meet the financial criteria El-Ada uses for this assistance',
        'Households seeking up to $100 in a year toward those city utility bills',
      ],
      applyUrl: 'https://www.meridiancity.org/finance/utility-billing/payment-assistance/',
      phone: '208-377-0700',
    },
    {
      id: 'nampa-shares-cares',
      name: 'Nampa Shares & Cares',
      scope: 'city',
      city: 'Nampa',
      category: 'utilities',
      agencyId: 'nampa-utility-billing',
      summary:
        'Nampa Shares & Cares helps City of Nampa customers with water, sewer, and trash bills. Utility Billing describes it for qualifying seniors, residents with a disability, and low-income households. The city sends applicants to the Nampa Salvation Army. That application says the bill must be past due, and it does not cover power or gas. This screening draft does not decide eligibility.',
      whoMayQualify: [
        'People who live in the City of Nampa',
        'Seniors, residents with a disability, or low-income households, as Utility Billing describes the program',
        'Households within the income guidelines used on the application',
        'Applicants with a past-due City of Nampa water, sewer, or trash bill',
      ],
      applyUrl: 'https://form.jotform.com/232885578631166',
      phone: '(208) 468-5711',
    },
  ],
};

export default idahoCatalog;
