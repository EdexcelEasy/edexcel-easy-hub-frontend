// Who students contact for each subject. Used by the footer, the Contact page and the text written for search engines.

export interface TeacherContact {
  name: string;
  /** Every subject this teacher answers for, as shown to students */
  subjects: string;
  email: string;
  /** WhatsApp number with the country code and no + */
  number: string;
  displayNumber: string;
}

export const teacherContacts: TeacherContact[] = [
  {
    name: "Mohima Ahmed",
    subjects: "Physics, Biology, Human Biology and all Maths",
    email: "mohimaahmed01@gmail.com",
    number: "8801842900265",
    displayNumber: "+880 1842 900265",
  },
  {
    name: "Mrimmoaee Ahmed",
    subjects: "IT, ICT, Computer Science and Chemistry",
    email: "mrimmoaeeahmed@gmail.com",
    number: "8801953303300",
    displayNumber: "+880 1953 303300",
  },
];
