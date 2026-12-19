export const surveyJson = {
  showQuestionNumbers: 'off',
  questionErrorLocation: 'bottom',
  pageNextText: { en: 'Next' },
  pagePrevText: { en: 'Previous' },
  allowCompleteSurveyAutomatic: false,
  completeText: { en: 'Create Account & Continue' },
  pages: [
    {
      pageId: 'Password',
      name: 'Password',
      title: { en: 'Guard this with a strong password.' },
      elements: [
        {
          type: 'set_password',
          name: 'set_password',
          title: { en: ' ' },
        },
      ],
    },
    // {
    //   pageId: 'Address',
    //   name: 'address',
    //   title:{en:}: 'Address in, experience amplified.',
    //   elements: [
    //     {
    //       type: 'panel',
    //       title:{en: 'Please fill your address details.'},
    //       elements: [
    //         {
    //           type: 'address',
    //           name: 'address',
    //           title:{en: ' '},
    //         },
    //       ],
    //     },
    //   ],
    // },
    {
      pageId: 'userDetails',
      name: 'userDetails',
      title: { en: 'We want to know more about you!' },
      elements: [
        {
          type: 'panel',
          name: 'userDetailsPanel',
          elements: [
            {
              type: 'text',
              name: 'firstName',
              isRequired: true,
              requiredErrorText: {
                en: 'First Name is required',
              },
              title: { en: 'First Name' },
              startWithNewLine: true,
              maxLength: 50,
              validators: [
                {
                  type: 'expression',
                  expression: 'isTrimmed({firstName},3)',
                  text: {
                    en: 'Please enter atleast 3 characters',
                  },
                },
              ],
            },
            {
              type: 'text',
              name: 'lastName',
              isRequired: true,
              requiredErrorText: {
                en: 'Last Name is required',
              },
              title: { en: 'Last Name' },
              startWithNewLine: false,
              maxLength: 50,
              validators: [
                {
                  type: 'expression',
                  expression: 'isTrimmed({lastName},3)',
                  text: {
                    en: 'Please enter atleast 3 characters',
                  },
                },
              ],
            },
            {
              type: 'text',
              name: 'contactNo',
              title: { en: 'Contact No' },
              maxLength: 14,
              isRequired: true,
              placeHolder: '(212)-456-7890',
              requiredErrorText: {
                en: 'Contact No is required',
              },
              validators: [
                {
                  type: 'regex',
                  text: {
                    en: 'Please enter a valid Contact No',
                  },
                  regex: '^\\(\\d{3}\\)-\\d{3}-\\d{4}$',
                },
              ],
              startWithNewLine: true,
            },
            {
              type: 'text',
              name: 'dob',
              isRequired: true,
              requiredErrorText: {
                en: 'Date of Birth is required',
              },
              title: { en: 'Date of Birth' },
              inputType: 'date',
              startWithNewLine: true,
              maxValueExpression: 'today(-4745)',
            },
            {
              type: 'dropdown',
              name: 'gender',
              isRequired: true,
              requiredErrorText: {
                en: 'Gender is required',
              },
              title: { en: 'Gender' },
              choices: [
                'Male',
                'Female',
                'Non-binary',
                'Transgender',
                'Not to disclose',
              ],
              startWithNewLine: false,
            },
          ],
        },
      ],
    },
    {
      pageId: 'referralCode',
      name: 'referralCode',
      title: { en: 'Enter your Referral Code' },
      elements: [
        {
          type: 'panel',
          name: 'referralPanel',
          elements: [
            {
              type: 'text',
              name: 'referralCode',
              title: {
                en: 'Enter a referral code for perks and exclusive rewards. Join now and enjoy the benefits together! (optional)',
              },
              startWithNewLine: true,
            },
          ],
        },
      ],
    },
    {
      pageId: 'conscentPage',
      name: 'conscentPage',
      title: { en: 'Our Terms & Policies' },
      elements: [
        {
          type: 'panel',
          name: 'consentPanel',
          elements: [
            {
              type: 'checkbox',
              name: 'termsConsent',
              title: { en: 'Please accept the below terms' },
              isRequired: true,
              startWithNewLine: true,
              choices: [
                "By checking this box, you agree to Rudra dance academy's <a href='account-registration-polices' target='_blank'>Account Registration Policy</a> , <a href='terms-and-conditions-polices' target='_blank'>Terms and Conditions</a> consent and <a href='privacy-polices' target='_blank'>Privacy Policy</a> to receiving mobile notifications.",
              ],
              requiredErrorText: {
                en: 'Terms and Conditions are required',
              },
            },
            {
              type: 'checkbox',
              name: 'ageConsent',
              title: { en: ' ' },
              isRequired: true,
              startWithNewLine: true,
              choices: ["I agree that I'm older than 13"],
              requiredErrorText: {
                en: 'Age consent is required',
              },
            },
          ],
        },
      ],
    },
  ],
  completedHtml: '',
};

export const continueOnboardingSurveyJson = {
  showQuestionNumbers: 'off',
  questionErrorLocation: 'bottom',
  pageNextText: { en: 'Next' },
  pagePrevText: { en: 'Previous' },
  completeText: { en: 'Submit' },

  pages: [
    {
      pageId: 'Address',
      name: 'address',
      title: { en: 'Address in, experience amplified.' },
      elements: [
        {
          type: 'panel',
          title: { en: 'Please fill your address details.' },

          elements: [
            {
              type: 'address',
              name: 'address',
              title: { en: ' ' },
            },
          ],
          cssClass: 'custom-page-class',
        },
      ],
    },
    {
      pageId: 'extraInformation',
      name: 'extraInformation',
      title: { en: 'How did you hear us?' },
      elements: [
        {
          type: 'panel',
          name: '',
          elements: [
            {
              type: 'dropdown',
              name: 'howDidYouHear',
              startWithNewLine: true,
              title: { en: 'How did you hear about us' },
              titleLocation: 'top',
              choices: [
                'Google',
                'Facebook',
                'Twitter',
                'Instagram',
                'Friends & Family',
                'Google Ads',
                'Newspaper',
                'Magazine',
                'Events',
                'Yelp',
                'Trip Advisor',
                'Social Media Podcast',
              ],
              hasOther: true,
              otherText: { en: 'Other' },
              otherPlaceholder: { en: 'Please enter the source' },
            },
          ],
        },
      ],
    },
    // {
    //   pageId: 'MedicalDetails',
    //   name: 'MedicalDetails',
    //   title:{en:}: 'Medical Details',
    //   elements: [
    //     {
    //       type: 'panel',
    //       title:{en:}: 'Please fill in the details',
    //       elements: [
    //         {
    //           type: 'comment',
    //           name: 'suggestions-auto-grow',
    //           title:{en:}: 'Any allergies',
    //           rows: 2,
    //           autoGrow: true,
    //           allowResize: false,
    //         },
    //         {
    //           type: 'comment',
    //           name: 'suggestions-auto-grow',
    //           title:{en:}: 'Medical history',
    //           placeholder: 'Mention if any injuries/health conditions',
    //           rows: 2,
    //           autoGrow: true,
    //           allowResize: false,
    //         },
    //         {
    //           type: 'checkbox',
    //           name: '',
    //           title:{en:}: '',
    //           startWithNewLine: true,
    //           choices: [
    //             'By checking this box, I authorize and give my consent to be transported for immediate medical attention in the event of a medical emergency.',
    //           ],
    //         },
    //       ],
    //     },
    //   ],
    // },
  ],
  completedHtml: '',
};

export const newStudentJson = {
  showQuestionNumbers: 'off',
  questionErrorLocation: 'bottom',
  pageNextText: { en: 'Next' },
  pagePrevText: { en: 'Previous' },
  allowCompleteSurveyAutomatic: false,

  completeText: { en: 'Add member' },
  pages: [
    {
      pageId: 'userDetails',
      name: 'userDetails',
      title: { en: 'STUDENT DETAILS' },
      elements: [
        {
          type: 'panel',
          name: 'userDetailsPanel',
          elements: [
            {
              type: 'text',
              name: 'firstName',
              isRequired: true,
              requiredErrorText: {
                en: 'First Name is required',
              },
              title: {
                en: 'First Name',
              },
              startWithNewLine: true,
              maxLength: 50,
              validators: [
                {
                  type: 'expression',
                  expression: 'isTrimmed({firstName},3)',
                  text: {
                    en: 'Please enter atleast 3 characters',
                  },
                },
              ],
            },
            {
              type: 'text',
              name: 'lastName',
              isRequired: true,
              requiredErrorText: {
                en: 'Last Name is required',
              },
              title: { en: 'Last Name' },
              startWithNewLine: false,
              maxLength: 50,
              validators: [
                {
                  type: 'expression',
                  expression: 'isTrimmed({lastName},3)',
                  text: {
                    en: 'Please enter atleast 3 characters',
                  },
                },
              ],
            },
            {
              type: 'text',
              name: 'email',
              isRequired: false,
              requiredErrorText: {
                en: 'Email is required',
              },
              title: { en: 'Email' },
              startWithNewLine: true,
              inputType: 'email',
            },
            {
              type: 'text',
              name: 'contactNo',
              title: { en: 'Contact No' },
              placeHolder: '(212)-456-7890',
              requiredErrorText: {
                en: 'Contact No is required',
              },
              maxLength: 14,
              isRequired: true,
              validators: [
                {
                  type: 'regex',
                  text: {
                    en: 'Please enter a valid Contact No',
                  },
                  regex: '^\\(\\d{3}\\)-\\d{3}-\\d{4}$',
                },
              ],
              startWithNewLine: false,
            },
            {
              type: 'text',
              name: 'dob',
              isRequired: true,
              requiredErrorText: {
                en: 'Date of Birth is required',
              },
              title: { en: 'Date of Birth' },
              inputType: 'date',
              startWithNewLine: true,
              maxValueExpression: 'today()',
            },
            {
              type: 'dropdown',
              name: 'gender',
              isRequired: true,
              requiredErrorText: {
                en: 'Gender is required',
              },
              title: { en: 'Gender' },
              choices: [
                'Male',
                'Female',
                'Non-binary',
                'Transgender',
                'Not to disclose',
              ],
              startWithNewLine: false,
            },
          ],
        },
      ],
    },
    {
      pageId: 'referralCode',
      name: 'referralCode',
      title: { en: ' ' },
      elements: [
        {
          type: 'panel',
          name: 'referralPanel',
          elements: [
            {
              type: 'text',
              name: 'referralCode',
              isRequired: false,
              title: {
                en: 'Enter a referral code for extra perks and exclusive rewards.Make the most of your experience!',
              },
              placeholder: { en: 'Referral code (optional)' },
              startWithNewLine: true,
            },
          ],
        },
      ],
    },
  ],
  completedHtml: '',
};

export const enrollStudentJson = {
  showQuestionNumbers: 'off',
  questionErrorLocation: 'bottom',
  pageNextText: { en: 'Next' },
  pagePrevText: { en: 'Previous' },
  allowCompleteSurveyAutomatic: false,

  completeText: { en: 'Save details to enroll' },
  pages: [
    {
      pageId: 'medicalDetails',
      name: 'medicalDetails',
      title: { en: 'Please fill in the below details' },
      elements: [
        {
          type: 'panel',
          // title: { en: ' ' },
          name: 'medicalInfoPanel',
          elements: [
            {
              type: 'comment',
              name: 'medicalAllergies',
              title: {
                en: 'Are there any allergies that we should be aware of?',
              },
              rows: 2,
              autoGrow: true,
              allowResize: false,
              isRequired: true,
              requiredErrorText: {
                en: 'Please specify any known allergies.',
              },
            },
            {
              type: 'comment',
              name: 'medicalHistory',
              title: {
                en: 'Are there any medical conditions that we should know about?',
              },
              placeholder: { en: 'Mention if any injuries/health conditions' },
              rows: 2,
              autoGrow: true,
              allowResize: false,
              isRequired: true,
              requiredErrorText: {
                en: 'Medical history is required',
              },
            },
            {
              type: 'checkbox',
              name: 'declaration',
              title: { en: ' ' },
              startWithNewLine: true,
              choices: [
                'By checking this box, I authorize and give my consent to be transported for immediate medical attention in the event of a medical emergency.',
              ],
              isRequired: true,
              requiredErrorText: {
                en: 'Consent is required',
              },
            },
          ],
        },
      ],
    },
    {
      pageId: 'guardianDetails',
      name: 'guardianDetails',
      description: {
        en: '<span class="info-icon-member">i</span> Only members 18 years of age or older can be added as Guardians and Emergency contacts.',
      },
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
              type: 'dropdown',
              name: 'relation1',
              isRequired: true,
              title: {
                en: 'Choose relation',
              },
              requiredErrorText: {
                en: 'Please select the relationship with Guardian 1.',
              },
              choices: ['Father', 'Mother', 'Brother', 'Sister'],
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
              startWithNewLine: true,
            },
            {
              type: 'dropdown',
              name: 'relation2',
              isRequired: true,
              title: {
                en: 'Choose relation',
              },
              requiredErrorText: {
                en: 'Please select the relationship with Guardian 2.',
              },
              choices: ['Father', 'Mother', 'Brother', 'Sister'],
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
  ],
  completedHtml: '',
};

export const completeOnboardingSurveyJson = {
  showQuestionNumbers: 'off',
  questionErrorLocation: 'bottom',
  pageNextText: { en: 'Next' },
  pagePrevText: { en: 'Previous' },
  completeText: { en: 'Submit' },

  pages: [
    {
      pageId: 'Address',
      name: 'address',
      title: { en: 'Address in, experience amplified.' },
      elements: [
        {
          type: 'panel',
          title: { en: 'Please fill your address details.' },
          name: 'addressPanel',
          elements: [
            {
              type: 'address',
              name: 'address',
              title: { en: ' ' },
              // isRequired: true,
            },
          ],
        },
      ],
    },
  ],
  completedHtml: '',
};

export const addMemberQuestion = {
  showQuestionNumbers: 'off',
  questionErrorLocation: 'bottom',
  pageNextText: { en: 'Next' },
  pagePrevText: { en: 'Previous' },
  allowCompleteSurveyAutomatic: false,

  completeText: { en: 'Add member' },
  pages: [
    {
      pageId: 'userDetails',
      name: 'userDetails',
      title: { en: 'Basic details' },
      elements: [
        {
          type: 'panel',
          name: 'userDetailsPanel',
          elements: [
            {
              type: 'text',
              name: 'firstName',
              isRequired: true,
              requiredErrorText: {
                en: 'First Name is required',
              },
              title: {
                en: 'First Name',
              },
              startWithNewLine: true,
              maxLength: 50,
              validators: [
                {
                  type: 'expression',
                  expression: 'isTrimmed({firstName},3)',
                  text: {
                    en: 'Please enter atleast 3 characters',
                  },
                },
              ],
            },
            {
              type: 'text',
              name: 'lastName',
              isRequired: true,
              requiredErrorText: {
                en: 'Last Name is required',
              },
              title: { en: 'Last Name' },
              startWithNewLine: false,
              maxLength: 50,
              validators: [
                {
                  type: 'expression',
                  expression: 'isTrimmed({lastName},3)',
                  text: {
                    en: 'Please enter atleast 3 characters',
                  },
                },
              ],
            },
            {
              type: 'text',
              name: 'email',
              isRequired: false,
              requiredErrorText: {
                en: 'Email is required',
              },
              title: { en: 'Email' },
              startWithNewLine: true,
              inputType: 'email',
            },
            {
              type: 'text',
              name: 'contactNo',
              title: { en: 'Contact No' },
              requiredErrorText: {
                en: 'Contact No is required.',
              },
              maxLength: 10,
              isRequired: false,
              validators: [
                {
                  type: 'regex',
                  text: {
                    en: 'Please enter a valid Contact No',
                  },
                  regex: '^[0-9]{3}[0-9]{3}[0-9]{4}$',
                },
              ],
              startWithNewLine: false,
            },
            {
              type: 'text',
              name: 'dob',
              isRequired: true,
              requiredErrorText: {
                en: 'Date of Birth is required',
              },
              title: { en: 'Date of Birth' },
              inputType: 'date',
              startWithNewLine: true,
              maxValueExpression: 'today()',
            },
            {
              type: 'dropdown',
              name: 'gender',
              isRequired: true,
              requiredErrorText: {
                en: 'Gender is required',
              },
              title: { en: 'Gender' },
              choices: [
                'Male',
                'Female',
                'Non-binary',
                'Transgender',
                'Not to disclose',
              ],
              startWithNewLine: false,
            },
          ],
        },
      ],
    },
  ],
  completedHtml: '',
};
