export const WHATSAPP_NUMBER = '919866624735';
export const PHONE_NUMBER = '+91 98666 24735';
export const EMAIL_ADDRESS = 'shopnexhyd@gmail.com';

export function getWhatsAppUrl(options: {
  context?: 'general' | 'area' | 'support' | 'franchise';
  lang?: 'en' | 'te';
  area?: string;
  ref?: string;
  city?: string;
  customText?: string;
}): string {
  const { context = 'general', lang = 'en', area = '', ref = '', city = '', customText } = options;

  let message = '';
  if (customText) {
    message = customText;
  } else if (context === 'area') {
    if (lang === 'te') {
      message = `నమస్కారం ShopNex, ${area || 'హైదరాబాద్'}లో డెలివరీ ఉద్యోగానికి దరఖాస్తు చేయాలనుకుంటున్నాను.`;
    } else {
      message = `Hi ShopNex, I want to apply for a delivery job in ${area || 'Hyderabad'}.`;
    }
  } else if (context === 'support') {
    if (lang === 'te') {
      message = `నమస్కారం ShopNex, నా దరఖాస్తు ${ref || ''} గురించి సహాయం కావాలి.`;
    } else {
      message = `Hi ShopNex, I need help with my application ${ref || ''}.`;
    }
  } else if (context === 'franchise') {
    if (lang === 'te') {
      message = `నమస్కారం ShopNex, ${city || 'హైదరాబాద్'}లో ఫ్రాంచైజ్ పట్ల ఆసక్తి ఉంది.`;
    } else {
      message = `Hi ShopNex, I'm interested in a franchise in ${city || 'Hyderabad'}.`;
    }
  } else {
    if (lang === 'te') {
      message = 'నమస్కారం ShopNex, నాకు ఒక సందేహం ఉంది.';
    } else {
      message = 'Hi ShopNex, I have a question.';
    }
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
