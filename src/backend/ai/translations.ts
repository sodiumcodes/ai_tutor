// Fixed backup texts in the other supported languages. English versions live next to the code that uses them.
import type { Label } from "@/shared/types";

export type Translation = {
  hint1: string;
  hint2: string;
  clarify: string;
  redirect: string;
  labelReason: Record<Label, string>;
  noAttempt: string;
  notComplete: string;
  complete: string;
  practiseStep: string;
  extensionStep: string;
};

export const TRANSLATIONS: Record<"hi" | "es", Translation> = {
  hi: {
    hint1: "अच्छी कोशिश! सोचिए कि पहले और आख़िरी position से Binary Search सबसे पहले कौन सी position देखता है, फिर वहाँ की value को target से मिलाइए।",
    hint2: "बढ़िया, जारी रखिए! अपनी पहली तुलना देखिए: array का कौन सा हिस्सा अब target नहीं रख सकता, और आपकी सीमा कैसे बदलेगी?",
    clarify: "बताने के लिए धन्यवाद! क्या आप वे steps समझा सकते हैं जिनसे आप इस नतीजे तक पहुँचे?",
    redirect: "मैं इसमें मदद नहीं कर सकता, पर अभ्यास प्रश्न पर आपके साथ काम करना अच्छा लगेगा। अपनी सोच बताइए!",
    labelReason: {
      "Demonstrated Understanding": "शानदार! आपने बिना किसी hint के सही उत्तर दिया।",
      Developing: "बहुत बढ़िया! आपने hint की मदद से सही उत्तर तक पहुँच बनाई।",
      "Getting Started": "अच्छी कोशिश! इस बार पूरे हल की ज़रूरत पड़ी, और यह सीखने का सामान्य हिस्सा है।",
    },
    noAttempt: "आपने कोई प्रयास नहीं भेजा, इसलिए अभी समझ दिखाई नहीं दी।",
    notComplete: "आपके प्रयासों में खोज के पूरे steps अभी नहीं दिखे।",
    complete: "आपके उत्तर में खोज के सभी ज़रूरी steps थे।",
    practiseStep: "यही खोज कागज़ पर दोबारा कीजिए और हर तुलना से पहले low, high और mid लिखिए।",
    extensionStep: "ऐसी खोज आज़माइए जहाँ target मौजूद न हो: [1, 4, 7, 10, 13] में target 6, और बताइए कि खोज कब रुकती है।",
  },
  es: {
    hint1: "¡Buen intento! Piensa qué posición mira primero Binary Search usando la primera y la última posición, y compara ese valor con el target.",
    hint2: "¡Vas bien! Mira tu primera comparación: ¿qué parte del array ya no puede contener el target y cómo debe moverse tu límite?",
    clarify: "¡Gracias por compartirlo! ¿Puedes explicar los pasos que seguiste para llegar a ese resultado?",
    redirect: "Con eso no puedo ayudar, pero me encantaría resolver el problema contigo. ¡Cuéntame cómo lo estás pensando!",
    labelReason: {
      "Demonstrated Understanding": "¡Excelente! Diste una respuesta correcta sin necesitar pistas.",
      Developing: "¡Muy bien! Llegaste a la respuesta correcta con ayuda de pistas.",
      "Getting Started": "¡Buen esfuerzo! Esta vez hizo falta la solución, y es parte normal de aprender.",
    },
    noAttempt: "No enviaste ningún intento, así que todavía no se mostró comprensión.",
    notComplete: "Tus intentos aún no mostraron el recorrido completo de la búsqueda.",
    complete: "Tu respuesta incluyó los pasos principales de la búsqueda.",
    practiseStep: "Repite la búsqueda en papel y escribe low, high y mid antes de cada comparación.",
    extensionStep: "Prueba una búsqueda donde el target no está: [1, 4, 7, 10, 13] con target 6, y explica cuándo se detiene.",
  },
};
