/**
 * Vermont benefit catalog.
 * Screening draft dated 2026-12-13. Not an eligibility decision.
 * Phones, income lines, and apply links are taken from Department of Vermont
 * Health Access, Vermont Health Connect, Department for Children and Families,
 * Burlington Electric Department, and Burlington Housing Authority pages.
 * Burlington does not publish a city food or cash benefit. The electric
 * department publishes an energy discount, and the housing authority
 * publishes Section 8 rental assistance.
 */

const catalog = {
  stateCode: 'VT',
  stateName: 'Vermont',
  drafted: '2026-12-13',
  agencies: [
    {
      id: 'vt-dvha',
      name: 'Department of Vermont Health Access',
      scope: 'state',
      city: null,
      website: 'https://dvha.vermont.gov',
      phone: '1-855-899-9600',
    },
    {
      id: 'vt-dcf-esd',
      name: 'Vermont Department for Children and Families, Economic Services Division',
      scope: 'state',
      city: null,
      website: 'https://dcf.vermont.gov/esd',
      phone: '1-800-479-6151',
    },
    {
      id: 'vt-dcf-cdd',
      name: 'Vermont Department for Children and Families, Child Development Division',
      scope: 'state',
      city: null,
      website: 'https://dcf.vermont.gov/cdd',
      phone: '1-800-649-2642',
    },
    {
      id: 'burlington-electric',
      name: 'Burlington Electric Department',
      scope: 'city',
      city: 'Burlington',
      website: 'https://www.burlingtonelectric.com',
      phone: '802-865-7300',
    },
    {
      id: 'burlington-housing-authority',
      name: 'Burlington Housing Authority',
      scope: 'city',
      city: 'Burlington',
      website: 'https://burlingtonhousing.org',
      phone: '802-864-0538',
    },
  ],
  programs: [
    {
      id: 'vt-medicaid',
      name: 'Vermont Medicaid',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'vt-dvha',
      summary:
        'Vermont Medicaid is health coverage run by the Department of Vermont Health Access. Medicaid for Children and Adults, for people under 65, is requested through Vermont Health Connect. Vermont Health Connect says that group is for people who are not enrolled in Medicare and whose household income is at or below 133% of the federal poverty level. People who are 65 or older, blind, or disabled apply for Medicaid for the Aged, Blind and Disabled (Green Mountain Care) at https://my.vermont.gov. That page lists 1-800-250-8427 for help applying. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Vermont residents',
        'People under 65 who are not enrolled in Medicare, with household income at or below 133% of the federal poverty level, as Vermont Health Connect describes Medicaid for Children and Adults',
        'Children under 19 and pregnant people, who are screened for Dr. Dynasaur on the same application',
        'People who are 65 or older, blind, or disabled and who meet the financial rules the department publishes for Medicaid for the Aged, Blind and Disabled',
      ],
      applyUrl: 'https://VermontHealthConnect.gov',
      phone: '1-855-899-9600',
    },
    {
      id: 'vt-dr-dynasaur',
      name: 'Dr. Dynasaur',
      scope: 'state',
      city: null,
      category: 'healthcare',
      agencyId: 'vt-dvha',
      summary:
        'Dr. Dynasaur is low-cost or free health coverage for children and teenagers under 19, and coverage for pregnant people who meet the rules. The Department of Vermont Health Access runs it inside Medicaid for Children and Adults. Vermont does not publish a separately named CHIP. Vermont Health Connect says a child under 19 may qualify with household income below 312% of the federal poverty level, and a pregnant person may qualify with income below 208% of the federal poverty level. The same Vermont Health Connect application is used. Vermont Health Connect says monthly premiums for children on Dr. Dynasaur are suspended indefinitely. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Children under 19 living in Vermont, with household income below 312% of the federal poverty level as published by Vermont Health Connect',
        'Pregnant people living in Vermont, with income below 208% of the federal poverty level as published by Vermont Health Connect',
        'Applicants who use the Vermont Health Connect application, which also screens for other Medicaid coverage',
      ],
      applyUrl: 'https://VermontHealthConnect.gov',
      phone: '1-855-899-9600',
    },
    {
      id: 'vt-3squaresvt',
      name: '3SquaresVT',
      scope: 'state',
      city: null,
      category: 'food',
      agencyId: 'vt-dcf-esd',
      summary:
        '3SquaresVT is the Supplemental Nutrition Assistance Program in Vermont. The Economic Services Division says an approved household gets money each month to buy food. If anyone in the household is under 65, benefits go on a Vermont EBT card. If everyone is 65 or older or receiving Supplemental Security Income, the state says the benefit is deposited as cash. Apply on the MyBenefits application, or with Form 202. People ages 16 to 64 who receive 3SquaresVT may have to meet work rules unless they are exempt. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Vermont households with gross income at or below 185% of the federal poverty level',
        'Households with children that receive the Vermont Earned Income Tax Credit',
        'Households with someone age 60 or older, or with a disability, which may qualify when income is over that line; the state says resources are considered, with exceptions such as the home and certain retirement accounts',
      ],
      applyUrl: 'https://mybenefits.ahs.state.vt.us/Login.aspx?ReturnUrl=/selfservice/Default.aspx',
      phone: '1-800-479-6151',
    },
    {
      id: 'vt-reach-up',
      name: 'Reach Up',
      scope: 'state',
      city: null,
      category: 'cash',
      agencyId: 'vt-dcf-esd',
      summary:
        'Reach Up is the cash assistance program for families in Vermont, the state Temporary Assistance for Needy Families program. The Economic Services Division says an approved household can get monthly cash for basics such as food, clothes, housing, and utilities, plus case management. The program page says eligibility depends on household income, living expenses, the value of things the household owns, and who lives in the home. It does not publish one income percentage. Apply on the MyBenefits application. An interview by phone or in person is required. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Households in Vermont that include a minor dependent child',
        'Households whose income, living expenses, and resources meet Reach Up rules',
        'The Economic Services Division decides after the application and interview; the program page does not publish a single income percentage',
      ],
      applyUrl: 'https://mybenefits.ahs.state.vt.us/Login.aspx?ReturnUrl=/selfservice/Default.aspx',
      phone: '1-800-479-6151',
    },
    {
      id: 'vt-fuel-assistance',
      name: 'Fuel Assistance',
      scope: 'state',
      city: null,
      category: 'utilities',
      agencyId: 'vt-dcf-esd',
      summary:
        'Fuel Assistance is the home heating benefit in Vermont, the state Low Income Home Energy Assistance Program, run by the Economic Services Division. It can pay part of a heating bill whether the household owns or rents, and whether heat is paid to a fuel dealer or as part of the rent. An active Seasonal Fuel Assistance household is also eligible for free weatherization. New applicants use the MyBenefits application. The Fuel Assistance page also links a fuel-only paper form. Households that got Fuel Assistance last season complete an annual review instead of a new application. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Vermont households with gross monthly income at or below 185% of the federal poverty level for the household size',
        'Homeowners and renters, including households that pay for heat as part of rent',
        'Some people who live in the home, such as a caretaker or roomer, may be left out of the fuel household; their income is not counted, but the state says they must still be listed',
      ],
      applyUrl: 'https://mybenefits.ahs.state.vt.us/Login.aspx?ReturnUrl=/selfservice/Default.aspx',
      phone: '1-800-479-6151',
    },
    {
      id: 'vt-ccfap',
      name: 'Child Care Financial Assistance Program',
      scope: 'state',
      city: null,
      category: 'childcare',
      agencyId: 'vt-dcf-cdd',
      summary:
        'The Child Care Financial Assistance Program, also called the child care subsidy, helps a family pay for child care. The Child Development Division pays the provider, and the family pays any family share. The income guidelines effective March 22, 2026 chart gross monthly income from 150% through 575% of the federal poverty level, with a weekly family share of $0 at 150% and 175% and a higher share as income rises. Apply in the CDDIS Parent Portal at the link below, or send the paper application to the local community child care support agency. The division lists this program at 1-800-649-2642, option 5. A household already on Reach Up should ask the case manager whether child care can be authorized without a separate application. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Families living in Vermont',
        'Families with an accepted service need for child care who use regulated child care',
        'Households within the income guidelines effective March 22, 2026, which chart income from 150% through 575% of the federal poverty level',
        'Households with less than $1 million in assets',
        'Children with an Adoption Assistance Agreement through the Department for Children and Families, and legal guardians who receive a Reach Up child-only grant, for whom the income guidelines are waived',
      ],
      applyUrl: 'https://cddfamily.my.vermont.gov/',
      phone: '1-800-649-2642',
    },
    {
      id: 'burlington-bed-eap',
      name: 'Burlington Electric Department Energy Assistance Program',
      scope: 'city',
      city: 'Burlington',
      category: 'utilities',
      agencyId: 'burlington-electric',
      summary:
        'The Burlington Electric Department Energy Assistance Program is a city utility discount. BED says a qualifying residential customer, including an eligible net-metering customer, receives a 12.5% discount on energy and customer charges. BED sets the income line at or below 185% of the federal poverty level. A customer can ask BED to check eligibility with Vermont Seasonal Fuel Assistance, 3SquaresVT, Vermont Gas Systems Energy Assistance, or Vermont Section 8, or BED will look for another way to verify income. Enroll with the form on the Help Paying Your Bill page. This discount is only for Burlington Electric customers. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Burlington Electric Department residential customers with household income at or below 185% of the federal poverty level',
        'Customers who can document Vermont Seasonal Fuel Assistance, 3SquaresVT, Vermont Gas Systems Energy Assistance, or Vermont Section 8 assistance',
        'Customers who meet the income line another way; BED says it will work with them on verification',
      ],
      applyUrl: 'https://www.burlingtonelectric.com/help/',
      phone: '802-865-7300',
    },
    {
      id: 'burlington-hcv',
      name: 'Section 8 Housing Choice Voucher Program',
      scope: 'city',
      city: 'Burlington',
      category: 'housing',
      agencyId: 'burlington-housing-authority',
      summary:
        'The Section 8 Housing Choice Voucher program is rental assistance published by the Burlington Housing Authority, which the City of Burlington identifies as its public housing agency. The authority says voucher holders pay 30 to 40 percent of household income toward rent and utilities, and the authority pays the balance when a unit is assisted. Help may be tenant-based, so the household looks for a qualifying apartment, or project-based, tied to a specific apartment. BHA says to start by filling out the preliminary application linked from its rental assistance page. Some project-based homes give preference to people age 62 or older or people with a disability, and some require a referral. Screening draft, not an eligibility decision.',
      whoMayQualify: [
        'Households seeking tenant-based or project-based rental assistance from the Burlington Housing Authority, including households in Burlington',
        'Applicants who start with the preliminary application the authority publishes',
        'For some project-based homes, people age 62 or older, people with a disability, or people with a referral the property requires',
      ],
      applyUrl: 'https://burlingtonhousing.org/rental-assistance',
      phone: '802-864-0538',
    },
  ],
};

export default catalog;
