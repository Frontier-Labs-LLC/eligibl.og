/**
 * Virginia benefit catalog.
 * Screening draft dated 2026-12-13. Not an eligibility decision.
 * Names, phones, and URLs come from the publishing agency. A city or
 * county is listed as an agency when it does not publish its own benefit.
 */

const catalog = {
  stateCode: 'VA',
  stateName: 'Virginia',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'va-dmas',
      name: 'Virginia Department of Medical Assistance Services',
      scope: 'state',
      city: null,
      website: 'https://coverva.dmas.virginia.gov',
      phone: '1-855-242-8282',
    },
    {
      id: 'va-vdss',
      name: 'Virginia Department of Social Services',
      scope: 'state',
      city: null,
      website: 'https://www.dss.virginia.gov',
      phone: '855-635-4370',
    },
    {
      id: 'va-virginia-beach-dhs',
      name: 'Virginia Beach Department of Human Services',
      scope: 'city',
      city: 'Virginia Beach',
      website: 'https://hs.virginiabeach.gov/',
      phone: '757-385-3200',
    },
    {
      id: 'va-norfolk-dhs',
      name: 'Norfolk Department of Human Services',
      scope: 'city',
      city: 'Norfolk',
      website: 'https://www.norfolk.gov/295/Human-Services',
      phone: '757-664-6000',
    },
    {
      id: 'va-chesapeake-dhs',
      name: 'Chesapeake Department of Human Services',
      scope: 'city',
      city: 'Chesapeake',
      website: 'https://www.cityofchesapeake.net/306/Human-Services-Department',
      phone: '757-382-2000',
    },
    {
      id: 'va-richmond-dss',
      name: 'Richmond Department of Social Services',
      scope: 'city',
      city: 'Richmond',
      website: 'https://www.rva.gov/social-services',
      phone: '804-646-7212',
    },
    {
      id: 'va-arlington-dhs',
      name: 'Arlington County Department of Human Services',
      scope: 'city',
      city: 'Arlington',
      website: 'https://www.arlingtonva.us/Government/Departments/DHS',
      phone: '703-228-1350',
    },
  ],
  programs: [
    {
      id: 'va-medicaid',
      name: 'Virginia Medicaid (Cardinal Care)',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'va-dmas',
      summary:
        'Cardinal Care is the name Virginia uses for Medicaid and FAMIS together. This record is the Medicaid side: full or limited medical coverage for people in a covered group. CoverVA says many adults ages 19 to 64 who are not eligible for Medicare are screened under Medicaid expansion when income is below 138% of the federal poverty level. Its 2026 guidelines, including a 5% disregard, list about $22,025 a year for one person and $45,540 for a household of four. CoverVA also says work and community-engagement rules for expansion adults are scheduled to begin in January 2027. Other groups, including children, pregnant people, and adults who are 65 or older, blind, or disabled, use different rules. Applying is the only way to get a decision.',
      whoMayQualify: [
        'Virginia residents in a covered group, such as children, pregnant people, adults ages 19 to 64, or adults who are 65 or older, blind, or disabled',
        'Many adults ages 19 to 64 who are not eligible for Medicare and whose household income is under the expansion guidelines CoverVA publishes',
        'People who meet the citizenship, immigration, and Social Security number rules for the group, or an exception CoverVA lists',
        'Former foster care youth ages 18 to 26 who had Medicaid on their 18th birthday, a group CoverVA lists with no income limit',
      ],
      applyUrl: 'https://www.commonhelp.virginia.gov/',
      phone: '1-855-242-8282',
    },
    {
      id: 'va-famis',
      name: 'Family Access to Medical Insurance Security (FAMIS)',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'va-dmas',
      summary:
        'FAMIS is Virginia\'s Children\'s Health Insurance Program for uninsured children whose household income is too high for children\'s Medicaid and still within the FAMIS guidelines. CoverVA says Medicaid and FAMIS cover medical, dental, and behavioral health care for children with no monthly premium, copayment, or deductible. Its 2026 guidelines, including a 5% disregard, put the FAMIS screen below 205% of the federal poverty level, about $67,650 a year for a family of four. Children under the lower Medicaid guideline are screened for Medicaid instead. A full review happens only after an application.',
      whoMayQualify: [
        'Children under 19 who live in Virginia',
        'U.S. citizens or lawfully residing immigrants',
        'Children who are not enrolled in other health insurance, such as an employer plan',
        'Households within the FAMIS income guidelines CoverVA publishes, below 205% of the federal poverty level including the 5% disregard',
      ],
      applyUrl: 'https://www.commonhelp.virginia.gov/',
      phone: '1-855-242-8282',
    },
    {
      id: 'va-snap',
      name: 'Supplemental Nutrition Assistance Program (SNAP)',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'va-vdss',
      summary:
        'SNAP provides a monthly food benefit on an EBT card for households that meet Virginia\'s income rules. The Department of Social Services says most households must meet both a gross-income test and a net-income test, and that some households already receiving TANF or SSI are categorically eligible. For October 1, 2026 through September 30, 2027, VDSS publishes a 130% federal-poverty gross screen for households that are not broadly categorically eligible and a 200% screen for many broad-based categorically eligible households. Adults who can work may have to meet a work rule. The local department decides the case after an application and, usually, an interview.',
      whoMayQualify: [
        'People living in Virginia',
        'Households within the gross and net income limits VDSS publishes for the household size',
        'Households with a member who is 60 or older or disabled, which VDSS says are screened on the net-income limit',
        'Some households already receiving TANF or SSI',
      ],
      applyUrl: 'https://www.commonhelp.virginia.gov/',
      phone: '833-522-5582',
    },
    {
      id: 'va-tanf',
      name: 'Temporary Assistance for Needy Families (TANF)',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'va-vdss',
      summary:
        'TANF provides a monthly cash payment to eligible families with a child, and it can connect the family to education, training, and employment services. The Department of Social Services says the child must live with a parent or relative caregiver and the family must be in financial need. Virginia limits how long a family can receive TANF. The local department of social services makes the decision after an application.',
      whoMayQualify: [
        'Families with a child under 18, or age 18 and enrolled in high school, secondary school, or vocational school',
        'The child lives with a parent or a relative caregiver',
        'Virginia residents',
        'U.S. citizens or eligible immigrants',
        'Families the agency finds to be in financial need',
      ],
      applyUrl: 'https://www.commonhelp.virginia.gov/',
      phone: '855-635-4370',
    },
    {
      id: 'va-energy-assistance',
      name: 'Energy Assistance Program',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'va-vdss',
      summary:
        'Virginia\'s Energy Assistance Program is the state program authorized under the Low-Income Home Energy Assistance Act. The Department of Social Services runs fuel assistance for heating bills, crisis assistance for heating emergencies, and cooling assistance. Fuel, crisis, and cooling each require a heating or cooling expense and gross monthly income at or below 150% of the federal poverty level. Fuel applications are taken from the second Tuesday in October through the second Friday in November. Crisis dates differ for equipment and for fuel or utility bills. Cooling applications run from June 15 through August 17 on the program page, and the household must include someone age 60 or older, living with a disability, or under age 6. Benefits depend on the open component and on funding. This screen is not an approval.',
      whoMayQualify: [
        'Residents of the Virginia locality where they apply',
        'Households responsible for a heating or cooling expense',
        'Households with gross monthly income at or below 150% of the federal poverty level',
        'For cooling assistance, a household that includes a person age 60 or older, a person living with a disability, or a child under 6',
      ],
      applyUrl: 'https://www.commonhelp.virginia.gov/',
      phone: '855-635-4370',
    },
    {
      id: 'va-child-care-subsidy',
      name: 'Child Care Subsidy Program',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'va-vdss',
      summary:
        'The Child Care Subsidy Program pays a portion of child care costs to a participating provider for eligible families. The Virginia Department of Education oversees the program, and the Department of Social Services and local departments take applications. Families apply on CommonHelp or with a Child Care Service Application at the local department. The family page says income must be within the limit for the locality, and that many localities use a waitlist when slots are full. The local department decides approval, and whether a waitlist applies, after the application.',
      whoMayQualify: [
        'Virginia residents with a child under 13, or under 18 if the child has special needs, living with the applicant',
        'A parent or caretaker who is working, searching for a job, in education or training, receiving child protective services, in VIEW, or in a SNAP Employment and Training plan',
        'Household income that does not exceed the limit for the locality',
        'Families who can document the child\'s citizenship or immigration status and the immunization rules, with a short conditional period for some families experiencing homelessness',
      ],
      applyUrl: 'https://www.commonhelp.virginia.gov/',
      phone: '855-635-4370',
    },
    {
      id: 'va-norfolk-general-relief',
      name: 'General Relief',
      scope: 'city',
      city: 'Norfolk',
      category: 'cash',
      agencyId: 'va-norfolk-dhs',
      summary:
        'Norfolk describes General Relief as an optional local program for children living with unrelated adults. Applications are picked up and returned at Norfolk Human Services, 741 Monticello Ave. The city does not publish an income table on that page. Call the number Norfolk lists for this program before treating a household as eligible.',
      whoMayQualify: [
        'Children in Norfolk who are living with unrelated adults',
      ],
      applyUrl: 'https://www.norfolk.gov/295/Human-Services',
      phone: '757-664-6035',
    },
    {
      id: 'va-norfolk-burial',
      name: 'Burial Expenses Program',
      scope: 'city',
      city: 'Norfolk',
      category: 'cash',
      agencyId: 'va-norfolk-dhs',
      summary:
        'Norfolk\'s Burial Expenses Program is a cash assistance program for burial or cremation costs of indigent residents. The city says payment goes to a participating funeral home, and that the amount depends on the qualifications of the relative or other person who claims the resident. The department page does not publish a separate application link or income table.',
      whoMayQualify: [
        'Claimants arranging burial or cremation for an indigent Norfolk resident',
      ],
      applyUrl: 'https://www.norfolk.gov/295/Human-Services',
      phone: '757-664-6000',
    },
    {
      id: 'va-richmond-stay-gap',
      name: 'RVA Stay Gap Grant Program',
      scope: 'city',
      city: 'Richmond',
      category: 'housing',
      agencyId: 'va-richmond-dss',
      summary:
        'Richmond\'s Stay Gap Grant is a one-time payment of $1,200 toward rent or a mortgage for qualifying city households. The Department of Finance and the Department of Social Services operate it together. The city page says the program has been paused since January 1, 2026, and that new applications are not being taken while the city changes how it is run. The page is the status notice, not an open application.',
      whoMayQualify: [
        'City of Richmond residents',
        'Low-income homeowners or renters the city describes as facing a significant rent or mortgage burden',
      ],
      applyUrl: 'https://rva.gov/finance/gap-grants',
      phone: '804-646-7000',
    },
    {
      id: 'va-arlington-housing-grant',
      name: 'Housing Grant Program',
      scope: 'city',
      city: 'Arlington',
      category: 'housing',
      agencyId: 'va-arlington-dhs',
      summary:
        'Arlington County\'s Housing Grant Program pays part of the monthly rent for eligible Arlington renters. The grant amount depends on income, household size, and rent, and personal assets may not exceed $35,000. The county page says the waitlist is closed and that new applications are not being accepted. Beginning in October 2026, the county says new admissions will go through a waitlist. Check that page before screening someone as able to apply.',
      whoMayQualify: [
        'Renters with a lease in their name for a separate housing unit in Arlington County',
        'A household member who is 65 or older, totally and permanently disabled, or a working family with at least one child under 18',
        'Personal assets of $35,000 or less',
        'Gross income within the household-size limits the county publishes',
      ],
      applyUrl: 'https://www.arlingtonva.us/Government/Programs/Housing/Get-Help/Rental-Services/Local-Housing-Grants',
      phone: '703-228-1350',
    },
  ],
};

export default catalog;
