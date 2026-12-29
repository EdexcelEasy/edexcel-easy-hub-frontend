const WHATSAPP_NUMBER = "8801842900265";

const whatsAppLink = (message: string, number = WHATSAPP_NUMBER) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

/** Opens a WhatsApp chat with an enrolment message for the given course already written */
export const getCourseWhatsAppLink = (course: string) =>
  whatsAppLink(
    `Hi! I would like to buy the ${course} course. Could you please share the enrolment details and pricing?`,
  );

/** Opens a WhatsApp chat asking about year-wise booklets */
export const getYearWiseBookletWhatsAppLink = () =>
  whatsAppLink("Hi! I am interested in the year-wise booklets. My subject is ");

/** Opens a WhatsApp chat asking to join a subject's live classes, with that subject's teacher if a number is given */
export const getLiveClassWhatsAppLink = (level: string, subject: string, number?: string) =>
  whatsAppLink(
    `Hi! I would like to join the ${level} ${subject} live classes. Could you please share the class times and fees?`,
    number,
  );

/** Opens a WhatsApp chat asking for a trial class in a live subject, with that subject's teacher if a number is given */
export const getTrialClassWhatsAppLink = (level: string, subject: string, number?: string) =>
  whatsAppLink(
    `Hi! I would like to book a trial class for ${level} ${subject}. Could you please tell me when it can be?`,
    number,
  );

/** Opens a WhatsApp chat with one teacher, greeting them by first name. The number has the country code and no +. */
export const getTeacherWhatsAppLink = (number: string, name: string) =>
  whatsAppLink(`Hi ${name.split(" ")[0]}! I have a question about Edexcel Easy.`, number);

/** Opens a WhatsApp chat asking to hear when a recorded course that is not ready yet comes out */
export const getComingSoonWhatsAppLink = (course: string) =>
  whatsAppLink(`Hi! Please tell me when the recorded ${course} course is ready.`);
