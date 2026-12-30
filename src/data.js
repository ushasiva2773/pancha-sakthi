// All copy is taken from the Foundation's Detailed Project Report (ref/).

export const objectives = [
  'Improve the quality of life of senior citizens through accessible everyday assistance.',
  'Develop a digital platform connecting beneficiaries with reliable human support.',
  'Strengthen healthcare accessibility and preventive health awareness.',
  'Support disadvantaged individuals through education and humanitarian initiatives.',
  "Promote women's empowerment, youth development and practical skills.",
  'Encourage volunteering, cultural preservation and environmental sustainability.',
  'Establish sustainable and responsible community welfare programmes.',
]

// The five powers follow the five petals of the logo.
export const powers = [
  {
    key: 'health', name: 'Healthcare', icon: 'heart',
    title: 'Healthcare & independent living',
    text: 'Practical, non-clinical help that keeps people confident and independent, with access to qualified professionals whenever specialised care is needed.',
    items: [
      ['Elderly assistance', 'Daily activities, essential purchases, medical appointments, outdoor mobility and companionship.'],
      ['Healthcare assistance', 'Preventive health education, appointment coordination and medicine procurement.'],
      ['Disability & recovery support', 'Everyday help for persons with disabilities and those recovering from illness or injury.'],
    ],
  },
  {
    key: 'community', name: 'Community', icon: 'people',
    title: 'Culture, environment & community',
    text: 'Bringing people together around Indian traditions, social harmony and responsible living.',
    items: [
      ['Cultural preservation', 'Cultural programmes, heritage awareness and seminars.'],
      ['Environment', 'Environmental campaigns and community activities for responsible living.'],
      ['Participation', 'Help with attending cultural programmes, religious places and community gatherings.'],
    ],
  },
  {
    key: 'seva', name: 'Seva', icon: 'hand',
    title: 'Seva & humanitarian assistance',
    text: 'Volunteer-led support for vulnerable individuals and families facing difficult circumstances.',
    items: [
      ['Volunteer initiatives', 'Give your time, knowledge and abilities to organised seva.'],
      ['Essential resources', 'Assistance with essential needs for families who are struggling.'],
      ['Scheme guidance', 'Information about relevant government welfare schemes and assistance.'],
    ],
  },
  {
    key: 'women', name: 'Women & Youth', icon: 'spark',
    title: 'Women & youth empowerment',
    text: 'Learning opportunities that encourage greater independence, confidence and social participation.',
    items: [
      ['Workshops', 'Practical learning and awareness programmes.'],
      ['Leadership', 'Leadership development for women and young people.'],
      ['Opportunities', 'Information about training and development opportunities.'],
    ],
  },
  {
    key: 'education', name: 'Education', icon: 'book',
    title: 'Education & skill development',
    text: 'Support for disadvantaged students, women and young people through programmes and institutional collaborations.',
    items: [
      ['Learning support', 'Educational guidance and learning resources.'],
      ['Volunteer tutoring', 'Tutoring by screened volunteers.'],
      ['Practical skills', 'Skill development through suitable programmes and partners.'],
    ],
  },
]

export const solutions = [
  ['Difficulty remembering medicines', 'Scheduled medication and refill reminders.'],
  ['Trouble managing everyday errands', 'Help with medicines, groceries and essential purchases.'],
  ['Fear of travelling alone', 'A person to accompany you to appointments and outings.'],
  ['Repeated unanswered calls', 'Proactive welfare verification and follow-up.'],
  ['Loneliness and isolation', 'Companionship and community engagement.'],
  ['Family members living away', 'Consent-based family communication and coordination.'],
  ['Mobility limitations', 'Personal assistance and suitable institutional referrals.'],
  ['Limited access to welfare services', 'Digital requests and community support coordination.'],
]

export const features = {
  'Health': [
    ['pill', 'Medication reminders', 'Timely notifications based on prescribed schedules.'],
    ['bag', 'Medicine refills', 'Help purchasing prescribed medicines and arranging refills.'],
    ['hospital', 'Hospital visits', 'Support with appointments and routine check-ups.'],
    ['file', 'Health records', 'Secure organisation of authorised prescriptions.'],
  ],
  'Daily living': [
    ['bag', 'Daily essentials', 'Groceries, household supplies and routine errands.'],
    ['walk', 'Outdoor accompaniment', 'Company for those unsafe or uneasy travelling alone.'],
    ['car', 'Transport', 'Arranging suitable transport for appointments and outings.'],
    ['home', 'Household help', 'Support for manageable everyday household tasks.'],
  ],
  'Care & safety': [
    ['phone', 'Welfare calls', 'Scheduled check-ins on your general well-being.'],
    ['people', 'Family connectivity', 'Consent-based updates for authorised family members.'],
    ['alert', 'Emergency contacts', 'Quick access to family and professional emergency services.'],
    ['heart', 'Companionship', 'Conversation, companionship visits and social interaction.'],
  ],
  'Community': [
    ['book', 'Learning support', 'Resources, guidance and volunteer tutoring.'],
    ['phone', 'Digital help', 'Smartphone use, online forms and video calls.'],
    ['hand', 'Volunteer registration', 'Register and take part in organised seva.'],
    ['spark', 'Events & feedback', 'Community events, service feedback and concerns.'],
  ],
}

export const welfareSteps = [
  ['Scheduled call', 'The Foundation calls to check on your well-being.'],
  ['Further attempts', 'If there is no answer, we try again on the agreed schedule.'],
  ['Concern alert', 'After three unanswered calls, a welfare concern alert is raised.'],
  ['Reach family', 'We try other channels and contact authorised family or caregivers.'],
  ['Local visit', 'Where necessary, an authorised local person visits to check on you.'],
  ['Follow-up', 'The outcome is recorded and further help or escalation arranged.'],
]

export const process = [
  ['Register', 'Share your needs and authorised contacts.'],
  ['Request', 'Ask through the app or by telephone.'],
  ['Assess', 'We review the nature, urgency and suitability.'],
  ['Assign', 'A screened volunteer, staff member or partner is matched.'],
  ['Assist', 'The agreed physical or digital help is provided.'],
  ['Follow up', 'We record completion and collect your feedback.'],
]

export const beneficiaries = [
  'Senior citizens', 'Elderly people living alone', 'Elderly couples', 'Families living away from parents',
  'Persons with disabilities', 'People recovering from illness', 'Disadvantaged families',
  'Children and students', 'Women and youth',
]

export const phases = [
  ['Phase I', 'Project & technology', 'Define services, develop the app and set up welfare-check procedures.'],
  ['Phase II', 'Chennai pilot', 'Elderly assistance in selected communities, with beneficiary feedback.'],
  ['Phase III', 'Network', 'Expand screened personnel, volunteers and institutional relationships.'],
  ['Phase IV', 'More services', 'Disability, recovery and community welfare features.'],
  ['Phase V', 'Tamil Nadu', 'Extend the validated framework to more locations.'],
]

export const safety = [
  ['shield', 'Screened personnel', 'Verification, service protocols and incident reporting.'],
  ['people', 'Consent first', 'Family communication only with your permission.'],
  ['file', 'Transparent records', 'Authorised purchases with clear records and receipts.'],
  ['lock', 'Privacy', 'Secure information handling with restricted access.'],
]

export const sdgs = [
  [3, 'Good Health'], [4, 'Quality Education'], [5, 'Gender Equality'], [8, 'Decent Work'],
  [10, 'Reduced Inequalities'], [11, 'Sustainable Communities'], [13, 'Climate Action'], [17, 'Partnerships'],
]
