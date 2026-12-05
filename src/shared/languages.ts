// The languages a learner can choose, with the tutor's welcome message in each.

export const LANGUAGES = {
  en: {
    name: "English",
    promptName: "English",
    welcome:
      "Hi there, welcome! I'm your Binary Search tutor. Take a look at the practice problem and explain how you would find the target. There's no pressure to be perfect, and you can ask for help if you're not sure where to start.",
  },
  hi: {
    name: "हिन्दी",
    promptName: "Hindi (Devanagari script)",
    welcome:
      "नमस्ते, आपका स्वागत है! मैं आपका Binary Search ट्यूटर हूँ। अभ्यास प्रश्न देखिए और समझाइए कि आप target को कैसे ढूँढेंगे। सब कुछ सही होना ज़रूरी नहीं है, और अगर समझ न आए कि कहाँ से शुरू करें तो मदद माँग सकते हैं।",
  },
  es: {
    name: "Español",
    promptName: "Spanish",
    welcome:
      "¡Hola, te damos la bienvenida! Soy tu tutor de Binary Search. Mira el problema y explica cómo encontrarías el target. No hace falta que sea perfecto, y puedes pedir ayuda si no sabes por dónde empezar.",
  },
} as const;

export type Language = keyof typeof LANGUAGES;

export const LANGUAGE_CODES = ["en", "hi", "es"] as const;
