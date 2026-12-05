// The languages a learner can choose, with the tutor's welcome message in each.

export const LANGUAGES = {
  en: {
    name: "English",
    promptName: "English",
    suggestions: ["How do I solve this?","Where do I start?"],
    welcome:
      "Hi there, welcome! I'm your Binary Search tutor. Take a look at the practice problem and explain how you would find the target. There's no pressure to be perfect, and you can ask for help if you're not sure where to start.",
  },
  hi: {
    name: "हिन्दी",
    promptName: "Hindi (Devanagari script)",
    suggestions: ["इसे कैसे हल करूँ?","शुरुआत कहाँ से करूँ?"],
    welcome:
      "नमस्ते, आपका स्वागत है! मैं आपका Binary Search ट्यूटर हूँ। अभ्यास प्रश्न देखिए और समझाइए कि आप target को कैसे ढूँढेंगे। सब कुछ सही होना ज़रूरी नहीं है, और अगर समझ न आए कि कहाँ से शुरू करें तो मदद माँग सकते हैं।",
  },
  es: {
    name: "Español",
    promptName: "Spanish",
    suggestions: ["¿Cómo resuelvo esto?","¿Por dónde empiezo?"],
    welcome:
      "¡Hola, te damos la bienvenida! Soy tu tutor de Binary Search. Mira el problema y explica cómo encontrarías el target. No hace falta que sea perfecto, y puedes pedir ayuda si no sabes por dónde empezar.",
  },
  fr: {
    name: "Français",
    promptName: "French",
    suggestions: ["Comment résoudre ce problème ?","Par où commencer ?"],
    welcome:
      "Bonjour et bienvenue ! Je suis ton tuteur de Binary Search. Regarde le problème et explique comment tu trouverais le target. Pas besoin d'être parfait, et tu peux demander de l'aide si tu ne sais pas par où commencer.",
  },
  de: {
    name: "Deutsch",
    promptName: "German",
    suggestions: ["Wie löse ich das?","Wo fange ich an?"],
    welcome:
      "Hallo und willkommen! Ich bin dein Tutor für Binary Search. Sieh dir die Aufgabe an und erkläre, wie du das target finden würdest. Es muss nicht perfekt sein, und du kannst um Hilfe bitten, wenn du nicht weißt, wo du anfangen sollst.",
  },
  bn: {
    name: "বাংলা",
    promptName: "Bengali",
    suggestions: ["এটা কীভাবে সমাধান করব?","কোথা থেকে শুরু করব?"],
    welcome:
      "নমস্কার, স্বাগতম! আমি আপনার Binary Search টিউটর। অনুশীলনের প্রশ্নটি দেখুন এবং বুঝিয়ে বলুন আপনি কীভাবে target খুঁজবেন। সব ঠিক হতে হবে এমন নয়, কোথা থেকে শুরু করবেন বুঝতে না পারলে সাহায্য চাইতে পারেন।",
  },
  ta: {
    name: "தமிழ்",
    promptName: "Tamil",
    suggestions: ["இதை எப்படித் தீர்ப்பது?","எங்கிருந்து தொடங்குவது?"],
    welcome:
      "வணக்கம், வரவேற்கிறோம்! நான் உங்கள் Binary Search ஆசிரியர். பயிற்சிக் கேள்வியைப் பார்த்து, target-ஐ எப்படிக் கண்டுபிடிப்பீர்கள் என்று விளக்குங்கள். எல்லாம் சரியாக இருக்க வேண்டியதில்லை, எங்கே தொடங்குவது என்று தெரியாவிட்டால் உதவி கேட்கலாம்.",
  },
} as const;

export type Language = keyof typeof LANGUAGES;

export const LANGUAGE_CODES = ["en", "hi", "es", "fr", "de", "bn", "ta"] as const;
