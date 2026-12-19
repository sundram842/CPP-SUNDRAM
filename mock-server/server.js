/**
 * Local replacement for the Class Booking Plus API, built on json-server.
 * Data lives in db.json (created from seed.js on first start) and every POST or
 * PATCH is saved there. Response shapes match the adapters in src/app.
 */
const crypto = require('crypto');
const fs = require('fs');
const jsonServer = require('json-server');
const { DB_FILE, writeSeed } = require('./seed');

const PORT = Number(process.env.MOCK_PORT) || 3100;
const WEB_URL = process.env.MOCK_WEB_URL || 'http://localhost:4200';
const OTP = '12345';
const DAY = 24 * 60 * 60;
const YEAR_MS = 365 * DAY * 1000;

if (!fs.existsSync(DB_FILE)) writeSeed();

const server = jsonServer.create();
const router = jsonServer.router(DB_FILE);
const { db } = router;

// ------------------------------------------------------------------ helpers

const all = (name) => db.get(name).value();
const find = (name, query) => db.get(name).find(query).value();
const insert = (name, row) => {
  db.get(name).push(row).write();
  return row;
};
const update = (name, id, changes) =>
  db.get(name).find({ id }).assign(changes).write();
const nextId = (name) =>
  all(name).reduce((max, row) => Math.max(max, row.id), 0) + 1;
const settings = () => db.get('settings').value();
const round = (value) => Math.round(value * 100) / 100;
const lower = (value) =>
  String(value ?? '')
    .trim()
    .toLowerCase();

class ApiError extends Error {
  constructor(code, status = 400, additionalInfo = undefined) {
    super(code);
    Object.assign(this, { code, status, additionalInfo });
  }
}

/** Registers a route. `handler` returns the value sent as `{ data }`. */
function route(method, path, handler, status = 200) {
  server[method](path, (req, res, next) => {
    try {
      const data = handler(req, res);
      if (!res.headersSent) res.status(status).json({ data });
    } catch (error) {
      next(error);
    }
  });
}

// ------------------------------------------------------------------- tokens

const base64 = (value) =>
  Buffer.from(JSON.stringify(value)).toString('base64url');

/** A JWT-shaped token. Only its type and expiry are checked: this is a mock. */
function createToken(sub, type, seconds) {
  const exp = Math.floor(Date.now() / 1000) + seconds;
  const body = { sub, type, exp, jti: crypto.randomUUID() };
  return `${base64({ alg: 'none', typ: 'JWT' })}.${base64(body)}.mock`;
}

function readToken(token, type) {
  try {
    const body = JSON.parse(
      Buffer.from(String(token).split('.')[1], 'base64url').toString(),
    );
    return body.type === type && body.exp > Date.now() / 1000 ? body.sub : null;
  } catch {
    return null;
  }
}

const bearer = (req) =>
  (req.get('Authorization') || '').replace(/^Bearer\s*/i, '');

function createSession(userId) {
  const token = (type, seconds) => ({
    token: createToken(userId, type, seconds),
    expires: new Date(Date.now() + seconds * 1000).toISOString(),
  });
  return {
    success: true,
    userId,
    // Long-lived, so local sessions are not interrupted by token refreshes.
    tokens: {
      access: token('access', 365 * DAY),
      refresh: token('refresh', 730 * DAY),
    },
  };
}

// ----------------------------------------------------------- users & family

const basicUser = (user) => ({
  id: user.id,
  firstName: user.firstName,
  lastName: user.lastName,
  displayName: user.displayName || `${user.firstName} ${user.lastName}`,
});

function userDetails({ password, enrollmentAnswers, ...user }) {
  const address = find('addresses', { id: user.onboardingAnswers?.addressId });
  return {
    ...user,
    ...basicUser(user),
    contactNumber: user.mobile,
    address: address ?? null,
  };
}

const userByEmail = (email) =>
  all('users').find((u) => u.email && lower(u.email) === lower(email));

const familyOf = (user) =>
  all('users').filter((u) => u.familyId === user.familyId);

function familyMember(req, id) {
  const user = find('users', { id });
  if (!user) throw new ApiError('error_invalid_impersonation_id');
  if (user.familyId !== req.user.familyId) {
    throw new ApiError('error_imperson_must_be_user_group');
  }
  return user;
}

/** The member a request acts for: `impersonation-id`, or the logged-in user. */
function actingUser(req) {
  const id = req.get('impersonation-id');
  return id ? familyMember(req, id) : req.user;
}

function notify(userId, content, ctaLink, ctaText) {
  insert('notifications', {
    id: nextId('notifications'),
    userId,
    content,
    ctaLink,
    ctaText,
    read: false,
    createdAt: new Date().toISOString(),
  });
}

function changePoints(user, credits, transactionType, activity, notes) {
  const creditPoints =
    user.creditPoints + (transactionType === 'credit' ? credits : -credits);
  update('users', user.id, { creditPoints });
  insert('rewardTransactions', {
    id: nextId('rewardTransactions'),
    userId: user.id,
    credits,
    value: round(credits * settings().pointValue),
    postTransactionUnits: creditPoints,
    transactionType,
    activity,
    status: 'completed',
    notes,
    createdAt: new Date().toISOString(),
  });
}

function findReferrer(code) {
  const user = all('users').find((u) => lower(u.referralCode) === lower(code));
  if (!user) throw new ApiError('error_invalid_referral_code');
  return user;
}

/** No email is sent: the link is logged and added as a notification. */
function sendVerification(user) {
  const path = `/verifyemail?token=${createToken(user.id, 'verify', DAY)}`;
  console.log(`\n[mock email] Verify ${user.email}: ${WEB_URL}${path}\n`);
  notify(
    user.id,
    'Local mock: click here to verify your email address.',
    path,
    'Verify',
  );
}

function createUser(body, overrides) {
  const { firstName, lastName, mobile, dob, gender, referralCode } = body;
  if (!firstName || !lastName) {
    throw new ApiError('error_missing_required_fields');
  }
  if (userByEmail(body.email)) {
    throw new ApiError('error_user_email_already_exists_for_tenant');
  }
  const referrer = referralCode ? findReferrer(referralCode) : null;
  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  const user = insert('users', {
    id,
    firstName,
    lastName,
    displayName: null,
    email: lower(body.email) || null,
    password: null,
    mobile: mobile ?? null,
    dob: dob ?? null,
    gender: gender ?? null,
    relation: null,
    isPrimary: false,
    isStudent: false,
    isEmailVerified: false,
    onboardingPending: true,
    onboardingAnswers: {},
    referralCode: `${firstName.slice(0, 4)}${id.slice(0, 4)}`.toUpperCase(),
    referralLimitReached: false,
    referralLimit: 10,
    creditPoints: 0,
    enrollmentAnswers: null,
    created_at: now,
    created_by: id,
    lastModifiedAt: now,
    familyId: id,
    ...overrides,
  });
  if (referrer) {
    const note = `Referral bonus for inviting ${firstName}`;
    const { referralPoints } = settings();
    changePoints(referrer, referralPoints, 'credit', 'referral', note);
  }
  return user;
}

// --------------------------------------------------------- batches & prices

function getBatch(id) {
  const batch = find('batches', { id: Number(id) });
  if (!batch) throw new ApiError('error_batch_not_found', 404);
  return batch;
}

function pricePlan(batch, plan) {
  const combo = plan.applicableBatchIds.map(getBatch);
  const basePrice = [batch, ...combo].reduce((sum, b) => sum + b.batchFees, 0);
  const discount =
    plan.discountType === 'percentage'
      ? (basePrice * plan.discountValue) / 100
      : plan.discountValue;
  return {
    ...plan,
    applicableBatches: combo.map((b) => ({
      batchId: b.id,
      code: b.batchCode,
      title: b.title,
    })),
    basePrice,
    finalPrice: round(basePrice - discount),
    classStartDate: batch.from,
    classEndDate: batch.to,
  };
}

const plansOf = (batch) =>
  all('plans')
    .filter((plan) => plan.batchId === batch.id)
    .map((plan) => pricePlan(batch, plan));

const batchDetails = (batch) => ({
  ...batch,
  location: find('locations', { id: batch.locationId }),
  plans: plansOf(batch),
});

const classesOf = (batchId) =>
  all('classes').filter((c) => c.batchId === batchId);

const isUpcoming = (item) => new Date(item.from) > new Date();

/** Prices a cart on the server. Totals sent by the browser are ignored. */
function buildCart(customer, batchId, planId, rewardPoints) {
  const batch = getBatch(batchId);
  const plans = plansOf(batch);
  const plan = plans.find((p) => p.planId === planId) ?? plans[0];
  const { registrationFee, taxRate, pointValue, tax } = settings();
  const now = Date.now();

  const included = [batch, ...plan.applicableBatchIds.map(getBatch)];
  const items = included.map((b, index) => ({
    id: index + 1,
    batchId: b.id,
    title: b.title,
    code: b.batchCode,
    basePrice: b.batchFees,
    finalPrice: round((b.batchFees * plan.finalPrice) / plan.basePrice),
    from: b.from,
    to: b.to,
    includeInOrderRequest: true,
    default: index === 0,
    itemType: 'batch',
    plan,
    instructor: b.instructor,
  }));

  // The registration fee is paid once a year per student.
  const isRegistered = all('orders').some(
    (order) =>
      order.customerId === customer.id &&
      order.items.some(
        (i) => i.itemType === 'registration' && new Date(i.to) > now,
      ),
  );
  const fee = isRegistered ? 0 : registrationFee;
  if (fee) {
    items.push({
      id: items.length + 1,
      title: 'Registration Fee',
      basePrice: fee,
      finalPrice: fee,
      from: new Date(now).toISOString(),
      to: new Date(now + YEAR_MS).toISOString(),
      includeInOrderRequest: true,
      default: false,
      itemType: 'registration',
    });
  }

  const subTotal = round(plan.basePrice + fee);
  const discountAmount = round(plan.basePrice - plan.finalPrice);
  const taxable = subTotal - discountAmount;
  const taxAmount = tax ? round((taxable * taxRate.rate) / 100) : 0;
  const total = round(taxable + taxAmount);

  // Keep at least $1 payable: the app treats a total of 0 as "not loaded".
  const usableCreditPoints = Math.min(
    customer.creditPoints,
    Math.max(0, Math.floor((total - 1) / pointValue)),
  );
  const usedRewardPoints = Math.min(
    Math.max(0, Math.floor(Number(rewardPoints) || 0)),
    usableCreditPoints,
  );
  const rewardCredits = round(usedRewardPoints * pointValue);

  return {
    items,
    plan,
    customer: basicUser(customer),
    from: batch.from,
    to: batch.to,
    // The app sends this number back with the order, so once points are applied
    // it must be the applied amount and not the whole balance.
    usableCreditPoints: usedRewardPoints || usableCreditPoints,
    priceBreakUp: {
      subTotal,
      discountAmount,
      taxAmount,
      discounts: discountAmount
        ? [
            {
              discountSource: 'plan',
              // The cart adapter reads `disount`, the invoice one `discount`.
              disount: discountAmount,
              discount: discountAmount,
              discountLevel: 'order_level',
            },
          ]
        : [],
      tax: taxRate,
      rewardCredits,
      usedRewardPoints,
      totalPrice: round(total - rewardCredits),
    },
  };
}

// -------------------------------------------------- enrollment & eligibility

const enrollmentOf = (userId, batchId, type) =>
  find('enrollments', { userId, batchId, type });

function matches(value, { compareOperator, value: expected }) {
  switch (compareOperator) {
    case 'greater_than':
      return Number(value) > Number(expected);
    case 'less_than':
      return Number(value) < Number(expected);
    case 'not_equals':
      return lower(value) !== lower(expected);
    default:
      return lower(value) === lower(expected);
  }
}

function criteriaReasons(user, batch) {
  const rules = (key) => batch.eligibilityCriteria.filter((c) => c.key === key);
  // Same calculation as the app's adapters.
  const age = new Date().getFullYear() - new Date(user.dob).getFullYear();
  const reasons = [];
  if (!rules('age').every((rule) => matches(age, rule))) {
    reasons.push('age_eligibility_not_satisfied');
  }
  // Several gender rules mean "any of these".
  const genders = rules('gender');
  if (genders.length && !genders.some((rule) => matches(user.gender, rule))) {
    reasons.push('gender_eligibility_not_satisfied');
  }
  return reasons;
}

function ineligibleReasons(user, batch, plan, context) {
  const has = (type, id = batch.id) => !!enrollmentOf(user.id, id, type);
  if (has('paid')) return ['already_enrolled'];
  if (context === 'trial_enrollment' && has('trial')) {
    return ['already_enrolled'];
  }
  if (context === 'waitlist_enrollment' && has('waitlist')) {
    return ['already_opted_for_waitlist'];
  }
  const reasons = criteriaReasons(user, batch);
  if (user.onboardingPending) reasons.push('missing_onboarding');
  if (context === 'batch_enrollment' && plan) {
    const comboAllowed = plan.applicableBatchIds.every(
      (id) => !has('paid', id) && !criteriaReasons(user, getBatch(id)).length,
    );
    if (!comboAllowed) reasons.push('not_eligible_for_combo');
  }
  return reasons;
}

/** Converts posted answers to the flat shape the enrollment form reads. */
function flattenAnswers(answers) {
  if (!answers) return null;
  const [guardian1, guardian2] = answers.guardians ?? [];
  return {
    medicalAllergies: answers.medicalAllergies ?? '',
    medicalHistory: answers.medicalHistory ?? '',
    guardian1,
    relation1: answers.relations?.[guardian1],
    guardian2,
    relation2: answers.relations?.[guardian2],
    emergencyContact: answers.emergencyContacts?.[0],
  };
}

function enroll(user, batch, type, enrollmentAnswers, classId = null) {
  if (type === 'paid') {
    update('batches', batch.id, { studentsCount: batch.studentsCount + 1 });
  }
  update('users', user.id, {
    isStudent: true,
    ...(enrollmentAnswers && { enrollmentAnswers }),
  });
  return insert('enrollments', {
    id: nextId('enrollments'),
    batchId: batch.id,
    userId: user.id,
    type,
    classId,
    enrollmentAnswers,
  });
}

function bookTrial(req, user, batch, classId, answers) {
  if (
    enrollmentOf(user.id, batch.id, 'trial') ||
    enrollmentOf(user.id, batch.id, 'paid')
  ) {
    throw new ApiError('error_student_already_enrolled');
  }
  const slot = find('classes', { id: Number(classId), batchId: batch.id });
  if (!slot) throw new ApiError('error_class_id_not_valid');
  const { displayName } = basicUser(user);
  const text = `Trial class booked for ${displayName}: ${batch.title}.`;
  notify(req.user.id, text, '/dashboard', 'View');
  return enroll(user, batch, 'trial', flattenAnswers(answers), slot.id);
}

const classSummary = (item, user, source) => ({
  ...item,
  title: getBatch(item.batchId).title,
  source,
  for: basicUser(user),
});

function upcomingClasses(users) {
  return all('enrollments')
    .filter((e) => e.type !== 'waitlist')
    .flatMap((enrollment) => {
      const user = users.find((u) => u.id === enrollment.userId);
      if (!user) return [];
      return classesOf(enrollment.batchId)
        .filter(isUpcoming)
        .filter((c) => !enrollment.classId || c.id === enrollment.classId)
        .map((c) => classSummary(c, user, enrollment.type));
    })
    .sort((a, b) => new Date(a.from) - new Date(b.from));
}

// --------------------------------------------------------------- middleware

server.use((req, _res, next) => {
  // The app calls `//auth/refresh-token` and `/batches/1/batch-student%20`.
  req.url = req.url.replace(/^\/{2,}/, '/').replace(/%20(?=\?|$)/, '');
  next();
});
server.use(
  jsonServer.defaults({ bodyParser: true, logger: !process.env.MOCK_QUIET }),
);

// ------------------------------------------------------------ public routes

route('post', '/auth/check-email', (req) => {
  const user = userByEmail(req.body.email);
  if (!user) throw new ApiError('error_invalid_email');
  if (!user.password) throw new ApiError('error_email_already_used_as_member');
  return { success: true };
});

route('post', '/auth/login', (req) => {
  const user = userByEmail(req.body.email);
  if (!user) throw new ApiError('error_invalid_email');
  // Not a 401: on 401 the app clears the session and reopens the login page.
  if (!user.password || user.password !== req.body.password) {
    throw new ApiError('error_password_does_not_match');
  }
  return createSession(user.id);
});

route(
  'post',
  '/auth/register',
  (req) => {
    const { email, password } = req.body;
    if (!email || !password) {
      throw new ApiError('error_missing_required_fields');
    }
    const user = createUser(req.body, {
      password,
      isPrimary: true,
      relation: 'self',
    });
    sendVerification(user);
    return createSession(user.id);
  },
  201,
);

route('post', '/auth/refresh-token', (req, res) => {
  const id = readToken(req.body.refreshToken, 'refresh');
  if (!id || !find('users', { id })) throw new ApiError('Unauthorized', 401);
  const session = createSession(id);
  // SessionService reads this response without unwrapping `data`.
  res.json({ ...session, data: session });
});

route('post', '/auth/verify-email', (req) => {
  const id = readToken(bearer(req), 'verify');
  if (!id || !find('users', { id })) {
    throw new ApiError('error_invalid_verification_token');
  }
  update('users', id, { isEmailVerified: true });
  return { success: true };
});

route('post', '/auth/forgot-password', (req) => {
  const user = userByEmail(req.body.email);
  if (!user?.password) throw new ApiError('error_email_invalid');
  const token = createToken(user.id, 'reset', 60 * 60);
  insert('passwordResets', { id: token, userId: user.id, verified: false });
  console.log(`\n[mock email] Reset code for ${user.email}: ${OTP}\n`);
  return { success: true, token };
});

function findReset(req) {
  const token = bearer(req);
  const reset = find('passwordResets', { id: token });
  if (!reset || !readToken(token, 'reset')) {
    throw new ApiError('error_resend_password_token_expired');
  }
  return reset;
}

route('post', '/auth/verify-otp', (req) => {
  const reset = findReset(req);
  if (String(req.body.otp) !== OTP) throw new ApiError('error_otp_is_invalid');
  update('passwordResets', reset.id, { verified: true });
  return { success: true };
});

route('post', '/auth/password', (req) => {
  const { password } = req.body;
  const reset = findReset(req);
  if (!reset.verified) throw new ApiError('error_otp_not_verified');
  if (!password) throw new ApiError('error_missing_required_fields');
  if (find('users', { id: reset.userId }).password === password) {
    throw new ApiError('error_new_password_must_not_be_same_as_old');
  }
  update('users', reset.userId, { password });
  db.get('passwordResets').remove({ id: reset.id }).write();
  return { success: true };
});

route('post', '/users/check-referral-code', (req) => {
  findReferrer(req.body.referralCode);
  return { success: true };
});

route('get', '/tenants/policies', (req) => {
  const policy = find('policies', { id: req.get('context') });
  if (!policy) throw new ApiError('error_policy_not_found', 404);
  return policy;
});

route('get', '/tenants/domain/:domain', (req) => ({
  id: 1,
  name: settings().tenantName,
  status: 'active',
  domain: req.params.domain,
}));

route('get', '/tenants/:setting', (req) => {
  const status = settings()[req.params.setting];
  if (typeof status !== 'boolean') {
    throw new ApiError('error_setting_not_found', 404);
  }
  return { status };
});

route('get', '/lookup/states', () => all('states'));
route('get', '/lookup/age-groups', () => all('ageGroups'));
route('get', '/locations', () => all('locations'));

// The plain json-server REST API, for viewing or editing the data by hand.
server.use('/db', router);

// ----------------------------------------------------------- authentication

server.use((req, _res, next) => {
  const id = readToken(bearer(req), 'access');
  req.user = id ? find('users', { id }) : undefined;
  next(req.user ? undefined : new ApiError('Unauthorized', 401));
});

// ---------------------------------------------------------------- account

route('post', '/auth/change-password', (req) => {
  const { oldPassword, newPassword } = req.body;
  if (req.user.password !== oldPassword) {
    throw new ApiError('error_old_password_does_not_match');
  }
  if (oldPassword === newPassword) {
    throw new ApiError('error_new_password_cannot_be_same_as_old_password');
  }
  update('users', req.user.id, { password: newPassword });
  return createSession(req.user.id);
});

route('post', '/auth/resend/verify-email', (req) => {
  sendVerification(req.user);
  return { success: true };
});

route('get', '/users/details', (req) => userDetails(actingUser(req)));

route('patch', '/users', (req) => {
  const changes = {
    lastModifiedAt: new Date().toISOString(),
    lastModifiedBy: basicUser(req.user),
  };
  ['firstName', 'lastName', 'gender', 'dob', 'mobile'].forEach((field) => {
    if (req.body[field] !== undefined) changes[field] = req.body[field];
  });
  return userDetails(update('users', actingUser(req).id, changes));
});

/** Family members, with eligibility when an enrollment context is sent. */
route('get', '/users/connected-users', (req) => {
  const ids = (name) => [req.query[name] ?? []].flat();
  const include = ids('includeUsers');
  const exclude = ids('excludeUsers');
  const members = familyOf(req.user).filter(
    (u) =>
      (!include.length || include.includes(u.id)) && !exclude.includes(u.id),
  );
  const context = req.get('context') ?? '';
  if (!context.endsWith('_enrollment')) return members.map(userDetails);

  const batch = getBatch(req.get('batch-id'));
  const plan = find('plans', { planId: req.get('plan-id') });
  return members.map((user) => {
    const reasons = ineligibleReasons(user, batch, plan, context);
    // The student card expects no `reasons` when the member is eligible.
    return reasons.length
      ? { ...userDetails(user), eligible: false, reasons }
      : { ...userDetails(user), eligible: true };
  });
});

route('post', '/users/connected-user', (req) => {
  const user = createUser(req.body, {
    familyId: req.user.familyId,
    created_by: req.user.id,
  });
  return { success: true, id: user.id };
});

route(
  'get',
  '/users/previous-enrollment-answers/:id',
  (req) => familyMember(req, req.params.id).enrollmentAnswers,
);

route('post', '/onboarding/answers', (req) => {
  const user = actingUser(req);
  const { howDidYouHear, streetName, suite, city, stateCode, postalCode } =
    req.body;
  const address = insert('addresses', {
    id: nextId('addresses'),
    streetNumber: null,
    streetName,
    suite,
    city,
    stateCode,
    state: find('states', { state_code: stateCode })?.name,
    postalCode,
    country: 'United States of America',
    countryCode: 'US',
  });
  update('users', user.id, {
    onboardingPending: false,
    onboardingAnswers: {
      addressId: address.id,
      howDidYouHear: howDidYouHear ?? user.onboardingAnswers?.howDidYouHear,
    },
  });
  return { success: true };
});

route('get', '/address/:id', (req) => {
  const address = find('addresses', { id: Number(req.params.id) });
  if (!address) throw new ApiError('error_address_not_found', 404);
  return address;
});

// ------------------------------------------------------- batches & classes

route('get', '/batches', (req) => {
  const { query } = req;
  const location = Number(req.get('location-id')) || null;
  // The page sends camelCase names, its URL uses snake_case.
  const from = query.dateFrom || query.date_from;
  const to = query.dateTo || query.date_to;
  const group = find('ageGroups', {
    key: Number(query.ageGroup || query.age_group),
  });
  const ages = [];
  if (group) for (let a = group.min; a <= group.max; a += 1) ages.push(a);

  return all('batches')
    .filter((batch) => batch.visibility)
    .filter((batch) => !location || batch.locationId === location)
    .filter((b) => !from || new Date(b.to) >= new Date(`${from}T00:00:00`))
    .filter((b) => !to || new Date(b.from) <= new Date(`${to}T23:59:59`))
    .filter((batch) => {
      const rules = batch.eligibilityCriteria.filter((c) => c.key === 'age');
      return !group || ages.some((age) => rules.every((r) => matches(age, r)));
    })
    .map(batchDetails);
});

route('get', '/batches/:id', (req) => batchDetails(getBatch(req.params.id)));

route('get', '/batches/:id/plans', (req) => plansOf(getBatch(req.params.id)));

route('get', '/batches/:id/classes', (req) =>
  classesOf(getBatch(req.params.id).id),
);

route('get', '/batches/:id/trial-classes', (req) => {
  const batch = getBatch(req.params.id);
  return classesOf(batch.id)
    .filter((c) => isUpcoming(c) && c.status !== 'cancelled')
    .slice(0, batch.trialAllowedClassesCount);
});

route('post', '/batches/:id/waitlist', (req) => {
  const user = actingUser(req);
  const batch = getBatch(req.params.id);
  if (
    enrollmentOf(user.id, batch.id, 'paid') ||
    enrollmentOf(user.id, batch.id, 'waitlist')
  ) {
    throw new ApiError('error_student_already_enrolled');
  }
  enroll(user, batch, 'waitlist', null);
  const { displayName } = basicUser(user);
  const text = `${displayName} joined the waitlist for ${batch.title}.`;
  notify(req.user.id, text, `/classes/view/${batch.id}`, 'View class');
  return { success: true };
});

route('post', '/batches/:id/trial', (req) => {
  const { classId, enrollmentAnswers } = req.body;
  const batch = getBatch(req.params.id);
  const user = actingUser(req);
  const trial = bookTrial(req, user, batch, classId, enrollmentAnswers);
  return { success: true, id: trial.id };
});

/** Here `:id` is the booking id returned by POST /batches/:id/trial. */
route('get', '/batches/:id/batch-student', (req) => {
  const trial = find('enrollments', { id: Number(req.params.id) });
  if (!trial) throw new ApiError('error_student_batch_not_found', 404);
  return {
    batchDetails: getBatch(trial.batchId),
    classDetails: find('classes', { id: trial.classId }) ?? null,
    studentDetails: {
      ...basicUser(familyMember(req, trial.userId)),
      enrollmentAnswers: trial.enrollmentAnswers,
    },
  };
});

route('get', '/classes/upcoming/connected-users', (req) =>
  upcomingClasses(familyOf(req.user)).slice(
    0,
    Number(req.query.limit) || undefined,
  ),
);

route('get', '/classes/upcoming', (req) => upcomingClasses([actingUser(req)]));

route('get', '/classes/:id', (req) => {
  const user = actingUser(req);
  const item = find('classes', { id: Number(req.params.id) });
  if (!item) throw new ApiError('error_class_id_not_valid', 404);
  const enrollment =
    enrollmentOf(user.id, item.batchId, 'paid') ??
    enrollmentOf(user.id, item.batchId, 'trial');
  if (!enrollment) throw new ApiError('error_class_not_found_with_user');
  const batch = batchDetails(getBatch(item.batchId));
  return {
    ...classSummary(item, user, enrollment.type),
    location: batch.location,
    maxCapacity: batch.maxCapacity,
    studentsCount: batch.studentsCount,
  };
});

// ----------------------------------------------------------- cart & orders

route('post', '/cart/preview', (req) => {
  const { batchId, customer, plan, rewardPoints } = req.body;
  const member = familyMember(req, customer);
  return buildCart(member, batchId, plan?.id, rewardPoints);
});

route(
  'post',
  '/payment/initiate',
  (req) => {
    const payment = insert('payments', {
      id: nextId('payments'),
      secret: `mock_${crypto.randomUUID()}`,
      amount: req.body.amount,
      recordRef: req.body.recordRef,
      userId: req.user.id,
    });
    return { secret: payment.secret, ref: payment.id };
  },
  201,
);

route('get', '/orders/verify-order/:studentId', (req) => {
  const student = familyMember(req, req.params.studentId);
  const batch = getBatch(req.get('batch-id'));
  const order = all('orders').find(
    (o) =>
      o.customerId === student.id &&
      o.items.some((item) => item.batchId === batch.id),
  );
  if (order) {
    throw new ApiError('error_student_already_enrolled_for_batch', 400, {
      orderId: order.id,
    });
  }
  return { success: true };
});

route(
  'post',
  '/orders',
  (req) => {
    const { body } = req;
    const customer = familyMember(req, body.customer);
    const main = (body.items ?? []).find((item) => item.batchId);
    if (!main) throw new ApiError('error_batch_id_invalid');
    // The app sends paymentTrackId only when enrollment answers were filled in.
    // Without it, use this user's latest payment for the batch.
    const payment = body.paymentTrackId
      ? find('payments', { secret: body.paymentTrackId })
      : all('payments')
          .filter(
            (p) => p.userId === req.user.id && p.recordRef === main.batchId,
          )
          .pop();
    if (!payment) throw new ApiError('error_payment_not_found');
    // Reloading the payment page posts the order again: return the first one.
    const existing = find('orders', {
      paymentTrackId: payment.secret,
      customerId: customer.id,
    });
    if (existing) return { success: true, orderId: existing.id };

    const cart = buildCart(
      customer,
      main.batchId,
      main.plan?.id,
      body.usedCreditPoints,
    );
    const batches = cart.items
      .filter((item) => item.batchId)
      .map((item) => getBatch(item.batchId));
    batches.forEach((batch) => {
      if (enrollmentOf(customer.id, batch.id, 'paid')) {
        throw new ApiError('error_student_already_enrolled_for_batch');
      }
      if (batch.studentsCount >= batch.maxCapacity) {
        throw new ApiError('error_batch_is_full');
      }
    });

    const enrollmentAnswers = flattenAnswers(body.enrollmentAnswers);
    const order = insert('orders', {
      id: crypto.randomUUID(),
      orderReference: `ORD-${1001 + all('orders').length}`,
      familyId: req.user.familyId,
      customerId: customer.id,
      ownerId: req.user.id,
      status: 'placed',
      paidOn: new Date().toISOString(),
      paymentTrackId: payment.secret,
      items: cart.items,
      priceBreakUp: cart.priceBreakUp,
      paymentDetails: { status: 'succeeded' },
      enrollmentAnswers,
    });
    batches.forEach((b) => enroll(customer, b, 'paid', enrollmentAnswers));

    const { usedRewardPoints } = cart.priceBreakUp;
    if (usedRewardPoints) {
      const note = `Used for order ${order.orderReference}`;
      changePoints(customer, usedRewardPoints, 'debit', 'order', note);
    }
    const text = `Order ${order.orderReference} is confirmed for ${cart.customer.displayName}.`;
    notify(req.user.id, text, `/order/${order.id}`, 'View order');
    return { success: true, orderId: order.id };
  },
  201,
);

/** "trail" is how the app spells trial. */
route(
  'post',
  '/orders/trail',
  (req) => {
    const customer = familyMember(req, req.get('customer-id'));
    const batch = getBatch(req.get('batch-id'));
    const slot = classesOf(batch.id).find(isUpcoming);
    const trial = bookTrial(req, customer, batch, slot?.id, req.body);
    return {
      success: true,
      orderId: String(trial.id),
      orderReference: `TRIAL-${trial.id}`,
    };
  },
  201,
);

function orderDetails(order) {
  const owner = find('users', { id: order.ownerId });
  return {
    ...order,
    customer: basicUser(find('users', { id: order.customerId })),
    owner: { ...basicUser(owner), email: owner.email, mobile: owner.mobile },
  };
}

function findOrder(req) {
  const { familyId } = req.user;
  const order = find('orders', { id: req.params.id, familyId });
  if (!order) throw new ApiError('error_order_id_invalid', 404);
  return order;
}

route('get', '/orders/connected-users', (req) =>
  all('orders')
    .filter((order) => order.familyId === req.user.familyId)
    .sort((a, b) => new Date(b.paidOn) - new Date(a.paidOn))
    .slice(0, Number(req.query.limit) || undefined)
    .map(orderDetails),
);

route('get', '/orders/:id', (req) => orderDetails(findOrder(req)));

route('get', '/orders/:id/enrollment-answers', (req) => {
  const order = findOrder(req);
  return { orderId: order.id, ...order.enrollmentAnswers };
});

route('get', '/orders/:id/enrollment-questions', (req) => {
  const comment = (name, title) => ({ type: 'comment', name, title });
  const member = (name, en) => ({
    type: 'member_dropdown',
    name,
    title: { en },
  });
  return {
    orderId: findOrder(req).id,
    // InvoiceDetailComponent looks these entries up by type, title and name.
    enrollmentQuestions: {
      pages: [
        {
          type: 'medical_details',
          title: 'Medical Details',
          elements: [
            {
              type: 'panel',
              title: 'Please fill in the details',
              elements: [
                comment('allergies-comment', 'Any allergies'),
                comment('medical-history-comment', 'Medical history'),
              ],
            },
          ],
        },
        {
          type: 'guardian_dropdown',
          title: 'Guardians',
          elements: [
            {
              type: 'panel',
              name: 'referralPanel',
              elements: [
                member('guardian1', 'Guardian 1'),
                member('guardian2', 'Guardian 2'),
                member('emergencyContact', 'Emergency Contact'),
              ],
            },
          ],
        },
      ],
    },
  };
});

// -------------------------------------------------- rewards & notifications

route('get', '/rewards/summary', (req) => {
  const { id, creditPoints } = actingUser(req);
  return { userId: id, creditPoints };
});

route('get', '/rewards/unit-per-value', (req) => ({
  userId: req.user.id,
  singlePointValue: settings().pointValue,
}));

route('get', '/rewards/transactions', (req) => {
  const { id } = actingUser(req);
  return all('rewardTransactions')
    .filter((t) => t.userId === id)
    .reverse();
});

const notificationsOf = (user) =>
  all('notifications').filter((n) => n.userId === user.id);

route('get', '/notifications/unread', (req) =>
  notificationsOf(req.user).filter((n) => !n.read),
);

/** Opening the list marks the returned notifications as read. */
route('get', '/notifications', (req) => {
  const offset = Number(req.query.offset) || 0;
  const limit = Number(req.query.limit) || 10;
  const page = notificationsOf(req.user)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(offset, offset + limit);
  const response = page.map((n) => ({ ...n }));
  page.forEach((n) => Object.assign(n, { read: true }));
  db.write();
  return response;
});

// ---------------------------------------------------------- errors & start

server.use((req, _res, next) => {
  console.warn(`[mock] No mock for ${req.method} ${req.originalUrl}`);
  next(new ApiError('error_mock_route_not_found', 404));
});

// Express recognises an error handler by its four parameters.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
server.use((error, _req, res, _next) => {
  if (!(error instanceof ApiError)) console.error(error);
  const { code = 'error_internal', additionalInfo, status = 500 } = error;
  res.status(status).json({ errors: [{ code, additionalInfo }] });
});

server
  .listen(PORT, 'localhost', () => {
    console.log(`Mock API:            http://localhost:${PORT}`);
    console.log(`Raw data:            http://localhost:${PORT}/db/db`);
    console.log('Login:               student@test.com / Test@1234');
    console.log(`Password reset code: ${OTP}`);
  })
  .on('error', (error) => {
    console.error(
      error.code === 'EADDRINUSE'
        ? `Port ${PORT} is in use. Is the mock API already running?`
        : error,
    );
    process.exit(1);
  });
