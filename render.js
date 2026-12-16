
const darkModeBtn = document.getElementById("darkModeBtn");
const modeIcon = document.getElementById("modeIcon");
const modeText = document.getElementById("modeText");

darkModeBtn.addEventListener("click", function () {

    document.documentElement.classList.toggle("dark");

    if (document.documentElement.classList.contains("dark")) {

        modeIcon.textContent = "☀️";
        modeText.textContent = "Light Mode";

    } else {

        modeIcon.textContent = "🌙";
        modeText.textContent = "Dark Mode";

    }

});






const translations = {
    "دمنهور – عيادات تالا التخصصية – شارع عبد السلام الشاذلي – أبراج ساج بلازا – الدور الأول – أمام النادي الاجتماعي – أعلى بنك مصر – أمام مدخل فتح الله الجديد":
    "Damanhur – Tala Specialized Clinics – Abdel Salam El Shazly Street – Saj Plaza Towers – First Floor – In front of the Social Club – Above Banque Misr – Near the new Fathalla entrance",

    "عيادات تالا التخصصية": "Tala Specialized Clinics",
    "- دمنهور -": "- Damanhur -",
    "الرئيسية": "Home",
    "التخصصات": "Specialties",
    "الأطباء": "Doctors",
    "المعمل": "Laboratory",
    "الحجوزات": "Booking",
    "اتصل بنا": "Contact Us",
    "رقم الهاتف:": "Phone Number:",

    "رعايتك الصحية في مكان واحد في دمنهور":
    "Your Healthcare in One Place in Damanhur",

    "عيادات متخصصة ومعمل تحاليل متكامل لخدمتك في دمنهور بأعلى معايير الجودة والرعاية الطبية بأيدي نخبة من الأطباء والاستشاريين.":
    "Specialized clinics and a complete laboratory serving you in Damanhur with high standards of quality and medical care provided by experienced doctors and consultants.",

    "احجز موعدك على واتساب": "Book Your Appointment on WhatsApp",
    "☎ اتصل بنا": "☎ Call Us",
    "◷ حجز سريع": "◷ Quick Booking",
    "✓ نظافة وتعقيم كامل": "✓ Full Hygiene and Sterilization",
    "▣ أجهزة حديثة": "▣ Modern Equipment",

    "تخصصاتنا": "Our Specialties",
    "الجراحة العامة والمناظير": "General Surgery and Endoscopy",
    "عمليات جراحية آمنة باستخدام أحدث تقنيات المناظير للتشخيص والعلاج.":
    "Safe surgical procedures using modern endoscopic techniques for diagnosis and treatment.",

    "معمل التحاليل": "Medical Laboratory",
    "معمل تحاليل متكامل - تحاليل دم ووظائف وهرمونات وبكتيريا وميكروبيولوجي بنتائج دقيقة وسريعة.":
    "A complete laboratory offering blood tests, function tests, hormones, bacteria and microbiology tests with accurate and fast results.",

    "باقي التخصصات": "Other Specialties",
    "باطنة، أطفال، نساء وتوليد، عظام، جلدية، قلب وأوعية دموية وغيرها.":
    "Internal Medicine, Pediatrics, Obstetrics and Gynecology, Orthopedics, Dermatology, Cardiology and more.",

    "الطبيب المميز": "Featured Doctor",
    "د. طارق شكري أبو علو": "Dr. Tarek Shokry Abu Allo",
    "استشاري أول الجراحة العامة وجراحات المناظير":
    "Senior Consultant of General Surgery and Endoscopic Surgery",

    "خبرة في مجال الجراحة العامة وجراحات المناظير، وتقديم الرعاية الطبية ومتابعة الحالات.":
    "Experienced in general and endoscopic surgery, providing medical care and patient follow-up.",

    "✓ استشارات ومتابعة طبية": "✓ Medical Consultations and Follow-up",
    "✓ جراحات عامة ومناظير": "✓ General and Endoscopic Surgery",
    "تعرف على الطبيب": "Meet the Doctor",

    "موقعنا": "Our Location",
    "يمكنك زيارتنا في موقعنا بدمنهور - نرحب بكم يومياً من 10 صباحاً حتى 10 مساءً.":
    "Visit us in Damanhur. We welcome you daily from 10 AM to 10 PM.",

    "تواصل معنا": "Contact Us",
    "افتح واتساب وتواصل معنا": "Open WhatsApp and Contact Us",
    "روابط سريعة": "Quick Links",

    "© عيادات تالا التخصصية - دمنهور - جميع الحقوق محفوظة":
    "© Tala Specialized Clinics - Damanhur - All Rights Reserved"
};

const langBtn = document.getElementById("langBtn");

let currentLang = "ar";

function changeLanguage(lang) {

    const walker = document.createTreeWalker( document.body,
        NodeFilter.SHOW_TEXT);

    let node;

    while (node = walker.nextNode()) {

        const parent = node.parentElement;

        if (
            !parent ||
            ["SCRIPT", "STYLE", "IFRAME"].includes(parent.tagName) ||
            parent.closest("#google_translate_element")
        ) {
            continue;
        }

        const originalText = node.nodeValue;
        const cleanText = originalText.trim().replace(/\s+/g, " ");

        if (!cleanText) continue;

        let translatedText = cleanText;

        if (lang === "en") {
            translatedText = translations[cleanText] || cleanText;
        } else {
            const arabicText = Object.keys(translations).find(
                key => translations[key] === cleanText
            );

            translatedText = arabicText || cleanText;
        }

        const leading = originalText.match(/^\s*/)[0];
        const trailing = originalText.match(/\s*$/)[0];

        node.nodeValue = leading + translatedText + trailing;
    }

    currentLang = lang;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    langBtn.textContent = lang === "ar" ? "English" : "العربية";
}

langBtn.addEventListener("click", function () {

    changeLanguage(currentLang === "ar" ? "en" : "ar");

});





