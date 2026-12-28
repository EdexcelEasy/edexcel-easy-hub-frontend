const WHATSAPP_NUMBER = "8801842900265";

const whatsAppLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/** Opens a WhatsApp chat with an enrolment message for the given course already written */
export const getCourseWhatsAppLink = (course: string) =>
  whatsAppLink(
    `Hi! I would like to buy the ${course} course. Could you please share the enrolment details and pricing?`,
  );

/** Opens a WhatsApp chat asking to join a subject's live classes */
export const getLiveClassWhatsAppLink = (level: string, subject: string) =>
  whatsAppLink(`Hi! I would like to join the ${level} ${subject} live classes. Could you please share the class times and fees?`);

/** Opens a WhatsApp chat with a general question started */
export const getGeneralWhatsAppLink = () => whatsAppLink("Hi! I have a question about Edexcel Easy.");
