/**
 * New Hampshire screening catalog. Drafted 2026-12-13 from public state and city pages.
 * A match here is not an eligibility decision. The office that runs the program decides.
 */

const catalog = {
  stateCode: 'NH',
  stateName: 'New Hampshire',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'nh-dhhs',
      name: 'New Hampshire Department of Health and Human Services',
      scope: 'state',
      city: null,
      website: 'https://www.dhhs.nh.gov',
      phone: '1-844-275-3447',
    },
    {
      id: 'nh-department-of-energy',
      name: 'New Hampshire Department of Energy',
      scope: 'state',
      city: null,
      website: 'https://www.energy.nh.gov',
      phone: '603-271-3670',
    },
    {
      id: 'manchester-welfare',
      name: 'City of Manchester Welfare Department',
      scope: 'city',
      city: 'Manchester',
      website: 'https://www.manchesternh.gov/Departments/Welfare',
      phone: '603-624-6484',
    },
    {
      id: 'nashua-welfare',
      name: 'City of Nashua Welfare Department',
      scope: 'city',
      city: 'Nashua',
      website: 'https://www.nashuanh.gov/651/Welfare-Department',
      phone: '603-589-4555',
    },
  ],
  programs: [
    {
      id: 'nh-medicaid',
      name: 'New Hampshire Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'nh-dhhs',
      summary:
        'Screening draft. New Hampshire Medicaid is medical assistance run by the Department of Health and Human Services. Groups include children, pregnant women, parents and caretaker relatives, people who are elderly, blind, or disabled, and the Granite Advantage Health Care Program for adults ages 19 through 64. DHHS tells people to apply at NH EASY. Someone who wants only health coverage can use Form 800MA, Application for Health Coverage & Help Paying Costs. The department decides.',
      whoMayQualify: [
        'Children',
        'Pregnant women',
        'Parents and caretaker relatives',
        'Adults ages 19 through 64 who may fall under Granite Advantage',
        'People who are elderly, blind, or disabled',
      ],
      applyUrl: 'https://nheasy.nh.gov',
      phone: '1-844-275-3447',
    },
    {
      id: 'nh-chip',
      name: 'Children’s Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'nh-dhhs',
      summary:
        'Screening draft. Children’s Medicaid is how New Hampshire runs the Children’s Health Insurance Program. DHHS describes Children’s Medicaid for children under 19 with net income no higher than 196 percent of the federal poverty level, and Expanded Children’s Medicaid when net income is above 196 percent and no higher than 318 percent. Apply at NH EASY. The department decides.',
      whoMayQualify: [
        'Children under 19 who live in New Hampshire',
        'Children within the Children’s Medicaid income level DHHS publishes',
        'Children within the Expanded Children’s Medicaid income level DHHS publishes',
      ],
      applyUrl: 'https://nheasy.nh.gov',
      phone: '1-844-275-3447',
    },
    {
      id: 'nh-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'nh-dhhs',
      summary:
        'Screening draft. SNAP helps eligible households buy food. DHHS says eligibility depends on household size, income, expenses, and resources, and that having a job, owning a home, or having no children does not by itself close the door. Some adults ages 18 through 64 without a child under 14 in the home must meet the work rules DHHS describes. Apply at NH EASY. The department decides.',
      whoMayQualify: [
        'New Hampshire households',
        'Households within the income, expense, and resource rules DHHS applies',
        'Households with or without children, including people who are working or who have no home',
      ],
      applyUrl: 'https://nheasy.nh.gov',
      phone: '1-844-275-3447',
    },
    {
      id: 'nh-fanf',
      name: 'Financial Assistance to Needy Families (FANF)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'nh-dhhs',
      summary:
        'Screening draft. Financial Assistance to Needy Families is New Hampshire’s Temporary Assistance for Needy Families program. It provides cash help to families with a dependent child. DHHS provides it through the New Hampshire Employment Program, the Family Assistance Program, the Interim Disabled Parent program, or Families With Older Children, and says cash assistance is limited to 60 months. Apply at NH EASY. The department decides.',
      whoMayQualify: [
        'Families with a dependent child',
        'Families in which the child lacks parental support or care because of death, continued absence, or a parent’s disability, as DHHS describes',
        'Families that have not reached the 60-month limit DHHS publishes',
      ],
      applyUrl: 'https://nheasy.nh.gov',
      phone: '1-844-275-3447',
    },
    {
      id: 'nh-liheap',
      name: 'Fuel Assistance Program',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'nh-department-of-energy',
      summary:
        'Screening draft. The Fuel Assistance Program is New Hampshire’s Low Income Home Energy Assistance Program. The Department of Energy administers it, and local Community Action Agencies take applications and can help in a heating emergency. Benefits are a grant and do not have to be paid back. The program page says to call 211 if you need help finding the agency for your area. The agency decides.',
      whoMayQualify: [
        'New Hampshire households that need help paying for heat',
        'Households within the income limits the Department of Energy publishes',
        'Households facing a heating emergency who ask their Community Action Agency',
      ],
      applyUrl: 'https://www.energy.nh.gov/consumers/help-energy-and-utility-bills/fuel-assistance-program',
      phone: '603-271-3670',
    },
    {
      id: 'nh-child-care-scholarship',
      name: 'NH Child Care Scholarship Program',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'nh-dhhs',
      summary:
        'Screening draft. The NH Child Care Scholarship Program pays qualified child care providers for eligible families. DHHS describes it for a child under 13, or under 18 if the child has a disability, when the parent is working, looking for work, or in a training or education program, and household income meets the levels DHHS publishes. Apply at NH EASY. The department decides.',
      whoMayQualify: [
        'Families with a child under 13',
        'Families with a child under 18 who has a disability',
        'Parents who are working, looking for work, or in a training or education program',
        'Households whose income meets the Child Care Scholarship levels DHHS publishes',
      ],
      applyUrl: 'https://nheasy.nh.gov',
      phone: '1-844-275-3447',
    },
    {
      id: 'manchester-general-assistance',
      name: 'General Assistance',
      scope: 'city',
      city: 'Manchester',
      category: 'cash',
      agencyId: 'manchester-welfare',
      summary:
        'Screening draft. The City of Manchester Welfare Department provides financial assistance for basic needs such as food, housing, medications, and utilities when a resident cannot pay those expenses. The city calls this general assistance and says eligibility is decided only through an in-person intake. People who do not live in Manchester are told to contact their own city or town. State Medicaid, SNAP, and FANF are still applied for through DHHS. The department decides.',
      whoMayQualify: [
        'People who live in Manchester',
        'Individuals and families who cannot pay a basic need such as food, housing, medication, or utilities',
        'Applicants who can complete the in-person intake the department requires',
      ],
      applyUrl: 'https://www.manchesternh.gov/Departments/Welfare',
      phone: '603-624-6484',
    },
    {
      id: 'nashua-general-assistance',
      name: 'General Assistance',
      scope: 'city',
      city: 'Nashua',
      category: 'cash',
      agencyId: 'nashua-welfare',
      summary:
        'Screening draft. The City of Nashua Welfare Department provides interim general assistance for residents with low income or a financial hardship. The city says help can cover rent, food, utilities, medication, and limited burial or cremation costs. Applications are picked up in person at 18 Mulberry Street. Longer-term programs such as FANF, Medicaid, and SNAP are the state’s, not the city’s. The department decides.',
      whoMayQualify: [
        'People who live in Nashua',
        'Residents who need help with rent, food, utilities, or medication',
        'Applicants who can bring the photo identification, Social Security card, and proof of residency the department asks for',
      ],
      applyUrl: 'https://www.nashuanh.gov/651/Welfare-Department',
      phone: '603-589-4555',
    },
  ],
};

export default catalog;
