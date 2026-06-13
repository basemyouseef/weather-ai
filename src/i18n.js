import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// the translations
// (tip move them in a JSON file and import them,
// or even better, manage them separated from your code: https://react.i18next.com/guides/multiple-translation-files)
const resources = {

  ar: {
    translation: {
  "Banī Mazār": "بني مزار",
  "Maghagha": "مغاغة",
  "Minya": "المنيا",
  "Cairo": "القاهرة",
  "Giza": "الجيزة",
  "Asyut": "أسيوط",
  "Alexandria": "الإسكندرية",
  "Beni Suef": "بني سويف",
  "Fayoum": "الفيوم",
  "Sohag": "سوهاج",
  "Qena": "قنا",
  "Luxor": "الأقصر",
  "Hurghada": "الغردقة",
  "Sharm El Sheikh": "شرم الشيخ",
  "Port Said": "بورسعيد",
  "Ismailia": "الإسماعيلية",
  "Suez": "السويس",


      "Min":"الصغري",
      "Max":"الكبري",
      
  "clear sky": "سماء صافية",
  "few clouds": "غيوم قليلة",
  "scattered clouds": "غيوم متفرقة",
  "broken clouds": "غيوم متكسرة",
  "overcast clouds": "غيوم كثيفة",

  "light rain": "مطر خفيف",
  "moderate rain": "مطر متوسط",
  "heavy intensity rain": "مطر غزير",
  "shower rain": "زخات مطر",
  "heavy shower rain": "زخات مطر غزيرة",

  "light snow": "ثلج خفيف",
  "snow": "ثلج",
  "heavy snow": "ثلج كثيف",

  "mist": "ضباب",
  "haze": "شبورة/غبار",
  "fog": "ضباب كثيف",
  "dust": "غبار",
  "sand": "رمال",

  "thunderstorm": "عاصفة رعدية",
  "heavy thunderstorm": "عاصفة رعدية قوية",
  "tornado": "إعصار"

    }
  },
  fr: {
    translation: {
      "Welcome to React": "Bienvenue à React et react-i18next"
    }
  }
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: "en", // language to use, more information here: https://www.i18next.com/overview/configuration-options#languages-namespaces-resources
    // you can use the i18n.changeLanguage function to change the language manually: https://www.i18next.com/overview/api#changelanguage
    // if you're using a language detector, do not define the lng option

    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

  export default i18n;