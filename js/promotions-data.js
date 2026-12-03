/*
 * بيانات شريط العروض والوجبات المميزة.
 * غيّر النصوص والصور من هنا فقط، واترك ملف promotions.js كما هو.
 * لإظهار سعر مخفّض: أضف price للسعر الحالي وoldPrice للسعر السابق.
 * لا تضع بيانات خصم أو أسعاراً إلا بعد اعتمادها من المطعم.
 */
window.PROMOTIONS_SETTINGS = {
  autoplay: true,
  interval: 3200 // مدة بقاء كل صورة بالمللي ثانية (5200 = 5.2 ثانية)
};

window.PROMOTIONS_DATA = [
  {
    id: "offer-broast-four",
    enabled: true,
    title: "عرض 4 بروست",
    description: "أربع وجبات بروست كما هو موضح في صورة العرض.",
    badge: "عرض خاص",
    image: "assets/images/offers/01.jpg",
    price: 3000,
    buttonText: "اطلب الآن"
  },
  {
    id: "offer-broast-two",
    enabled: true,
    title: "عرض 2 بروست",
    description: "عرض البروست مع الإضافة الظاهرة في صورة الإعلان.",
    badge: "عرض خاص",
    image: "assets/images/offers/02.jpg",
    price: 2000,
    buttonText: "اطلب الآن"
  },
  {
    id: "offer-quarter-broast-juice",
    enabled: true,
    title: "عرض ربع بروست + عصير فراولة",
    description: "ربع بروست مع عصير فراولة.",
    badge: "عرض خاص",
    image: "assets/images/offers/03.jpg",
    price: 1200,
    buttonText: "اطلب الآن"
  },

  {
    id: "offer-quarter-broast-juice",
    enabled: true,
    title: "عرض التسلية ",
    description: "20قطعة شوارما +2 عصير فراولة ",
    badge: "عرض خاص",
    image: "assets/images/offers/04.jpg",
    price: 2000,
    buttonText: "اطلب الآن"
  },
  {
    id: "offer-quarter-broast-juice",
    enabled: true,
    title: "عرض الشتاء ",
    description: "2 سندوتش شوارما +1 عصير فراولة ",
    badge: "عرض خاص",
    image: "assets/images/offers/05.jpg",
    price: 1000,
    buttonText: "اطلب الآن"
  },
  {
    id: "offer-quarter-broast-juice",
    enabled: true,
    title: "عرض التوفير  ",
    description: "40قطعة شوارما +2 عصير فراولة ",
    badge: "عرض خاص",
    image: "assets/images/offers/06.jpg",
    price: 4000,
    buttonText: "اطلب الآن"
  },

  {
    id: "offer-quarter-broast-juice",
    enabled: true,
    title: "عرض الاذكياء  ",
    description: "2 سندوتش شوارما +1 قطعة ترليجة ",
    badge: "عرض خاص",
    image: "assets/images/offers/07.jpg",
    price: 1000,
    buttonText: "اطلب الآن"
  }





];

/*
 * صور أجواء المطعم - مستقلة تماماً عن بيانات العروض.
 * لتغيير الصور أو ترتيبها: عدّل image وalt أو enabled من هذه القائمة فقط.
 * interval مدة عرض كل صورة بالمللي ثانية.
 */
window.ATMOSPHERE_SETTINGS = {
  autoplay: true,
  interval: 5200
};

window.ATMOSPHERE_DATA = [
  {
    id: "hall-corridor",
    enabled: true,
    image: "assets/images/restaurant-04.jpg",
    alt: "قسم العائلات ",
    title: "قسم العائلات",
    bookingType: "table",
    description: "جلسات مريحة للعائلات ضمن أجواء المطعم. يمكنكم طلب حجز طاولة وتحديد عدد الأشخاص وموعد الزيارة، على أن يؤكد فريق المطعم التوفر."
  },
  {
    id: "main-seating",
    enabled: true,
    image: "assets/images/restaurant-02.jpg",
    title: "صالة كبار الضيوف VIP",
    bookingType: "hall",
    description: "مساحة خاصة للمناسبات واللقاءات التي تتطلب خصوصية أكبر. يمكنكم طلب حجز الصالة بالكامل مع تحديد نوع المناسبة وعدد الحضور وأي ترتيبات مطلوبة، وسيتم التنسيق مع إدارة المطعم."
  },
  // {
  //   id: "main-hall",
  //   enabled: true,
  //   image: "assets/images/restaurant-03.webp",
  //   alt: "الصالة الرئيسية في مطعم بيت المندي",
  //   title: "الصالة الرئيسية",
  //   description: "مساحة واسعة تضم طاولات وجلسات متعددة."
  // },
  {
    id: "reception-area",
    enabled: true,
    image: "assets/images/restaurant-010.jpg",
    alt: "منطقة الاستقبال والديكور الداخلي في مطعم بيت المندي",
    title: "الصالة الرئيسية",
    bookingType: "table",
    description: "الصالة الرئيسية لاستقبال الزوار وتناول الطعام ضمن أجواء المطعم. الحجز هنا للطاولات فقط، ويمكنكم تحديد عدد الأشخاص والموعد المطلوب."
  }
];
