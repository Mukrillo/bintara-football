// utils/whatsapp.js — PT. Bintara Football Indonesia

/**
 * Generate a WhatsApp click-to-chat URL
 * @param {string} phoneNumber - Phone number with country code, no + or spaces (e.g. 6281234567890)
 * @param {string} message - Pre-filled message text
 * @returns {string} WhatsApp URL
 */
export const getWhatsAppUrl = (phoneNumber, message = '') => {
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`
}

export default getWhatsAppUrl
