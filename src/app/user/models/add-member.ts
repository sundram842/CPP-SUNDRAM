export class MemberDetail {
  firstName!: string;

  lastName!: string;

  email?: string;

  mobile!: string;

  dob?: string;

  gender?: string;

  referralCode?: string;

  static bindFormData(formData: any): MemberDetail {
    const memberDetail = new MemberDetail();
    memberDetail.firstName = formData.firstName;
    memberDetail.lastName = formData.lastName;
    memberDetail.email = formData.email;
    memberDetail.mobile = formData.contactNo;
    memberDetail.dob = formData.dob;
    if (formData.gender) {
      memberDetail.gender = formData.gender.toLowerCase();
    }
    memberDetail.referralCode = formData.referralCode;
    return memberDetail;
  }
}

interface Relation {
  [key: string]: string;
}

export class EnrollDetail {
  medicalAllergies?: string;

  medicalHistory?: string;

  emergencyContacts!: string[];

  guardians!: string[];

  relations!: Relation;

  static bindFormData(formData: any): EnrollDetail {
    const memberDetail = new EnrollDetail();
    memberDetail.medicalAllergies = formData.medicalAllergies ?? '';
    memberDetail.medicalHistory = formData.medicalHistory ?? '';
    const guardians = [];
    const relations: Relation = {};
    guardians.push(formData.guardian1, formData.guardian2);
    const emergencyContacts = [];
    emergencyContacts.push(formData.emergencyContact);
    memberDetail.emergencyContacts = emergencyContacts;
    memberDetail.guardians = guardians;
    relations[formData.guardian1] = formData.relation1;
    relations[formData.guardian2] = formData.relation2;
    memberDetail.relations = relations;
    return memberDetail;
  }
}
