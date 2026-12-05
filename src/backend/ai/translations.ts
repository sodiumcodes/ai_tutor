// Fixed backup texts in the other supported languages. English versions live next to the code that uses them.
import type { Language } from "@/shared/languages";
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

export const TRANSLATIONS: Record<Exclude<Language, "en">, Translation> = {
  fr: {
    hint1: "Bel essai ! Demande-toi quelle position Binary Search regarde en premier à partir de la première et de la dernière position, puis compare cette valeur avec le target.",
    hint2: "Tu avances bien ! Regarde ta première comparaison : quelle partie du array ne peut plus contenir le target, et comment ta limite doit-elle bouger ?",
    clarify: "Merci pour ta réponse ! Peux-tu expliquer les étapes que tu as suivies pour arriver à ce résultat ?",
    redirect: "Je ne peux pas aider pour cela, mais j'aimerais travailler le problème avec toi. Dis-moi comment tu raisonnes !",
    labelReason: {
      "Demonstrated Understanding": "Excellent ! Tu as donné une réponse correcte sans aucun indice.",
      Developing: "Très bien ! Tu es arrivé à la réponse correcte avec l'aide d'indices.",
      "Getting Started": "Bel effort ! Cette fois la solution a été nécessaire, et c'est normal quand on apprend.",
    },
    noAttempt: "Tu n'as envoyé aucune tentative, la compréhension n'a donc pas encore été montrée.",
    notComplete: "Tes tentatives ne montraient pas encore tout le déroulement de la recherche.",
    complete: "Ta réponse contenait les étapes principales de la recherche.",
    practiseStep: "Refais la recherche sur papier et note low, high et mid avant chaque comparaison.",
    extensionStep: "Essaie une recherche où le target est absent : [1, 4, 7, 10, 13] avec target 6, et explique quand elle s'arrête.",
  },
  de: {
    hint1: "Guter Versuch! Überlege, welche Position Binary Search anhand der ersten und letzten Position zuerst ansieht, und vergleiche den Wert dort mit dem target.",
    hint2: "Du machst Fortschritte! Sieh dir deinen ersten Vergleich an: Welcher Teil des array kann das target nicht mehr enthalten, und wie muss sich deine Grenze verschieben?",
    clarify: "Danke für deine Antwort! Kannst du die Schritte erklären, mit denen du zu diesem Ergebnis gekommen bist?",
    redirect: "Dabei kann ich nicht helfen, aber ich löse die Aufgabe gern mit dir. Erzähl mir, wie du vorgehst!",
    labelReason: {
      "Demonstrated Understanding": "Ausgezeichnet! Du hast ohne Hinweise richtig geantwortet.",
      Developing: "Sehr gut! Mit Hilfe von Hinweisen bist du zur richtigen Antwort gekommen.",
      "Getting Started": "Gute Mühe! Diesmal war die Lösung nötig, und das gehört zum Lernen dazu.",
    },
    noAttempt: "Du hast keinen Lösungsversuch geschickt, daher wurde noch kein Verständnis gezeigt.",
    notComplete: "Deine Versuche haben noch nicht den ganzen Ablauf der Suche gezeigt.",
    complete: "Deine Antwort enthielt die wichtigsten Schritte der Suche.",
    practiseStep: "Wiederhole die Suche auf Papier und notiere low, high und mid vor jedem Vergleich.",
    extensionStep: "Probiere eine Suche, bei der das target fehlt: [1, 4, 7, 10, 13] mit target 6, und erkläre, wann sie endet.",
  },
  bn: {
    hint1: "ভালো চেষ্টা! ভাবুন, প্রথম আর শেষ position থেকে Binary Search সবার আগে কোন position দেখে, তারপর সেখানকার মান target-এর সঙ্গে তুলনা করুন।",
    hint2: "দারুণ, চালিয়ে যান! আপনার প্রথম তুলনাটি দেখুন: array-র কোন অংশে আর target থাকতে পারে না, আর আপনার সীমা কীভাবে সরবে?",
    clarify: "জানানোর জন্য ধন্যবাদ! যে ধাপগুলো দিয়ে এই ফলাফলে পৌঁছালেন, সেগুলো বুঝিয়ে বলবেন?",
    redirect: "এ বিষয়ে আমি সাহায্য করতে পারছি না, তবে অনুশীলনের প্রশ্নটি আপনার সঙ্গে করতে ভালো লাগবে। আপনি কীভাবে ভাবছেন বলুন!",
    labelReason: {
      "Demonstrated Understanding": "অসাধারণ! কোনো hint ছাড়াই আপনি সঠিক উত্তর দিয়েছেন।",
      Developing: "খুব ভালো! hint-এর সাহায্যে আপনি সঠিক উত্তরে পৌঁছেছেন।",
      "Getting Started": "ভালো প্রচেষ্টা! এবার পুরো সমাধান লেগেছে, শেখার পথে এটা স্বাভাবিক।",
    },
    noAttempt: "আপনি কোনো উত্তরের চেষ্টা পাঠাননি, তাই বোঝাপড়া এখনও দেখা যায়নি।",
    notComplete: "আপনার চেষ্টাগুলোতে খোঁজার সম্পূর্ণ ধাপ এখনও দেখা যায়নি।",
    complete: "আপনার উত্তরে খোঁজার প্রধান ধাপগুলো ছিল।",
    practiseStep: "কাগজে আবার খোঁজটি করুন এবং প্রতিটি তুলনার আগে low, high ও mid লিখুন।",
    extensionStep: "এমন খোঁজ চেষ্টা করুন যেখানে target নেই: [1, 4, 7, 10, 13]-এ target 6, এবং বলুন খোঁজ কখন থামে।",
  },
  ta: {
    hint1: "நல்ல முயற்சி! முதல் மற்றும் கடைசி position-ஐ வைத்து Binary Search முதலில் எந்த position-ஐப் பார்க்கும் என்று யோசித்து, அங்குள்ள மதிப்பை target உடன் ஒப்பிடுங்கள்.",
    hint2: "நன்றாகச் செய்கிறீர்கள்! உங்கள் முதல் ஒப்பீட்டைப் பாருங்கள்: array-யின் எந்தப் பகுதியில் இனி target இருக்க முடியாது, உங்கள் எல்லை எப்படி நகர வேண்டும்?",
    clarify: "பகிர்ந்ததற்கு நன்றி! இந்த முடிவுக்கு வந்த படிகளை விளக்க முடியுமா?",
    redirect: "அதில் என்னால் உதவ முடியாது, ஆனால் பயிற்சிக் கேள்வியை உங்களுடன் செய்ய விரும்புகிறேன். நீங்கள் எப்படி யோசிக்கிறீர்கள் என்று சொல்லுங்கள்!",
    labelReason: {
      "Demonstrated Understanding": "அருமை! எந்த hint-ம் இல்லாமல் சரியான பதில் தந்தீர்கள்.",
      Developing: "மிக நன்று! hint உதவியுடன் சரியான பதிலை அடைந்தீர்கள்.",
      "Getting Started": "நல்ல முயற்சி! இந்த முறை முழுத் தீர்வு தேவைப்பட்டது, இது கற்றலில் இயல்பானது.",
    },
    noAttempt: "நீங்கள் எந்த முயற்சியும் அனுப்பவில்லை, எனவே புரிதல் இன்னும் காட்டப்படவில்லை.",
    notComplete: "உங்கள் முயற்சிகளில் தேடலின் முழுப் படிகள் இன்னும் தெரியவில்லை.",
    complete: "உங்கள் பதிலில் தேடலின் முக்கியப் படிகள் இருந்தன.",
    practiseStep: "தேடலைத் தாளில் மீண்டும் செய்து, ஒவ்வொரு ஒப்பீட்டுக்கும் முன் low, high, mid எழுதுங்கள்.",
    extensionStep: "target இல்லாத தேடலை முயலுங்கள்: [1, 4, 7, 10, 13]-ல் target 6, தேடல் எப்போது நிற்கிறது என்று விளக்குங்கள்.",
  },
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
