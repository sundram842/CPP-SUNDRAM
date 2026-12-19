export const surveyJson = {
  //     "showQuestionNumbers": "off",
  //   "questionErrorLocation": "bottom",
  //   pageNextText: "Next",
  //   pagePrevText: "Previous",
  //   completeText: "Submit",
  //   // firstPageIsStarted: true,
  //   "pages": [
  //       {
  //           title: "We want to know more about you!",
  //           elements: [
  //               {
  //                   type: "panel",
  //                   name: "",
  //                   elements: [
  //                       {
  //                           type: "text",
  //                           name: "First Name",
  //                           label: "First Name",
  //                           isRequired: true,
  //                           title: "First Name"
  //                       },
  //                       {
  //                           type: "text",
  //                           name: "Last Name",
  //                           startWithNewLine: false,
  //                           title: "Last Name",
  //                           label: "Last Name",
  //                           isRequired: false,
  //                       },
  //                       {
  //                           "type": "text",
  //                           "name": "phone",
  //                           "startWithNewLine": true,
  //                           "title": "Contact No",
  //                           "label": "Contact No",
  //                           "titleLocation": "top",
  //                           "validators": [
  //                               {
  //                                   "type": "regex",
  //                                   "text": "Phone number must be in the following format: +0 (000) 000-00-00",
  //                                   "regex": "\\+[0-9]{1} \\([0-9]{3}\\) [0-9]{3}-[0-9]{2}-[0-9]{2}"
  //                               }
  //                           ],
  //                           "inputType": "tel",
  //                           "placeholder": "+0 (000) 000-00-00"
  //                       },
  //                       {
  //                           "type": "dropdown",
  //                           "name": "country",
  //                           "startWithNewLine": true,
  //                           "title": "How did you hear about us",
  //                           "titleLocation": "top",
  //                           "choicesByUrl": {
  //                               "url": "https://surveyjs.io/api/CountriesExample"
  //                           }
  //                       },
  //                       {
  //                           "type": "text",
  //                           "name": "source",
  //                           "label": "Please enter the source",
  //                           "isRequired": false,
  //                           "startWithNewLine": true,
  //                           "title": "Please enter the source",

  //                       },
  //                       {
  //                           type: "checkbox",
  //                           name: "",
  //                           title: "",
  //                           "startWithNewLine": true,
  //                           choices: [
  //                               "By checking this box, you agree to Rudra dance academy's terms and conditions, consent and privacy policy to receiving mobile notifications.",
  //                               "I agree that I'm older than 13",
  //                           ],
  //                       },

  //                   ],

  //               }
  //           ],
  //       },

  //       {
  //           title: "Are you the student?",
  //                  elements: [
  //               {
  //                   "type": "radiogroup",
  //                   "name": "",
  //                   choices: ["Yes","No"],
  //                   isRequired: false,
  //                 },

  //           ]
  //       },

  //       {
  //           title: "How are you related to the student?",
  //               elements: [{
  //               type: "radiogroup",
  //               name: "",
  //               choices: ["Mother", "Father", "Brother", "Sister", "Friend", "cousine", "Guardian"],
  //               isRequired: false,
  //           }]
  //       },

  //       {
  //           title: "Guard this with a strong password.",
  //           elements: [{
  //               "type": "panel",
  //               elements: [

  //                   {
  //                       "name": "password",
  //                       "type": "text",
  //                       "title": "Password",
  //                       "inputType": "password",
  //                       "isRequired": false,
  //                       "autocomplete": "password",
  //                       "startWithNewLine": true,
  //                       "validators": [{
  //                           "type": "text",
  //                           "minLength": 8,
  //                           "text": "Your password must be at least 8 characters long."
  //                       }]
  //                   },
  //                   {
  //                       "name": "password",
  //                       "type": "text",
  //                       "title": "Re-enter Password",
  //                       "inputType": "password",
  //                       "isRequired": false,
  //                       "autocomplete": "password",
  //                       "startWithNewLine": true,
  //                       "validators": [{
  //                           "type": "text",
  //                           "minLength": 8,
  //                           "text": "Your password must be at least 8 characters long."
  //                       }]
  //                   },
  //               ],

  //           },

  //           ],
  //       },

  //       {
  //           title:"Address in, experience amplified.",
  //           elements:[{
  //               "type": "panel",
  //               title:"Please fill your address details.",
  //               "elements":[ {
  //                   "type": "comment",
  //                   "name": "suggestions-auto-grow",
  //                   "title": "Address/Street",
  //                   "rows": 2,
  //                   "autoGrow": true,
  //                   "allowResize": false
  //                 },
  //                 {
  //                   "type": "comment",
  //                   "name": "suggestions-auto-grow",
  //                   "title": "Apt/Suite/Floor (optional)",
  //                   "rows": 2,
  //                   "autoGrow": true,
  //                   "allowResize": false
  //                 },
  //                 {
  //                   "type": "text",
  //                   "name": "city",
  //                   "title": "City/Town"
  //                 },
  //                 {
  //                   "type": "dropdown",
  //                   "name": "State",
  //                   "startWithNewLine":false,
  //                   "title": "State",
  //                   "choicesByUrl": {
  //                       "url": "https://surveyjs.io/api/CountriesExample"
  //                   }
  //               },

  //             {
  //                   "type": "text",
  //                   "name": "zip",
  //                   "startWithNewLine": false,
  //                   "title": "Zip code",
  //                   "inputType": "number",
  //                   "validators": [{
  //                     "type": "numeric"
  //                   }]
  //                 },

  //               ]
  //           }]
  //       },
  //       {
  //           title:"Let's talk more about the student!",
  //           elements:[{
  //               "type": "panel",
  //               title:"Please fill in the student details",
  //               elements:[ {
  //                   "type": "text",
  //                   "name": "First Name",
  //                   "label": "First Name",
  //                   "isRequired": false,
  //                   "title": "First Name"
  //               },
  //               {
  //                   "type": "text",
  //                   "name": "Last Name",
  //                   "startWithNewLine": false,
  //                   "title": "Last Name",
  //                   "label": "Last Name",
  //                   "isRequired": false,
  //               },
  //               {
  //                   "type": "text",
  //                   "name": "birthdate",
  //                   "title": "Date of birth",
  //                   "inputType": "date",
  //                   "startWithNewLine": true,
  //                   // "isRequired": true
  //                 },
  //                 {
  //                   "type": "dropdown",
  //                   "name": "gender",
  //                   "title": "Gender",
  //                   "startWithNewLine": false,
  //                   "choices": [{
  //                     "value": "male",
  //                     "text": "Male"
  //                   }, {
  //                     "value": "female",
  //                     "text": "Female"
  //                   }, {
  //                     "value": "transgender",
  //                     "text": "Transgender"
  //                   },]
  //                 },
  //           ]
  //           }]
  //       },
  //       {
  //           title:"Medical Details",
  //           elements:[{
  //               "type": "panel",
  //               title:"Please fill in the details",
  //               elements:[ {
  //                   "type": "comment",
  //                   "name": "suggestions-auto-grow",
  //                   "title": "Any allergies",
  //                   "rows": 2,
  //                   "autoGrow": true,
  //                   "allowResize": false
  //                 },
  //                 {
  //                   "type": "comment",
  //                   "name": "suggestions-auto-grow",
  //                   "title": "Medical history",
  //                   placeholder:"Mention if any injuries/health conditions",
  //                   "rows": 2,
  //                   "autoGrow": true,
  //                   "allowResize": false
  //                 },
  //                 {
  //                   type: "checkbox",
  //                   name: "",
  //                   title: "",
  //                   "startWithNewLine": true,
  //                   choices: [
  //                       "By checking this box, I authorize and give my consent to be transported for immediate medical attention in the event of a medical emergency.",
  //                   ],
  //               },

  //           ]
  //           }]
  //       }
  //   ],
  //       "completedHtml": "",
  //     // "widthMode": "static",
  //   // "width": "800px"

  showQuestionNumbers: 'off',
  questionErrorLocation: 'bottom',
  pageNextText: 'Next',
  pagePrevText: 'Previous',
  completeText: 'Submit',
  allowCompleteSurveyAutomatic: false,
  pages: [
    {
      pageId: 'extraInformation',
      title: 'Extra Information',
      elements: [
        {
          type: 'panel',
          name: '',
          elements: [
            {
              type: 'dropdown',
              name: 'howDidYouHear',
              startWithNewLine: true,
              title: 'How did you hear about us',
              titleLocation: 'top',
              choices: ['Facebook', 'Twitter', 'Instagram'],
              hasOther: true,
              otherText: 'Please enter the source',
            },
            {
              type: 'checkbox',
              name: 'Agreements',
              title: '',
              startWithNewLine: true,
              choices: [
                "By checking this box, you agree to Rudra dance academy's terms and conditions, consent and privacy policy to receiving mobile notifications.",
                "I agree that I'm older than 13",
              ],
            },
          ],
        },
      ],
    },
    {
      pageId: 'Address',
      title: 'Address in, experience amplified.',
      elements: [
        {
          type: 'panel',
          title: 'Please fill your address details.',
          elements: [
            {
              type: 'comment',
              name: 'suggestions-auto-grow',
              title: 'Address/Street',
              rows: 2,
              autoGrow: true,
              allowResize: false,
            },
            {
              type: 'comment',
              name: 'suggestions-auto-grow',
              title: 'Apt/Suite/Floor (optional)',
              rows: 2,
              autoGrow: true,
              allowResize: false,
            },
            {
              type: 'text',
              name: 'email',
              title: 'Enter email',
              // "rows": 2,
              // "autoGrow": true,
              allowResize: false,
            },
            {
              type: 'text',
              name: 'password',
              title: 'Enter Password',
              // "rows": 2,
              // "autoGrow": true,
              allowResize: false,
            },
            {
              type: 'text',
              name: 'city',
              title: 'City/Town',
            },
            {
              type: 'dropdown',
              name: 'State',
              startWithNewLine: false,
              title: 'State',
              choicesByUrl: {
                url: 'https://surveyjs.io/api/CountriesExample',
              },
            },
            {
              type: 'text',
              name: 'zip',
              startWithNewLine: false,
              title: 'Zip code',
              inputType: 'number',
              validators: [
                {
                  type: 'numeric',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      pageId: 'MedicalDetails',
      title: 'Medical Details',
      elements: [
        {
          type: 'panel',
          title: 'Please fill in the details',
          elements: [
            {
              type: 'comment',
              name: 'suggestions-auto-grow',
              title: 'Any allergies',
              rows: 2,
              autoGrow: true,
              allowResize: false,
            },
            {
              type: 'comment',
              name: 'suggestions-auto-grow',
              title: 'Medical history',
              placeholder: 'Mention if any injuries/health conditions',
              rows: 2,
              autoGrow: true,
              allowResize: false,
            },
            {
              type: 'checkbox',
              name: '',
              title: '',
              startWithNewLine: true,
              choices: [
                'By checking this box, I authorize and give my consent to be transported for immediate medical attention in the event of a medical emergency.',
              ],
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
  pageNextText: 'Next',
  pagePrevText: 'Previous',
  completeText: 'Submit',
  pages: [
    {
      pageId: 'extraInformation',
      title: 'Extra Information',
      elements: [
        {
          type: 'panel',
          name: '',
          elements: [
            {
              type: 'dropdown',
              name: 'howDidYouHear',
              startWithNewLine: true,
              title: 'How did you hear about us',
              titleLocation: 'top',
              choices: ['Facebook', 'Twitter', 'Instagram'],
              hasOther: true,
              otherText: 'Please enter the source',
            },
            {
              type: 'checkbox',
              name: 'Agreements',
              title: '',
              startWithNewLine: true,
              choices: [
                "By checking this box, you agree to Rudra dance academy's terms and conditions, consent and privacy policy to receiving mobile notifications.",
                "I agree that I'm older than 13",
              ],
            },
          ],
        },
      ],
    },
    {
      pageId: 'Address',
      title: 'Address in, experience amplified.',
      elements: [
        {
          type: 'panel',
          title: 'Please fill your address details.',
          elements: [
            {
              type: 'comment',
              name: 'suggestions-auto-grow',
              title: 'Address/Street',
              rows: 2,
              autoGrow: true,
              allowResize: false,
            },
            {
              type: 'comment',
              name: 'suggestions-auto-grow',
              title: 'Apt/Suite/Floor (optional)',
              rows: 2,
              autoGrow: true,
              allowResize: false,
            },
            {
              type: 'text',
              name: 'city',
              title: 'City/Town',
            },
            {
              type: 'dropdown',
              name: 'State',
              startWithNewLine: false,
              title: 'State',
              choicesByUrl: {
                url: 'https://surveyjs.io/api/CountriesExample',
              },
            },
            {
              type: 'text',
              name: 'zip',
              startWithNewLine: false,
              title: 'Zip code',
              inputType: 'number',
              validators: [
                {
                  type: 'numeric',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      pageId: 'MedicalDetails',
      title: 'Medical Details',
      elements: [
        {
          type: 'panel',
          title: 'Please fill in the details',
          elements: [
            {
              type: 'comment',
              name: 'suggestions-auto-grow',
              title: 'Any allergies',
              rows: 2,
              autoGrow: true,
              allowResize: false,
            },
            {
              type: 'comment',
              name: 'suggestions-auto-grow',
              title: 'Medical history',
              placeholder: 'Mention if any injuries/health conditions',
              rows: 2,
              autoGrow: true,
              allowResize: false,
            },
            {
              type: 'checkbox',
              name: '',
              title: '',
              startWithNewLine: true,
              choices: [
                'By checking this box, I authorize and give my consent to be transported for immediate medical attention in the event of a medical emergency.',
              ],
            },
          ],
        },
      ],
    },
  ],
  completedHtml: '',
};
