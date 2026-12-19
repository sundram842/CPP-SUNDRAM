/**
 * Builds the initial contents of db.json.
 * Every date is relative to the day the seed runs, so there are always upcoming
 * classes. Run `npm run mock:reset` to rebuild the data from scratch.
 */
const fs = require('fs');
const path = require('path');

const DB_FILE = process.env.MOCK_DB || path.join(__dirname, 'db.json');

const USERS = {
  alex: '11111111-1111-4111-8111-111111111111',
  priya: '22222222-2222-4222-8222-222222222222',
  maya: '33333333-3333-4333-8333-333333333333',
  leo: '44444444-4444-4444-8444-444444444444',
  ravi: '55555555-5555-4555-8555-555555555555',
};

const REGISTRATION_FEE = 25;
const TAX = { title: 'NJ Tax', rateType: 'percentage', rate: 6.625 };

/** Local date `days` from today at the given time. */
function at(days, hours = 0, minutes = 0) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hours, minutes, 0, 0);
  return date;
}

/** Days from today to the first `weekday` (0 = Sunday) on or after `from`. */
function nextWeekday(weekday, from) {
  return from + ((weekday - at(from).getDay() + 7) % 7);
}

function birthday(age) {
  return `${new Date().getFullYear() - age}-03-14`;
}

function buildUser(overrides) {
  return {
    displayName: null,
    email: null,
    password: null,
    isPrimary: false,
    isStudent: true,
    isEmailVerified: false,
    onboardingPending: false,
    onboardingAnswers: { addressId: 1, howDidYouHear: 'Friends & Family' },
    referralLimitReached: false,
    referralLimit: 10,
    creditPoints: 0,
    enrollmentAnswers: null,
    created_at: at(-120).toISOString(),
    created_by: USERS.alex,
    lastModifiedAt: at(-10).toISOString(),
    familyId: USERS.alex,
    ...overrides,
  };
}

function buildLocations() {
  const country = { countryCode: 'US', country: 'United States of America' };
  return [
    {
      id: 1,
      slug: 'edison-nj',
      displayName: 'Edison',
      streetNumber: 1655,
      streetName: 'Oak Tree Road',
      city: 'Edison',
      stateCode: 'NJ',
      state: 'New Jersey',
      postalCode: '08820',
      ...country,
      latitude: '40.5754',
      longitude: '-74.3618',
    },
    {
      id: 2,
      slug: 'jersey-city-nj',
      displayName: 'Jersey City',
      streetNumber: 30,
      streetName: 'Montgomery Street',
      city: 'Jersey City',
      stateCode: 'NJ',
      state: 'New Jersey',
      postalCode: '07302',
      ...country,
      latitude: '40.7163',
      longitude: '-74.0339',
    },
  ];
}

/** `weekday`: 0 = Sunday. `start`: days from today. `price`: whole term. */
function batchTemplates() {
  const [sandesh, anita, marcus] = [
    { id: 'i-1', firstName: 'Sandesh', lastName: 'Shetty' },
    { id: 'i-2', firstName: 'Anita', lastName: 'Rao' },
    { id: 'i-3', firstName: 'Marcus', lastName: 'Bell' },
  ].map((i) => ({ ...i, displayName: `${i.firstName} ${i.lastName}` }));

  const age = (compareOperator, value) => ({
    key: 'age',
    compareOperator,
    value: String(value),
  });

  return [
    {
      id: 1,
      batchCode: 'HH001',
      title: 'Urban Hip Hop - Edison - Every Sunday',
      description: 'High energy urban hip hop for children and teens.',
      locationId: 1,
      instructor: sandesh,
      weekday: 0,
      start: -14,
      hour: 10,
      weeks: 12,
      price: 300,
      maxCapacity: 16,
      studentsCount: 10,
      trialAllowedClassesCount: 2,
      eligibilityCriteria: [age('greater_than', 5), age('less_than', 20)],
    },
    {
      id: 2,
      batchCode: 'BW001',
      title: 'Bollywood Basics - Edison - Every Saturday',
      description: 'Learn the fundamentals of Bollywood dance. Open to all.',
      locationId: 1,
      instructor: anita,
      weekday: 6,
      start: 7,
      hour: 11,
      weeks: 10,
      price: 250,
      maxCapacity: 20,
      studentsCount: 6,
      trialAllowedClassesCount: 1,
      eligibilityCriteria: [],
    },
    {
      id: 3,
      batchCode: 'CL001',
      title: 'Classical Kathak - Edison - Every Wednesday',
      description: 'Traditional Kathak training for adults.',
      locationId: 1,
      instructor: anita,
      weekday: 3,
      start: 10,
      hour: 18,
      weeks: 12,
      price: 360,
      maxCapacity: 12,
      studentsCount: 4,
      trialAllowedClassesCount: 0,
      eligibilityCriteria: [age('greater_than', 17)],
    },
    {
      id: 4,
      batchCode: 'CT001',
      title: 'Contemporary (Full) - Edison - Every Friday',
      description: 'This batch is full, use it to test the waitlist.',
      locationId: 1,
      instructor: marcus,
      weekday: 5,
      start: 3,
      hour: 17,
      weeks: 8,
      price: 280,
      maxCapacity: 10,
      studentsCount: 10,
      trialAllowedClassesCount: 0,
      eligibilityCriteria: [],
    },
    {
      id: 5,
      batchCode: 'FS001',
      title: 'Freestyle Girls - Jersey City - Every Tuesday',
      description: 'Freestyle choreography for girls.',
      locationId: 2,
      instructor: sandesh,
      weekday: 2,
      start: 5,
      hour: 17,
      weeks: 10,
      price: 270,
      maxCapacity: 15,
      studentsCount: 7,
      trialAllowedClassesCount: 1,
      eligibilityCriteria: [
        { key: 'gender', compareOperator: 'equals', value: 'female' },
      ],
    },
    {
      id: 6,
      batchCode: 'SL001',
      title: 'Salsa Nights - Jersey City - Every Thursday',
      description: 'Partner work and salsa footwork for beginners.',
      locationId: 2,
      instructor: marcus,
      weekday: 4,
      start: 6,
      hour: 19,
      weeks: 8,
      price: 240,
      maxCapacity: 24,
      studentsCount: 12,
      trialAllowedClassesCount: 1,
      eligibilityCriteria: [age('greater_than', 12)],
    },
  ];
}

/** Expands the templates into batches and one class per week. */
function buildSchedule() {
  const admin = { id: 'admin', firstName: 'Academy', lastName: 'Admin' };
  const classes = [];
  const batches = batchTemplates().map((template) => {
    const { weekday, start, hour, weeks, price, ...batch } = template;
    const first = nextWeekday(weekday, start);
    for (let week = 0; week < weeks; week += 1) {
      classes.push({
        id: batch.id * 100 + week + 1,
        batchId: batch.id,
        from: at(first + week * 7, hour).toISOString(),
        to: at(first + week * 7, hour + 1).toISOString(),
        status: 'scheduled',
        reason: null,
        instructor: batch.instructor,
      });
    }
    const from = at(first, hour).toISOString();
    const to = at(first + (weeks - 1) * 7, hour + 1).toISOString();
    return {
      ...batch,
      batchFees: price,
      feePerClass: Math.round((price / weeks) * 100) / 100,
      recurring: true,
      from,
      to,
      recurringPattern: {
        from,
        to,
        interval: 1,
        neverEnd: false,
        endDate: to,
        frequency: 2, // weekly
        repeatEvery: 1,
        repeatOn: [weekday + 1], // the app uses Sunday = 1
      },
      classesCount: weeks,
      status: 'published',
      visibility: true,
      createdAt: at(-60).toISOString(),
      lastModifiedAt: at(-10).toISOString(),
      createdBy: admin,
      lastModifiedBy: admin,
    };
  });

  // Cancel one upcoming class so the "cancelled" state can be seen.
  const cancelled = classes.filter(
    (c) => c.batchId === 1 && new Date(c.from) > new Date(),
  )[1];
  cancelled.status = 'cancelled';
  cancelled.reason = 'Cancelled by the instructor because of the weather';

  return { batches, classes };
}

function buildPlans(batches) {
  return [
    ...batches.map((batch) => ({
      planId: `plan-${batch.id}-current`,
      batchId: batch.id,
      title: 'CurrentTerm',
      default: true,
      applicableBatchIds: [],
      discountType: null,
      discountValue: 0,
    })),
    {
      planId: 'plan-1-combo',
      batchId: 1,
      title: 'Hip Hop + Bollywood',
      default: false,
      applicableBatchIds: [2],
      discountType: 'flat',
      discountValue: 50,
    },
    {
      planId: 'plan-5-combo',
      batchId: 5,
      title: 'Freestyle + Salsa',
      default: false,
      applicableBatchIds: [6],
      discountType: 'percentage',
      discountValue: 10,
    },
  ];
}

function buildUsers(mayaAnswers) {
  return [
    buildUser({
      id: USERS.alex,
      email: 'student@test.com',
      password: 'Test@1234',
      firstName: 'Alex',
      lastName: 'Morgan',
      mobile: '(212)-456-7890',
      dob: birthday(38),
      gender: 'male',
      relation: 'self',
      isPrimary: true,
      isEmailVerified: true,
      referralCode: 'ALEX25',
      creditPoints: 40,
    }),
    buildUser({
      id: USERS.priya,
      email: 'member@test.com', // a member without a login
      firstName: 'Priya',
      lastName: 'Morgan',
      mobile: '(212)-456-7891',
      dob: birthday(36),
      gender: 'female',
      relation: 'spouse',
      isStudent: false,
      referralCode: 'PRIYA25',
    }),
    buildUser({
      id: USERS.maya,
      firstName: 'Maya',
      lastName: 'Morgan',
      mobile: '(212)-456-7892',
      dob: birthday(12),
      gender: 'female',
      relation: 'daughter',
      referralCode: 'MAYA25',
      creditPoints: 60,
      enrollmentAnswers: mayaAnswers,
    }),
    buildUser({
      id: USERS.leo,
      firstName: 'Leo',
      lastName: 'Morgan',
      mobile: '(212)-456-7893',
      dob: birthday(9),
      gender: 'male',
      relation: 'son',
      referralCode: 'LEO25',
      // Shows the "missing onboarding information" state.
      onboardingPending: true,
      onboardingAnswers: {},
    }),
    buildUser({
      id: USERS.ravi,
      firstName: 'Ravi',
      lastName: 'Kumar',
      mobile: '(212)-456-7894',
      dob: birthday(66),
      gender: 'male',
      relation: 'grandfather',
      isStudent: false,
      referralCode: 'RAVI25',
    }),
  ];
}

function buildOrder(batch, plan, enrollmentAnswers) {
  const subTotal = batch.batchFees + REGISTRATION_FEE;
  const taxAmount = Math.round(subTotal * TAX.rate) / 100;
  return {
    id: 'aaaaaaaa-0000-4000-8000-000000000001',
    orderReference: 'ORD-1001',
    familyId: USERS.alex,
    customerId: USERS.maya,
    ownerId: USERS.alex,
    status: 'placed',
    paidOn: at(-20, 9, 30).toISOString(),
    paymentTrackId: 'seed',
    items: [
      {
        id: 1,
        batchId: batch.id,
        title: batch.title,
        code: batch.batchCode,
        basePrice: batch.batchFees,
        finalPrice: batch.batchFees,
        from: batch.from,
        to: batch.to,
        itemType: 'batch',
        default: true,
        plan,
        instructor: batch.instructor,
      },
      {
        id: 2,
        title: 'Registration Fee',
        basePrice: REGISTRATION_FEE,
        finalPrice: REGISTRATION_FEE,
        from: at(-20).toISOString(),
        to: at(345).toISOString(),
        itemType: 'registration',
        default: false,
      },
    ],
    priceBreakUp: {
      subTotal,
      discountAmount: 0,
      taxAmount,
      discounts: [],
      tax: TAX,
      rewardCredits: 0,
      usedRewardPoints: 0,
      totalPrice: subTotal + taxAmount,
    },
    paymentDetails: { status: 'succeeded' },
    enrollmentAnswers,
  };
}

const STATES = [
  ['AZ', 'Arizona'],
  ['CA', 'California'],
  ['CT', 'Connecticut'],
  ['DE', 'Delaware'],
  ['FL', 'Florida'],
  ['GA', 'Georgia'],
  ['IL', 'Illinois'],
  ['MA', 'Massachusetts'],
  ['MD', 'Maryland'],
  ['NC', 'North Carolina'],
  ['NJ', 'New Jersey'],
  ['NY', 'New York'],
  ['OH', 'Ohio'],
  ['PA', 'Pennsylvania'],
  ['TX', 'Texas'],
  ['VA', 'Virginia'],
  ['WA', 'Washington'],
];

function buildPolicies() {
  return [
    ['privacy', 'Privacy Policy'],
    ['payment', 'Payment Policy'],
    ['termsAndConditions', 'Terms and Conditions'],
    ['accountRegistration', 'Account Registration Policy'],
  ].map(([id, policyName]) => ({
    id,
    tenantId: 1,
    tenantStatus: 'active',
    policyName,
    policyStatus: 'active',
    policyContent: `<h2>${policyName}</h2><p>Sample text for local use.</p>`,
  }));
}

function buildSeed() {
  const { batches, classes } = buildSchedule();
  const plans = buildPlans(batches);
  const mayaAnswers = {
    medicalAllergies: 'Peanuts',
    medicalHistory: 'None',
    guardian1: USERS.alex,
    relation1: 'Father',
    guardian2: USERS.priya,
    relation2: 'Mother',
    emergencyContact: USERS.ravi,
  };

  return {
    users: buildUsers(mayaAnswers),
    locations: buildLocations(),
    batches,
    classes,
    plans,
    orders: [buildOrder(batches[0], plans[0], mayaAnswers)],
    enrollments: [
      {
        id: 1,
        batchId: 1,
        userId: USERS.maya,
        type: 'paid', // paid | trial | waitlist
        classId: null,
        enrollmentAnswers: mayaAnswers,
      },
    ],
    payments: [],
    passwordResets: [],
    addresses: [
      {
        id: 1,
        streetNumber: null,
        streetName: '12 Maple Avenue',
        suite: 'Apt 4B',
        city: 'Edison',
        stateCode: 'NJ',
        state: 'New Jersey',
        postalCode: '08820',
        country: 'United States of America',
        countryCode: 'US',
      },
    ],
    rewardTransactions: [
      {
        id: 1,
        userId: USERS.maya,
        credits: 60,
        value: 6,
        postTransactionUnits: 60,
        transactionType: 'credit',
        activity: 'referral',
        status: 'completed',
        notes: 'Referral bonus',
        createdAt: at(-15, 12).toISOString(),
      },
      {
        id: 2,
        userId: USERS.alex,
        credits: 40,
        value: 4,
        postTransactionUnits: 40,
        transactionType: 'credit',
        activity: 'classCancellation',
        status: 'completed',
        notes: 'Goodwill credit for a cancelled class',
        createdAt: at(-8, 12).toISOString(),
      },
    ],
    notifications: [
      {
        id: 1,
        userId: USERS.alex,
        content: 'Welcome to Class Booking Plus!',
        ctaLink: '/dashboard',
        ctaText: 'Dashboard',
        read: true,
        createdAt: at(-20, 9).toISOString(),
      },
      {
        id: 2,
        userId: USERS.alex,
        content: 'An upcoming Urban Hip Hop class was cancelled.',
        ctaLink: '/dashboard',
        ctaText: 'View',
        read: false,
        createdAt: at(-1, 15).toISOString(),
      },
    ],
    ageGroups: [
      { id: 1, key: 1, value: '4 to 12 Years', min: 4, max: 12 },
      { id: 2, key: 2, value: '13 to 30 Years', min: 13, max: 30 },
      { id: 3, key: 3, value: '31 to 60 Years', min: 31, max: 60 },
    ],
    states: STATES.map(([code, name], index) => ({
      id: index + 1,
      name,
      state_code: code,
    })),
    policies: buildPolicies(),
    settings: {
      tenantName: 'Rudra Dance Academy (local)',
      tax: true,
      skipOnboarding: true,
      showReferral: true,
      registrationFee: REGISTRATION_FEE,
      taxRate: TAX,
      pointValue: 0.1, // dollars per reward point
      referralPoints: 250, // $25
    },
  };
}

function writeSeed() {
  fs.writeFileSync(DB_FILE, JSON.stringify(buildSeed(), null, 2));
}

module.exports = { DB_FILE, writeSeed };

if (require.main === module) {
  writeSeed();
  console.log(`Mock data written to ${DB_FILE}`);
}
