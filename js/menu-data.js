/*
- قائمة بيت المندي — البيانات والأسعار كما زودت بها إدارة المطعم.
- يمكن تعديل اسم أو سعر أي صنف من هذا الملف فقط.
 */
const makeItems = (entries) => entries.map((entry) => {
  const item = typeof entry === "string" ? { name: entry } : entry;
  return {
    name: String(item.name || "").trim(),
    price: item.price ?? null,
    description: item.description ?? "",
    image: item.image ?? "",
    visible: item.visible !== false
  };
}).filter((item) => item.name);

window.MENU_DATA = [
   {
    id: "meats",
    name: "قسم اللحوم والشعبيات (مندي، حنيذ، برم)",
    image: "assets/images/menu/menu-meats.jpg",
    items: [
      {
        name: "لحم مندي",
        price: "وصلة سادة: 3000 | وصلة مع الرز: 3500 | ربع مع الرز: 13000 | ربع بدون رز: 11000 | نصف ذبيحة بدون رز: 26000 | ذبيحة مع الرز: 50000",
        description: "",
        image: "assets/images/menu/06 meat/1.jpg",
        visible: true
      },
      {
        name: "لحم حنيذ",
        price: "ربع ذبيحة مع الرز: 12000 | نصف ذبيحة مع الرز: 25000 | ذبيحة كاملة: 50000",
        description: "",
        image: "assets/images/menu/06 meat/2.jpg",
        visible: true
      },
      {
        name: "برمة لحم",
        price: "غنمي 333: 3000 | رضيع 333: 3000 | رضيع 500: 3000",
        description: "",
        image: "assets/images/menu/06 meat/3.jpg",
        visible: true
      },
      {
        name: "عقدة لحم",
        price: "غنمي: 3000 | رضيع: 2500",
        description: "",
        image: "assets/images/menu/06 meat/4.jpg",
        visible: true
      },
      {
        name: "لحم غنمي مزموم",
        price: "3000",
        description: "",
        image: "assets/images/menu/06 meat/5.jpg",
        visible: true
      },
      // {
      //   name: "زربيان لحم",
      //   price: "سادة: 4000 | مع الرز: 4500",
      //   description: "",
      //   image: "assets/images/menu/06 meat/6.JPG",
      //   visible: true 
      // },
      {
        name: "مضغوط لحم",
        price: "مع الرز: 3500",
        description: "",
        image: "assets/images/menu/06 meat/7.jpg",
        visible: true
      }
    ]
  },
   // ********************************************************************

   {
    id: "grills-broast",
    name: "المشاوي ",
    image: "assets/images/menu/menu-grills-broast.jpg",
    items: [
      {
        name: "مشكل مشاوي",
        price: "صغير: 2500 | وسط: 5500 | كبير: 9000",
        description: "",
        image: "assets/images/menu/08 grill section/1.jpg",
        visible: true
      },
      {
        name: "كباب",
        price: "دجاج نفر: 1500 | لحم نفر: 1500 | صنعاني نفر: 1500",
        description: "",
        image: "assets/images/menu/08 grill section/2.jpg",
        visible: true
      },
      {
        name: "شيش طاووق",
        price: "نفر: 1500",
        description: "",
        image: "assets/images/menu/08 grill section/3.jpg",
        visible: true
      },
      {
        name: "لحم مشوي",
        price: "نفر: 1500",
        description: "",
        image: "assets/images/menu/08 grill section/4.jpg",
        visible: true
      },
      {
        name: "جوانح دجاج",
        price: "1200",
        description: "",
        image: "assets/images/menu/08 grill section/5.jpg",
        visible: true
      },
      
    ]
  },

   // ********************************************************************

  {
    id: "chicken",
    name: "قسم الدجاج",
    image: "assets/images/menu/menu-chicken.jpg",
    items: [
      {
        name: "دجاج فحم",
        price: "نص: 1200 | حبة: 2400",
        description: "",
        image: "assets/images/menu/07 chicken/3.JPG",
        visible: true
      },
      
      {
        name: "دجاج مندي",
        price: "ربع: 600 | نص: 1100 | حبة: 2200",
        description: "",
        image: "assets/images/menu/07 chicken/1.jpg",
        visible: true
      },
      {
        name: "دجاج شواية",
        price: "ربع: 500 | نص: 1000 | حبة: 2000",
        description: "",
        image: "assets/images/menu/07 chicken/2.JPG",
        visible: true
      },
      
      {
        name: "دجاج محمص",
        price: "نص: 1200 | حبة: 2400",
        description: "",
        image: "assets/images/menu/07 chicken/4.jpg",
        visible: true
      },
      {
        name: "دجاج مسلوق",
        price: "ربع: 500 | نص: 1000 | حبة: 2000",
        description: "",
        image: "assets/images/menu/07 chicken/5.jpg",
        visible: true
      },
      {
        name: "دجاج مضغوط",
        price: "ربع سادة: 600 | نص سادة: 1200 | ربع مع الرز: 1200 | نص مع الرز: 1800",
        description: "",
        image: "assets/images/menu/07 chicken/6.jpg",
        visible: true
      },
      {
        name: "دجاج حنيذ",
        price: "نص: 1100",
        description: "",
        image: "assets/images/menu/07 chicken/7.jpg",
        visible: true
      },
      // {
      //   name: "دجاج زربيان",
      //   price: "نص: 1800",
      //   description: "",
      //   image: "assets/images/menu/07 chicken/8.JPG",
      //   visible: true
      // },
      // {
      //   name: "دجاج بلدي",
      //   price: "حبة: 2000",
      //   description: "",
      //   image: "",
      //   visible: false
      // }
    ]
  },

  // ********************************************************************
  

  {
    id: "salta-fahsa",
    name: "السلتة والفحسة",
    image: "assets/images/menu/menu-salta-fahsa.jpg",
    items: [
      {
        name: "سلتة",
        price: "عادي: 1500",
        description: "",
        image: "assets/images/menu/03 Saltah and Fahsa/1.jpg",
        visible: true
      },
      {
        name: "فحسة",
        price: "عادي: 2500 | رضيع: 3500 | غنمي: 3500",
        description: "",
        image: "assets/images/menu/03 Saltah and Fahsa/2.jpg",
        visible: true
      }
    ]
  },
// ********************************************************************
 {
    id: "seafood",
    name: "الأسماك والمأكولات البحرية",
    image: "assets/images/menu/menu-seafood.jpg",
    items: [
      {
        name: "سمك ديرك",
        price: "فحم: 2500 | موفى: 2500 | بروست: 2500 | عقدة: 3000 | صالونة: 1500",
        description: "",
        image: "assets/images/menu/09 fish/1.jpg",
        visible: true
      },
      {
        name: "اصابع سمك",
        price: "نفر: 1500",
        description: "",
        image: "assets/images/menu/09 fish/2.jpg",
        visible: true
      },
      {
        name: "جمبري",
        price: "بروست: 2000 | صالونة: 1500",
        description: "",
        image: "assets/images/menu/09 fish/3.jpg",
        visible: true
      },
      {
        name: "طبق مشكل بحري",
        price: "15000",
        description: "",
        image: "assets/images/menu/09 fish/4.jpg",
        visible: true
      }
    ]
  },

  // ********************************************************************

  {
    id: "breakfast-qalabat",
    name: "الإفطار والقلابات",
    image: "assets/images/menu/menu-breakfast-qalabat.jpg",
    items: [
      {
        name: "فاصوليا بيضاء",
        price: "نفر: 500 | مع البيض: 600 | علبة: 800 | علبة مع البيض: 900",
        description: "",
        image: "assets/images/menu/01 breakfast/01.jpg",
        visible: true
      },
      {
        name: "فاصوليا حمراء",
        price: "نفر: 600 | مع البيض: 700 | علبة: 800 | علبة مع البيض: 900",
        description: "",
        image: "assets/images/menu/01 breakfast/2.jpg",
        visible: true
      },
      {
        name: "فول",
        price: "نفر: 600 | حرضة: 600 | مع الدقة: 1700 | علبة: 800 | علبة مع البيض: 900",
        description: "",
        image: "assets/images/menu/01 breakfast/3.jpg",
        visible: true
      },
      {
        name: "بازاليا",
        price: "سادة نفر: 600 | مع البيض: 600 | علبة سادة: 800 | علبة مع البيض: 900 | علبة مع التونة: 1300",
        description: "",
        image: "assets/images/menu/01 breakfast/4.jpg",
        visible: true
      },
      {
        name: "بيض",
        price: "مسلوق: 100 | سادة / عيون / شكشوكة / بالطماط: 500",
        description: "",
        image: "assets/images/menu/01 breakfast/5.jpg",
        visible: true
      },
      {
        name: "دقة",
        price: "سادة: 1500 | مع البيض: 1600",
        description: "",
        image: "assets/images/menu/01 breakfast/6.jpg",
        visible: true
      },
      {
        name: "كبدة",
        price: "رضيع نفر: 1500 | غنمي نفر: 2000",
        description: "",
        image: "assets/images/menu/01 breakfast/7.jpg",
        visible: true
      },
      {
        name: "لحم صغار",
        price: "رضيع: 1500",
        description: "",
        image: "assets/images/menu/01 breakfast/8.JPG",
        visible: true
      },
      {
        name: "ماكس",
        price: "1500",
        description: "",
        image: "assets/images/menu/01 breakfast/9.jpg",
        visible: true
      },
      {
        name: "عقدة دجاج",
        price: "700",
        description: "",
        image: "assets/images/menu/01 breakfast/10.jpg",
        visible: true
      },
     
    ]
  },

  // ********************************************************************

  {
    id: "salads-appetizers",
    name: "السلطات والمقبلات",
    image: "assets/images/menu/menu-salads-appetizers.jpg",
    items: [

      {
        name: "سلطة ملكية بيت المندي",
        price: "2500",
        description: "",
        image: "assets/images/menu/02 Salad and appetizers/9.JPG",
        visible: true
      },
      {
        name: "سلطة بيت المندي وسط",
        price: "1000",
        description: "",
        image: "assets/images/menu/02 Salad and appetizers/10.JPG",
        visible: true
      },
      {
        name: "سلطة عربية",
        price: "300",
        description: "",
        image: "assets/images/menu/02 Salad and appetizers/1.jpg",
        visible: true
      },
      {
        name: "سلطة شرقية",
        price: "1000",
        description: "",
        image: "assets/images/menu/02 Salad and appetizers/2.jpg",
        visible: true
      },
      {
        name: "تبولة",
        price: "300",
        description: "",
        image: "assets/images/menu/02 Salad and appetizers/3.jpg",
        visible: true
      },
      {
        name: "سلطة شرايح",
        price: "300",
        description: "",
        image: "assets/images/menu/02 Salad and appetizers/4.jpg",
        visible: true
      },
      // {
      //   name: "سلطة طحينية",
      //   price: "300",
      //   description: "",
      //   image: "assets/images/menu/02 Salad and appetizers/5.jpg",
      //   visible: true
      // },
      // {
      //   name: "سلطة روسية",
      //   price: "800",
      //   description: "",
      //   image: "assets/images/menu/02 Salad and appetizers/6.jpg",
      //   visible: true
      // },
      // {
      //   name: "بابا غنوج",
      //   price: "500",
      //   description: "",
      //   image: "assets/images/menu/02 Salad and appetizers/7.jpg",
      //   visible: true
      // },
      // {
      //   name: "سلطة هاواي",
      //   price: "500",
      //   description: "",
      //   image: "assets/images/menu/02 Salad and appetizers/8.jpg",
      //   visible: true
      // },
      
      {
        name: "فتوش عربي",
        price: "500",
        description: "",
        image: "assets/images/menu/02 Salad and appetizers/11.jpg",
        visible: true
      },
      // {
      //   name: "سلطة تونة",
      //   price: "800",
      //   description: "",
      //   image: "assets/images/menu/02 Salad and appetizers/12.jpg",
      //   visible: true
      // },
      {
        name: "سلطة زبادي",
        price: "500",
        description: "",
        image: "assets/images/menu/02 Salad and appetizers/13.jpg",
        visible: true
      },
      {
        name: "شفوت",
        price: "500",
        description: "",
        image: "assets/images/menu/02 Salad and appetizers/14.jpeg",
        visible: true
      },
      {
        name: "متبل",
        price: "500",
        description: "",
        image: "assets/images/menu/02 Salad and appetizers/15.jpg",
        visible: true
      },
      {
        name: "حمص",
        price: "500",
        description: "",
        image: "assets/images/menu/02 Salad and appetizers/16.jpg",
        visible: true
      },
      {
        name: "مقبلات شامية",
        price: "1000",
        description: "",
        image: "assets/images/menu/02 Salad and appetizers/17.jpg",
        visible: true
      },
      // {
      //   name: "سلطة مقشر",
      //   price: "800",
      //   description: "",
      //   image: "assets/images/menu/02 Salad and appetizers/18.jpg",
      //   visible: true
      // },
      {
        name: "مجنونة",
        price: "550",
        description: "",
        image: "assets/images/menu/02 Salad and appetizers/19.jpg",
        visible: true
      },
      {
        name: "سلطة فتوش",
        price: "600",
        description: "",
        image: "assets/images/menu/02 Salad and appetizers/20.jpg",
        visible: true
      }
    ]
  },

  
  // ********************************************************************

  {
    id: "rice",
    name: "قسم الأرز",
    image: "assets/images/menu/menu-rice.jpg",
    items: [
      {
        name: "أرز مضغوط سادة",
        price: "500",
        description: "",
        image: "assets/images/menu/04 rice/3.jpg",
        visible: true
      },

      {
        name: "أرز بسمتي سادة",
        price: "500",
        description: "",
        image: "assets/images/menu/04 rice/1.jpg",
        visible: true
      },
      {
        name: "أرز مندي سادة",
        price: "500",
        description: "",
        image: "assets/images/menu/04 rice/2.jpg",
        visible: true
      },
      
      // {
      //   name: "أرز زربيان سادة",
      //   price: "500",
      //   description: "",
      //   image: "assets/images/menu/04 rice/4.jpg",
      //   visible: true
      // },
      {
        name: "صحن بيع سفري",
        price: "1000",
        description: "",
        image: "",
        visible: false
      }
    ]
  },

  // ********************************************************************

  {
    id: "edam-mixed",
    name: "المشكلات والإيدامات",
    image: "assets/images/menu/menu-edam-mixed.jpg",
    items: [
      {
        name: "إيدام ملوخية / بامية",
        price: "500",
        description: "",
        image: "assets/images/menu/05 Idam/2.jpg",
        visible: true
      },
      
      {
        name: "إيدام مشكل (عادي/فرن)",
        price: "500",
        description: "",
        image: "assets/images/menu/05 Idam/1.jpg",
        visible: true
      },
      
      // {
      //   name: "مسقع بالبيض / محشي",
      //   price: "600",
      //   description: "",
      //   image: "assets/images/menu/05 Idam/3.jpg",
      //   visible: true
      // },
      {
        name: "مكرونة سبيجتي",
        price: "500",
        description: "",
        image: "assets/images/menu/05 Idam/4.jpg",
        visible: true
      }
    ]
  },

  // ********************************************************************

 

 

 

  // ********************************************************************

 

  {
    id: "pizza",
    name: "البيتزا",
    image: "assets/images/menu/menu-pizza.jpg",
    items: [
      {
        name: "بيتزا سبيشل",
        price: "وسط: 3500 | كبير: 4500",
        description: "",
        image: "assets/images/menu/10 pizza/1.jpg",
        visible: true
      },
      {
        name: "بيتزا دجاج",
        price: "وسط: 2200 | كبير: 2600",
        description: "",
        image: "assets/images/menu/10 pizza/2.jpg",
        visible: true
      },
      {
        name: "بيتزا لحم",
        price: "وسط: 2200 | كبير: 2600",
        description: "",
        image: "assets/images/menu/10 pizza/3.jpg",
        visible: true
      },
      {
        name: "بيتزا خضار",
        price: "وسط: 1800 | كبير: 2200",
        description: "",
        image: "assets/images/menu/10 pizza/4.jpg",
        visible: true
      },
      {
        name: "بيتزا مارجريتا (أجبان)",
        price: "وسط: 1700 | كبير: 2000",
        description: "",
        image: "assets/images/menu/10 pizza/5.jpg",
        visible: true
      },
      {
        name: "بيتزا سوبريم",
        price: "وسط: 2300 | كبير: 2900",
        description: "",
        image: "assets/images/menu/10 pizza/6.jpg",
        visible: true
      },
      {
        name: "بيتزا ماكس دجاج (طبقتين)",
        price: "وسط: 3500 | كبير: 5000",
        description: "",
        image: "assets/images/menu/10 pizza/7.jpg",
        visible: true
      },
      {
        name: "بيتزا ماكس لحم (طبقتين)",
        price: "وسط: 4000 | كبير: 5000",
        description: "",
        image: "assets/images/menu/10 pizza/8.jpg",
        visible: true
      }
    ]
  },

  // ********************************************************************

  {
    id: "fastfood-shawarma",
    name: "البروست و الوجبات السريعة والشاورما",
    image: "assets/images/menu/menu-fastfood-shawarma.jpg",
    items: [
      {
        name: "بروست دجاج",
        price: "ربع: 1200",
        description: "",
        image: "assets/images/menu/11 fast food/01.jpg",
        visible: true
      },
      {
        name: "شبس",
        price: "500",
        description: "",
        image: "assets/images/menu/11 fast food/02.jpg",
        visible: true
      },
      
      {
        name: "برجر دجاج (مع الجبن)",
        price: "مفرد: 700 | دبل: 1500",
        description: "",
        image: "assets/images/menu/11 fast food/03.jpg",
        visible: true
      },
      {
        name: "برجر لحم (مع الجبن)",
        price: "مفرد: 1200 | دبل: 1600",
        description: "",
        image: "assets/images/menu/11 fast food/04.jpg",
        visible: true
      },
      {
        name: "زنجر (مع الجبن)",
        price: "مفرد: 700 | طبق: 2000",
        description: "",
        image: "assets/images/menu/11 fast food/05.jpg",
        visible: true
      },
      {
        name: "أصابع دجاج",
        price: "1100",
        description: "",
        image: "assets/images/menu/11 fast food/06.jpg",
        visible: true
      },
      {
        name: "فاهيتا",
        price: "طبق: 2000",
        description: "",
        image: "assets/images/menu/11 fast food/07.jpg",
        visible: true
      },
      //  {
      //   name: "كرسبي عادي ",
      //   price: "طبق: 2000",
      //   description: "",
      //   image: "assets/images/menu/11 fast food/07.jpg",
      //   visible: true
      // },
      //  {
      //   name: "كرسبي رول ",
      //   price: "طبق: 2000",
      //   description: "",
      //   image: "assets/images/menu/11 fast food/07.jpg",
      //   visible: true
      // },
      {
        name: "سندوتش شاورما",
        price: "عادي: 300 | عربي: 400 | صغير مع الجبن: 500 | كبير: 700 | كبير مع الجبن: 1000 | موكا: 1000",
        description: "",
        image: "assets/images/menu/11 fast food/08.jpg",
        visible: true
      },
      {
        name: "طبق شاورما",
        price: "عربي مقطع: 1200 | عربي مقطع مع الجبن: 1500 | دجاج: 1500 | نفر مع الجبن: 2000 | المعلم: 2000 | سبيشل: 2500 | عائلي 40 قطعة: 5500",
        description: "",
        image: "assets/images/menu/11 fast food/09.jpg",
        visible: true
      },
      {
        name: "توابع بروست",
        price: "100",
        description: "",
        image: "assets/images/menu/11 fast food/10.jpg",
        visible: true
      }
    ]
  },

  // ********************************************************************

  {
    id: "sanaani-bakery",
    name: "المطبخ الصنعاني والمخبازة",
    image: "assets/images/menu/menu-sanaani-bakery.jpg",
    items: [
      {
        name: "بنت الصحن",
        price: "بدون العسل: 1000 | مع العسل: 1000",
        description: "",
        image: "assets/images/menu/12 sanani food/1.jpg",
        visible: true
      },
      {
        name: "هريش",
        price: "بالعسل: 500 | بالمرق: 500",
        description: "",
        image: "assets/images/menu/12 sanani food/2.jpg",
        visible: true
      },
      // {
      //   name: "سوسي",
      //   price: "600",
      //   description: "",
      //   image: "assets/images/menu/12 sanani food/3.jpg",
      //   visible: true
      // },
      {
        name: "عصيد",
        price: "400",
        description: "",
        image: "assets/images/menu/12 sanani food/4.jpg",
        visible: true
      },
      {
        name: "ملوج",
        price: "500",
        description: "",
        image: "assets/images/menu/12 sanani food/5.jpg",
        visible: true
      },
      {
        name: "ملوح",
        price: "صغير: 300 | دبل: 500 | مثلوث: 1200",
        description: "",
        image: "assets/images/menu/12 sanani food/6.jpg",
        visible: true
      },
      {
        name: "ملوح أسمر",
        price: "صغير: 300 | دبل: 500",
        description: "",
        image: "assets/images/menu/12 sanani food/7.jpg",
        visible: true
      },
      {
        name: "رشوش / رطب",
        price: "500",
        description: "",
        image: "assets/images/menu/12 sanani food/8.jpg",
        visible: true
      },
      {
        name: "عريكة",
        price: "بالقشطة والعسل: 1400 | بيت المندي: 1500",
        description: "",
        image: "assets/images/menu/12 sanani food/9.jpg",
        visible: true
      },
      {
        name: "معصوب",
        price: "عادي: 500 | بالعسل: 1000 | بالقشطة والعسل: 1500 | بيت المندي: 1800",
        description: "",
        image: "assets/images/menu/12 sanani food/10.jpg",
        visible: true
      },
      {
        name: "فتة",
        price: "سادة: 400 | حليب بلدي: 500 | بالموز: 500 | بر بالقشطة والعسل: 800",
        description: "",
        image: "assets/images/menu/12 sanani food/11.jpg",
        visible: true
      }
    ]
  },

  // ********************************************************************

  {
    id: "sweets",
    name: "الحلويات",
    image: "assets/images/menu/menu-sweets.jpg",
    items: [
      {
        name: "كنافة بالقشطة سادة",
        price: "500",
        description: "",
        image: "assets/images/menu/13 sweets/1.jpg",
        visible: true
      },
      {
        name: "كنافة بالقشطة نوتيلا",
        price: "800",
        description: "",
        image: "assets/images/menu/13 sweets/2.jpg",
        visible: true
      },
      {
        name: "كنافة لوتس",
        price: "800",
        description: "",
        image: "assets/images/menu/13 sweets/3.jpg",
        visible: true
      },
      {
        name: "كنافة كندر",
        price: "800",
        description: "",
        image: "assets/images/menu/13 sweets/4.jpg",
        visible: true
      },
      {
        name: "كنافة بالشوكولاتة",
        price: "800",
        description: "",
        image: "assets/images/menu/13 sweets/5.JPG",
        visible: true
      },
      {
        name: "كنافة بالمكسرات",
        price: "1000",
        description: "",
        image: "assets/images/menu/13 sweets/6.jpg",
        visible: true
      },
      {
        name: "كنافة ماكس",
        price: "1000",
        description: "",
        image: "assets/images/menu/13 sweets/7.jpg",
        visible: true
      },
      {
        name: "كنافة عرايسي",
        price: "1000",
        description: "",
        image: "assets/images/menu/13 sweets/8.jpg",
        visible: true
      },
      {
        name: "جاتوه جناش",
        price: "300",
        description: "",
        image: "assets/images/menu/13 sweets/9.jpg",
        visible: true
      },
      {
        name: "جاتوه بلاك فورست",
        price: "300",
        description: "",
        image: "assets/images/menu/13 sweets/10.jpg",
        visible: true
      },
      {
        name: "جاتوه وايت فورست",
        price: "300",
        description: "",
        image: "assets/images/menu/13 sweets/11.jpg",
        visible: true
      },
      {
        name: "ترتة فواكة",
        price: "300",
        description: "",
        image: "assets/images/menu/13 sweets/12.jpg",
        visible: true
      },
      {
        name: "ترتة شكولاتة قطعة",
        price: "300",
        description: "",
        image: "assets/images/menu/13 sweets/13.jpg",
        visible: true
      },
      {
        name: "شيز كيك اوريو",
        price: "500",
        description: "",
        image: "assets/images/menu/13 sweets/14.jpg",
        visible: true
      },
      {
        name: "شيز كيك فراولة",
        price: "500",
        description: "",
        image: "assets/images/menu/13 sweets/15.jpg",
        visible: true
      },
      {
        name: "شيز كيك لوتس",
        price: "500",
        description: "",
        image: "assets/images/menu/13 sweets/16.jpg",
        visible: true
      },
      {
        name: "ترليجة",
        price: "400",
        description: "",
        image: "assets/images/menu/13 sweets/17.jpg",
        visible: true
      },
      {
        name: "بسبوسة بالقشطة",
        price: "600",
        description: "",
        image: "assets/images/menu/13 sweets/18.jpg",
        visible: true
      },
      {
        name: "بسبوسة لوتس",
        price: "300",
        description: "",
        image: "assets/images/menu/13 sweets/19.jpg",
        visible: true
      },
      {
        name: "بسبوسة شيزكيك",
        price: "600",
        description: "",
        image: "assets/images/menu/13 sweets/20.jpg",
        visible: true
      },
      {
        name: "بسبوسة نوتيلا",
        price: "500",
        description: "",
        image: "assets/images/menu/13 sweets/21.jpg",
        visible: true
      },
      {
        name: "بسبوسة بالمكسرات",
        price: "200",
        description: "",
        image: "assets/images/menu/13 sweets/22.jpg",
        visible: true
      },
      {
        name: "بسبوسة كندر",
        price: "500",
        description: "",
        image: "assets/images/menu/13 sweets/23.jpg",
        visible: true
      },
      {
        name: "بسبوسة وايت شوكليت",
        price: "500",
        description: "",
        image: "assets/images/menu/13 sweets/24.jpg",
        visible: true
      },
      {
        name: "بسبوسة سادة",
        price: "200",
        description: "",
        image: "assets/images/menu/13 sweets/25.jpg",
        visible: true
      },
      {
        name: "صحن بسبوسة",
        price: "500",
        description: "",
        image: "assets/images/menu/13 sweets/26.jpg",
        visible: true
      },
      {
        name: "زنود الست",
        price: "50",
        description: "",
        image: "assets/images/menu/13 sweets/27.jpg",
        visible: true
      },
      {
        name: "بقلاوة بالمكسرات",
        price: "50",
        description: "",
        image: "assets/images/menu/13 sweets/28.jpg",
        visible: true
      },
      {
        name: "بقلاوة فستق",
        price: "50",
        description: "",
        image: "assets/images/menu/13 sweets/29.jpg",
        visible: true
      },
      {
        name: "رواني",
        price: "100",
        description: "",
        image: "assets/images/menu/13 sweets/30.jpg",
        visible: true
      },
      {
        name: "صحن رواني صغير",
        price: "300",
        description: "",
        image: "assets/images/menu/13 sweets/31.jpg",
        visible: true
      },
      {
        name: "صحن رواني كبير",
        price: "1000",
        description: "",
        image: "assets/images/menu/13 sweets/32.jpg",
        visible: true
      },
      {
        name: "بلح الشام",
        price: "50",
        description: "",
        image: "assets/images/menu/13 sweets/33.jpg",
        visible: true
      },
      // {
      //   name: "ام علي",
      //   price: "1200",
      //   description: "",
      //   image: "assets/images/menu/13 sweets/34.jpg",
      //   visible: true
      // },
      {
        name: "قطايف",
        price: "200",
        description: "",
        image: "assets/images/menu/13 sweets/35.jpeg",
        visible: true
      },
      {
        name: "لقمة القاضي",
        price: "50",
        description: "",
        image: "assets/images/menu/13 sweets/36.jpg",
        visible: true
      },
      {
        name: "اصابع زينب",
        price: "100",
        description: "",
        image: "assets/images/menu/13 sweets/37.jpg",
        visible: true
      }
    ]
  },

  // ********************************************************************

  {
    id: "juices",
    name: "العصائر ومشروبات النقيع",
    image: "assets/images/menu/menu-juices.jpg",
    items: [
      {
        name: "عصير الفراولة",
        price: "كوب: 500 | نصف جاك: 1000 | جاك: 2000",
        description: "",
        image: "assets/images/menu/14 juices/1.JPG",
        visible: true
      },
      {
        name: "عصير شهر العسل مكسرات",
        price: "كوب: 600 | نصف جاك: 1200 | جاك: 2400",
        description: "",
        image: "assets/images/menu/14 juices/2.JPG",
        visible: true
      },
      {
        name: "عصير افكادو",
        price: "كوب: 800 | نصف جاك: 1600 | جاك: 3200",
        description: "",
        image: "assets/images/menu/14 juices/3.JPG",
        visible: true
      },
      {
        name: "عصير افكادو مع الفراولة",
        price: "كوب: 1000 | نصف جاك: 2000 | جاك: 4000",
        description: "",
        image: "assets/images/menu/14 juices/4.jpg",
        visible: true
      },
      {
        name: "عصير افكادو مع الكيوي",
        price: "كوب: 1200 | نصف جاك: 2400 | جاك: 4800",
        description: "",
        image: "assets/images/menu/14 juices/5.jpg",
        visible: true
      },
      {
        name: "عصير تفاح عادي",
        price: "كوب: 500 | نصف جاك: 1000 | جاك: 2000",
        description: "",
        image: "assets/images/menu/14 juices/6.jpg",
        visible: true
      },
      {
        name: "عصير برتقال طازج",
        price: "كوب: 500 | نصف جاك: 1000 | جاك: 2000",
        description: "",
        image: "assets/images/menu/14 juices/7.JPG",
        visible: true
      },
      {
        name: "عصير مانجو طبيعي",
        price: "كوب: 300 | نصف جاك: 600 | جاك: 1200",
        description: "",
        image: "assets/images/menu/14 juices/8.JPG",
        visible: true
      },
      {
        name: "عصير جزر",
        price: "كوب: 400 | نصف جاك: 800 | جاك: 1600",
        description: "",
        image: "assets/images/menu/14 juices/9.JPG",
        visible: true
      },
      {
        name: "عصير حليب بالموز",
        price: "كوب: 300 | نصف جاك: 600 | جاك: 1200",
        description: "",
        image: "assets/images/menu/14 juices/10.jpg",
        visible: true
      },
      {
        name: "عصير ليمون",
        price: "كوب: 150 | نصف جاك: 300 | جاك: 600",
        description: "",
        image: "assets/images/menu/14 juices/11.JPG",
        visible: true
      },
      {
        name: "عصير بطيخ حبحب",
        price: "كوب: 400 | نصف جاك: 800 | جاك: 1600",
        description: "",
        image: "assets/images/menu/14 juices/12.JPG",
        visible: true
      },
      {
        name: "عصير شمام",
        price: "كوب: 300 | نصف جاك: 600 | جاك: 1200",
        description: "",
        image: "assets/images/menu/14 juices/13.JPG",
        visible: true
      },
      {
        name: "عصير كوكتيل مشكل",
        price: "كوب: 500 | نصف جاك: 1000 | جاك: 2000",
        description: "",
        image: "assets/images/menu/14 juices/14.JPG",
        visible: true
      },
      {
        name: "عصير كوكتيل طبقات",
        price: "كوب: 500 | نصف جاك: 1000 | جاك: 2000",
        description: "",
        image: "assets/images/menu/14 juices/15.JPG",
        visible: true
      },
      {
        name: "عصير عرائسي",
        price: "كوب: 500 | نصف جاك: 1000 | جاك: 2000",
        description: "",
        image: "assets/images/menu/14 juices/16.JPG",
        visible: true
      },
      {
        name: "عصير فخفخينا",
        price: "كوب: 500 | نصف جاك: 1000 | جاك: 2000",
        description: "",
        image: "",
        visible: true
      }
    ]
  }
];
