export const AGE_GROUPS = {
  '3-4': {
    note: 'Katta odam matnni öqib bersin. Bola söz bilan, işora yoki tanlov tugmasi orqali javob berişi mumkin.',
    stages: [
      {
        name: 'Topilmani payqaş',
        title: 'Xaltaça topildi.',
        prompt: 'Sayr maydonçasida ismi yöq xaltaça yotibdi. Nima qilamiz?',
        choices: [
          {
            label: 'Tarbiyaçiga aytamiz, xaltaçani açmaymiz.',
            safe: true,
            action: 'Xaltaçani açmay, tarbiyaçiga aytdik.',
            feedback: 'Tarbiyaçi xaltaçani egasiga qaytarişga yordam bera oladi.',
            reflection: 'Katta odamga xaltaça haqida nima deymiz?'
          },
          {
            label: 'Xaltaçani özimizda olib qolamiz.',
            safe: false,
            feedback: 'Egasining xaltaçani izlayotgan bölişi mumkin. Kimdan yordam söray olamiz?',
            reflection: 'Buni birga öylab köring.'
          }
        ]
      },
      {
        name: 'Xavfsiz saqlaş',
        title: 'Xaltaça xavfsiz joyda.',
        prompt: 'Tarbiyaçi xaltaçani belgilangan joyga qöydi. Egasini kim topişga yordam beradi?',
        choices: [
          {
            label: 'Tarbiyaçi egasini topib, xaltaçani qaytaradi.',
            safe: true,
            action: 'Tarbiyaçi egasini topib, xaltaçani qaytardi.',
            feedback: 'Mas’ul katta odam egasini aniqlab, buyumni xavfsiz qaytaradi.',
            reflection: 'Egasini topolmasak, tarbiyaçi nima qila oladi?'
          },
          {
            label: 'Xaltaçani notaniş kişiga beramiz.',
            safe: false,
            feedback: 'Avval xaltaça kimniki ekanini işonçli katta odam aniqlashi kerak.',
            reflection: 'Egasini tekşirişda kim yordam beradi?'
          }
        ]
      }
    ]
  },
  '5-6': {
    note: 'Har bir qadamni birga öqib, bola bilan “Nega?” deb suhbatlaşing. Bu balli test emas.',
    stages: [
      {
        name: 'Topilmani payqaş',
        title: 'Ismi yöq xaltaça topildi.',
        prompt: 'Mubina, Umar va Alihan sayr maydonçasida xaltaça topişdi. Ism körinmaydi. Ular nima qilişi mumkin?',
        choices: [
          {
            label: 'Xaltaçani açmay, pedagogga xabar beramiz.',
            safe: true,
            action: 'Xaltaça açilmasdan pedagogga xabar berildi.',
            feedback: 'Pedagog topilmani xavfsiz saqlab, egasini topişga yordam beradi.',
            reflection: 'Nega topilgan buyumni kattaga aytiş kerak?'
          },
          {
            label: 'Xaltaçani pedagog bilan xavfsiz joyga olib boramiz.',
            safe: true,
            action: 'Pedagog bilan birga topilma xavfsiz joyga olib borildi.',
            feedback: 'Katta odam bilan birga harakat qiliş buyumni ehtiyot qilişga yordam beradi.',
            reflection: 'Xavfsiz joy qanday bölişi kerak?'
          },
          {
            label: 'Içida nima borligini köriş uçun açamiz.',
            safe: false,
            feedback: 'Xaltaça boşqa kişiniki bölişi mumkin. Uni açmasdan egasini topiş yölini tanlaylik.',
            reflection: 'Xaltaçani kim tekşirişi kerak?'
          }
        ]
      },
      {
        name: 'Xavfsiz saqlaş',
        title: 'Topilmani ehtiyot qiliş.',
        prompt: 'Pedagog xaltaçani oldi. U egasini topişga yordam beradigan ma’lumotni bolalar bilan qanday paylaşadi?',
        choices: [
          {
            label: 'Qayerdan topilganini pedagogga aytamiz.',
            safe: true,
            action: 'Topilgan joy pedagogga aytildi.',
            feedback: 'Topilgan joy va vaqt egasini aniqlashga yordam berişi mumkin.',
            reflection: 'Yana qaysi umumiy ma’lumot yordam beradi?'
          },
          {
            label: 'Pedagog xaltaçani belgilangan xavfsiz joyda saqlaydi.',
            safe: true,
            action: 'Xaltaça pedagog belgilagan xavfsiz joyda saqlandi.',
            feedback: 'Belgilangan joy buyum yöqolib qolmasligiga yordam beradi.',
            reflection: 'Guruhingizda topilmalar qayerda saqlanişi mumkin?'
          },
          {
            label: 'Xaltaçaning suratini hammaga yuboramiz.',
            safe: false,
            feedback: 'Suratni hammaga yuboriş kerak bölmasligi mumkin. Avval pedagog bilan gaplaşaylik.',
            reflection: 'Topilma haqida kimga xabar beriş xavfsizroq?'
          }
        ]
      },
      {
        name: 'Egasini aniqlash',
        title: 'Kimniki ekanini biliş.',
        prompt: 'Bir kişi xaltaça öziniki ekanini aytdi. Pedagog nima qilsa böladi?',
        choices: [
          {
            label: 'Pedagog egasidan xaltaçaning umumiy belgisini söraydi.',
            safe: true,
            action: 'Pedagog egasini alohida tekşirib aniqladi.',
            feedback: 'Mas’ul katta odam egasini xususiy tarzda tekşirib, buyumni unga topşiradi.',
            reflection: 'Nega belgilarni hammaga aytib bermaymiz?'
          },
          {
            label: 'Avval pedagogdan yordam söraymiz.',
            safe: true,
            action: 'Egasini aniqlashda pedagog yordam berdi.',
            feedback: 'Pedagog egasini aniqlab, xaltaçani xavfsiz qaytaradi.',
            reflection: 'Buyumni topşirişdan oldin nimani tekşiriş kerak?'
          },
          {
            label: 'Xaltaça içidagilarni hammaga körsatamiz.',
            safe: false,
            feedback: 'Xaltaçani oçib, içidagini körsatiş şaxsiylikka ziyon yetkazişi mumkin.',
            reflection: 'Egasini buyumni oçmasdan qanday aniqlaymiz?'
          }
        ]
      }
    ]
  },
  '7-10': {
    note: 'Jamoa bilan qaror qiling: şaxsiy ma’lumotni oşkor qilmaslik va muassasa tartibiga amal qilişni ham muhokama qiling.',
    stages: [
      {
        name: 'Topilmani payqaş',
        title: 'Egasining ismi yöq.',
        prompt: 'Mubina, Umar va Alihan yölak çetida xaltaça topdi. Egasini bilişmaydi. Dastlabki xavfsiz qadam qaysi?',
        choices: [
          {
            label: 'Xaltaçani açmay, mas’ul pedagogga xabar beramiz.',
            safe: true,
            action: 'Topilma oçilmasdan mas’ul pedagogga xabar berildi.',
            feedback: 'Mas’ul kattaga xabar beriş topilmani xavfsiz boşqarişni boşlaydi.',
            reflection: 'Agar pedagog darhol yoningizda bölmasa, nima qilasiz?'
          },
          {
            label: 'Içidagi buyumlarni çiqarib, egasini taxmin qilamiz.',
            safe: false,
            feedback: 'Xaltaçani oçiş buyumga yoki egasining şaxsiyligiga zarar yetkazişi mumkin.',
            reflection: 'Egasini aniqlashni kim xavfsiz taşkil qila oladi?'
          }
        ]
      },
      {
        name: 'Xavfsiz saqlaş',
        title: 'Topilma qayd etildi.',
        prompt: 'Pedagog xaltaçani qabul qildi. Qaysi ma’lumotlar xavfsiz tarzda qayd etilişi mumkin?',
        choices: [
          {
            label: 'Topilgan joy va vaqtni mas’ul kattaga aytamiz.',
            safe: true,
            action: 'Topilgan joy va vaqt mas’ul kattaga bildirildi.',
            feedback: 'Joy va vaqt egasini topişga yordam berişi mumkin; bolalar şaxsiy ma’lumotni tarqatmaydi.',
            reflection: 'Bu ma’lumotlar kimga kerak va nima uçun?'
          },
          {
            label: 'Xaltaçani belgilangan joyda, mas’ul kattada qoldiramiz.',
            safe: true,
            action: 'Topilma mas’ul kattada xavfsiz saqlandi.',
            feedback: 'Mas’ul kattada saqlaş buyum yöqolib qolişining oldini oladi.',
            reflection: 'Muassasada bunday buyumlar uçun qanday tartib bölişi kerak?'
          },
          {
            label: 'Xaltaça va egasini ijtimoiy tarmoqda e’lon qilamiz.',
            safe: false,
            feedback: 'Ommaviy e’lon şaxsiy ma’lumotni oşkor qilişi mumkin. Muassasa tartibidan foydalanaylik.',
            reflection: 'Egasini topişda qaysi ma’lumotni ommaga çiqarmaslik kerak?'
          }
        ]
      },
      {
        name: 'Egasini tekşiriş',
        title: 'Taxmin emas, tekşiruv.',
        prompt: 'Xaltaça sörab kelgan kişi bor. Mas’ul katta egasini qanday xavfsiz aniqlaydi?',
        choices: [
          {
            label: 'Egasidan buyumning umumiy belgilarini alohida söraydi.',
            safe: true,
            action: 'Mas’ul katta egasini umumiy belgilar orqali alohida tekşirdi.',
            feedback: 'Oldindan oşkor qilinmagan belgilarni egasidan söraş taxminni tekşirişga yordam beradi.',
            reflection: 'Qaysi belgilarni ommaga aytmaslik kerak?'
          },
          {
            label: 'Buyumning içidagini avval hammaga aytib beradi.',
            safe: false,
            feedback: 'Içidagi narsalarni oşkor qiliş haqiqiy egani aniqlashni qiyinlaştirishi mumkin.',
            reflection: 'Tekşiruvni qanday qilib xususiy ötkaziş mumkin?'
          }
        ]
      },
      {
        name: 'Egasiga qaytariş',
        title: 'Topilma egasiga qaytdi.',
        prompt: 'Mas’ul katta egasini aniqladi. Yakuniy qadam qanday böladi?',
        choices: [
          {
            label: 'Pedagog buyumni egasiga topşirib, içki tartib böyiça qayd qiladi.',
            safe: true,
            action: 'Buyum egasiga mas’ul katta orqali qaytarildi.',
            feedback: 'Mas’ul katta buyumni xavfsiz topşiradi va muassasa tartibiga amal qiladi.',
            reflection: 'Topşirilganini qayd etiş nima uçun foydali?'
          },
          {
            label: 'Buyumni egasiman degan birinçi kişiga beramiz.',
            safe: false,
            feedback: 'Faqat aytganiga qarab topşiriş yetarli emas. Egasini mas’ul katta tekşiradi.',
            reflection: 'Buyumni topşirişdan oldin kim tekşiradi?'
          }
        ]
      }
    ]
  }
};
