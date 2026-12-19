export const InvoiceDetail = {
  data: {
    id: '31e42e70-82fe-481a-964f-64f0d3fd989b',
    paidOn: '2023-12-30T00:00:00',
    items: [
      {
        id: 1,
        batchId: 1,
        title: 'Hip-hop',
        code: 'HH001',
        basePrice: 600,
        finalPrice: 500,
        from: '2023-12-30T00:00:00',
        to: '2024-04-30T00:00:00',
        default: true,
        plan: {
          title: '3 months',
          applicableBatchIds: [2],
          discountType: 'percentage',
          discountValue: 2,
        },
      },
      {
        id: 2,
        batchId: 2,
        title: 'BollyWood on Sunday',
        code: 'HH0012',
        basePrice: 300,
        finalPrice: 200,
        baseItemId: 1,
        default: false,

        plan: {
          title: '3 months',
          default: false,
          applicableBatchIds: [2],
          discountType: 'percentage',
          discountValue: 2,
        },
      },
      {
        id: 3,
        title: 'Registratio Fee',
        finalPrice: 25,
        baseItemId: 1,
        plan: {
          title: '3 months',
          applicableBatchIds: [2],
          discountType: 'percentage',
          discountValue: 2,
        },
      },
    ],
    customer: {
      id: '123e4567-e89b-12d3-a456-426614174002',
      displayName: 'JohnCustomer',
      firstName: 'John',
      lastName: 'Doe',
    },
    owner: {
      id: '123e4567-e89b-12d3-a456-426614174002',
      displayName: 'JohnCustomer',
      firstName: 'John',
      lastName: 'Doe',
    },
    paymentDetails: {
      status: 'succedded',
      // "additionalInfo":{
      //     ""
      // }
    },

    priceBreakUp: {
      subTotal: 775,
      discountAmount: 50,
      taxAmount: 0,
      discounts: [
        {
          discountSource: 'coupon',
          disount: 50,
          discountLevel: 'order_level',
        },
      ],
      tax: {
        title: 'NJ Tax',
        rateType: 'percentage',
        rate: 2,
      },
      totalPrice: 725,
    },
  },
};
export const EnrollmentAnswersData = {
  data: {
    orderId: 'dfbd2df7-e68e-4dfd-ac43-dae1184a03c9',
    guardians: [
      '1e5e177c-5b5f-414b-abab-af082e84bd94',
      '1e5e177c-5b5f-414b-abab-af082e84bd94',
    ],
    medicalAllergies: '',
    medicalHistory: '',
    emergencyContacts: [
      '1e5e177c-5b5f-414b-abab-af082e84bd94',
      '1e5e177c-5b5f-414b-abab-af082e84bd94',
    ],
  },
};

export const EnrollmentQuestionsData = {
  data: {
    orderId: 'dfbd2df7-e68e-4dfd-ac43-dae1184a03c9',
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
                {
                  name: 'allergies-comment',
                  rows: 2,
                  type: 'comment',
                  title: 'Any allergies',
                  autoGrow: true,
                  allowResize: false,
                },
                {
                  name: 'medical-history-comment',
                  rows: 2,
                  type: 'comment',
                  title: 'Medical history',
                  autoGrow: true,
                  allowResize: false,
                  placeholder: 'Mention if any injuries/health conditions',
                },
                {
                  name: 'emergency-consent-checkbox',
                  type: 'checkbox',
                  title: 'Emergency Medical Consent',
                  choices: [
                    'By checking this box, I authorize and give my consent to be transported for immediate medical attention in the event of a medical emergency.',
                  ],
                  startWithNewLine: true,
                },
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
                {
                  type: 'member_dropdown',
                  name: 'guardian1',
                  isRequired: true,
                  requiredErrorText: {
                    en: 'Guardian 1 is required',
                  },
                  title: {
                    en: 'Guardian 1',
                  },
                  startWithNewLine: false,
                },
                {
                  type: 'member_dropdown',
                  name: 'guardian2',
                  isRequired: true,
                  title: {
                    en: 'Guardian 2',
                  },
                  requiredErrorText: {
                    en: 'Guardian 2 is required',
                  },
                  startWithNewLine: false,
                },
                {
                  type: 'member_dropdown',
                  name: 'emergencyContact',
                  isRequired: true,
                  title: {
                    en: 'Emergency Contact',
                  },
                  requiredErrorText: {
                    en: 'Emergency Contact is required',
                  },
                  startWithNewLine: true,
                },
              ],
            },
          ],
        },
        {
          type: 'member_dropdown',
        },
      ],
    },
  },
};
