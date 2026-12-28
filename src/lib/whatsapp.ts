const WHATSAPP_NUMBER = "8801842900265";

/** Opens a WhatsApp chat with an enrolment message for the given course already written */
export const getCourseWhatsAppLink = (course: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi! I would like to buy the ${course} course. Could you please share the enrolment details and pricing?`,
  )}`;
