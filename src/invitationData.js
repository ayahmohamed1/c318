/**
 * =========================================================================
 * ملف بيانات وتفاصيل دعوة الزفاف (بيانات العروسين هشام ورقيا)
 * INVITATION CONFIGURATION FILE
 * =========================================================================
 * يمكنك تغيير أي صورة بكل سهولة إما:
 * 1) استبدال ملف الصورة مباشرة في مجلد public (مثل: couple.jpg أو children.png أو gallery2.jpg أو gallery3.jpg)
 * 2) أو تعديل المسار هنا في هذا الملف مباشرة.
 * =========================================================================
 */

export const INVITATION_DATA = {
  // =========================================================================
  // 📸 قسم الصور (جميع الصور موجودة في مجلد public ويمكن استبدالها وتغييرها بسهولة)
  // =========================================================================
  images: {
    // 1. صورة العروسين الرئيسية (الصورة 1 في معرض الصور)
    couple: "/couple.jpg",

    // 2. صور معرض الصور الإضافية (الصورة 2 و 3)
    gallery1: "/couple.jpg",
    gallery2: "/gallery_rings.jpg",
    gallery3: "/gallery_sunset.jpg",

    // 3. صورة الأطفال في أسفل الدعوة
    children: "/children.png",

    // 4. صورة الظرف الملكي (شاشة البداية)
    envelope: "/envelope.png",

    // 5. صورة الستارة المخملية (أعلى البطاقة)
    curtain: "/curtain.png",

    // 6. صورة باقة الورد (أعلى اليمين)
    bouquet: "/bouquet.png",

    // 7. صورة الحمامة الطائرة
    dove: "/dove.png",
  },

  // ترويسة الغلاف والظرف
  envelopeHeader: "فرحنا بدأ",

  // الاسمان بالخط الإنجليزي المائل (مثل الصورة المرجعية تماماً)
  scriptNames: "هشام ورقية",

  // ترويسة الدعوة
  headerTitleEn: "حفل زفاف أبناءنا",
  headerTitleAr: "حفل زفاف مبارك",

  // بيانات العريس
  groom: {
    name: "هشام",
    nameAr: "هشام",
    subtitle: "العريس"
  },

  // بيانات العروس
  bride: {
    name: "رقية",
    nameAr: "رقية",
    subtitle: "العروس"
  },

  // عبارة الدعوة الترحيبية بالإنجليزية
  welcomeMessage: "نتمنى حضوركم معنا للاحتفال بزفافنا وبداية حياتنا معاً.",

  // معرض الصور (3 صور مع العنوان PHOTO GALLERY)
  gallery: {
    title: "معرض الصور",
    photos: [
      { id: 1, src: "/couple.jpg", fallback: "/gallery1.jpg", alt: "صورة العروسين الملكية" },
      { id: 2, src: "/gallery_rings.jpg", fallback: "/gallery2.jpg", alt: "دبل وخواتم الزفاف" },
      { id: 3, src: "/gallery_sunset.jpg", fallback: "/gallery3.jpg", alt: "لحظات رومانسية عند الغروب" },
    ],
    photoMainPortrait: "/couple.jpg",
  },

  // تفاصيل الموعد والوقت (العد التنازلي)
  schedule: {
    headingEn: "سيقام حفل الزفاف في:",
    timeDisplay: "٧:٠٠ مساءً",
    dateDayName: "السبت",
    dateDayNameAr: "السبت",
    dateDayNumber: "١٠",
    dateMonthYear: "أبريل ٢٠٢٧",
    dateMonthYearAr: "أبريل ٢٠٢٧",
    // تاريخ ووقت الحفل لحساب العد التنازلي: 10 أبريل 2027 الساعة 7:00 مساءً
    targetDateTime: "2027-04-10T19:00:00"
  },

  // تفاصيل المكان وخريطة Google Maps
  location: {
    title: "المكان",
    venueName: "عين الحياة ريزورت",
    venueNameAr: "عين الحياة ريزورت",
    address: "",
    addressAr: "",
    googleMapsUrl: "https://maps.app.goo.gl/Pg84V8J6MVwqQKrU9?g_st=iw",
    mapEmbedIframe: "https://maps.google.com/maps?q=Ain+Al+Hayat+Resort&ftid=0x145847437e9f212f:0xaf46b1b874c1b337&z=15&output=embed"
  },

  // دريس كود الحفل وألوان الملابس المقترحة
  dressCode: {
    title: "كود اللباس",
    subtitle: "نتمنى أن ترتدوا إحدى درجات الألوان التالية:",
    colors: [
      { id: 1, name: "كرزي بينك", nameAr: "كرزي بينك", hex: "#DE3163" },
      { id: 2, name: "برجندي", nameAr: "برجندي", hex: "#800020" },
      { id: 3, name: "بلش بينك", nameAr: "بلش بينك", hex: "#F4C2C2" },
      { id: 4, name: "روز موف", nameAr: "روز موف", hex: "#B76E79" },
      { id: 5, name: "بيري", nameAr: "بيري", hex: "#8F1D3E" },
    ]
  },

  // تأكيد الحضور ورسائل التهنئة للعروسين (RSVP)
  rsvp: {
    title: "تأكيد الحضور",
    subtitle: "برجاء تأكيد حضوركم",
    namePlaceholder: "الاسم",
    messagePlaceholder: "اتركوا رسالة لهشام ورقية...",
    submitText: "إرسال تأكيد الحضور",
    successHeading: "شكراً لكم!",
    successMessage: "تم استلام رسالتكم بكل حب لهشام ورقية ❤️"
  },

  // مسار ملف الموسيقى الرومانسية
  audioTrack: "/song.mp3"
};

