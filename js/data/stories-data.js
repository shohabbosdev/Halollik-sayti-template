export const STORIES = [
  {
    id: 'story',
    ages: ['7-10'],
    selectorMeta: 'Maktab yoşi',
    selectorTitle: 'Topilgan daftar',
    scenes: [
      {
        name: 'Topilma',
        speaker: 'Dilnoza',
        title: 'Xonada bir daftar qoldi.',
        dialogue: '“Men daftar topdim. Balki döstimiz uni izlayotgandir. Nima qilamiz?”',
        ariaLabel: 'Birinçi vaziyat uçun tanlovlar',
        choices: [
          {
            label: 'Işonçli katta odamga aytamiz.',
            continueStory: true,
            feedback: 'Daftar egasini topiş uçun işonçli kattadan yordam söraş mumkin.',
            reflection: 'Nega topilgan buyumni kattaga aytiş foydali?'
          },
          {
            label: 'Daftarni özimizga olib ketamiz.',
            continueStory: false,
            feedback: 'Daftar boşqa bolanikidir. Egasini topişga qanday yordam bera olamiz?'
          }
        ]
      },
      {
        name: 'Egasini izlaş',
        speaker: 'Aziz',
        title: 'Daftar kimniki ekan?',
        dialogue: 'Döstlar katta odamga aytişdi. Aziz: “Daftar kimniki ekan? Buni qanday bilsak böladi?”',
        ariaLabel: 'Ikkinçi vaziyat uçun tanlovlar',
        choices: [
          {
            label: 'Döstlarimizdan yoki öqituvçidan söraymiz.',
            continueStory: true,
            feedback: 'Söraş — taxmin qilişdan yaxşi. Döstlardan yoki katta odamdan aniqlab köriş mumkin.',
            reflection: 'Daftar egasini aniqlaşning yana qanday yöllari bor?'
          },
          {
            label: 'Söramasdan, bir döstimizniki deymiz.',
            continueStory: false,
            feedback: 'Taxminimiz xato bölişi mumkin. Egasini öqituvçidan yoki döstlardan sörab aniqlaylik.'
          }
        ]
      },
      {
        name: 'Xatoni tan oliş',
        speaker: 'Kamol',
        title: 'Kamolga yordam beramiz.',
        dialogue: 'Daftar egasi topildi. Kamol daftarni kötarayotib muqovasini tasodifan bukib qöydi. Endi nima qilsa böladi?',
        ariaLabel: 'Uçinçi vaziyat uçun tanlovlar',
        choices: [
          {
            label: 'Bölganini aytib, uzr söraydi.',
            continueStory: true,
            feedback: 'Kamol bölganini aytib, egasidan uzr söraşi va muqovani tuzatişga yordam taklif qilişi mumkin.',
            reflection: 'Kamol vaziyatni tuzatiş uçun yana nima qila oladi?'
          },
          {
            label: 'Avval işonçli kattadan yordam söraydi.',
            continueStory: true,
            feedback: 'Agar aytiş qiyin bölsa, Kamol işonçli kattadan gaplaşişga yordam söraşi mumkin.',
            reflection: 'Siz qaysi işonçli kattadan yordam sörardingiz?'
          },
          {
            label: 'Heç kimga aytmaydi.',
            continueStory: false,
            feedback: 'Yaşirsa, daftar egasi nima bölganini bilmaydi. Kamolga kim yordam bera oladi?'
          }
        ]
      }
    ],
    finish: {
      title: 'Halollik işonçni mustahkamlaydi.',
      dialogue: 'Kamol bölganini aytib, uzr söradi. Döstlar daftarni egasiga qaytardi. Xato bölsa, rostini aytiş va yordam söraş mumkin!',
      linkText: 'Mini-testga ötiş',
      linkHref: '#test'
    }
  },
  {
    id: 'story-toy',
    ages: ['3-4', '5-6'],
    selectorMeta: 'Maktabgaça · kattalar bilan',
    selectorTitle: 'Sevimli öyinçoq',
    scenes: [
      {
        name: 'Ruxsat söraş',
        speaker: 'Dilnoza',
        title: 'Azizning maşinasi.',
        dialogue: 'Dilnoza Azizning maşinasi bilan öynamoqçi. Avval nima qilişi mumkin?',
        ariaLabel: 'Birinçi vaziyat uçun tanlovlar',
        choices: [
          {
            label: 'Azizdan ruxsat söraydi.',
            continueStory: true,
            feedback: 'Ruxsat söraş Azizning buyumini hurmat qilişga yordam beradi.',
            reflection: 'Azizdan qanday qilib muloyim söraş mumkin?'
          },
          {
            label: 'Maşinani söramasdan oladi.',
            continueStory: false,
            feedback: 'Maşina Azizniki. Avval undan sörab köraylik.'
          }
        ]
      },
      {
        name: 'Tasodifiy xato',
        speaker: 'Aziz',
        title: 'Maşinaning ğildiragi çiqdi.',
        dialogue: 'Aziz ruxsat berdi. Dilnoza öynab turib maşinani tuşirib yubordi. Ğildiragi çiqdi. Endi nima qilişi mumkin?',
        ariaLabel: 'Ikkinçi vaziyat uçun tanlovlar',
        choices: [
          {
            label: 'Azizga bölganini aytib, yordam söraydi.',
            continueStory: true,
            feedback: 'Bölganini aytiş — birga yeçim izlaşga yordam beradi.',
            reflection: 'Dilnoza Azizga nima deb aytişi mumkin?'
          },
          {
            label: 'Katta odamdan gaplaşişga yordam söraydi.',
            continueStory: true,
            feedback: 'Agar gapiriş qiyin bölsa, işonçli katta odam Azizga aytişga yordam bera oladi.',
            reflection: 'Qaysi katta odam Dilnozaga yordam bera oladi?'
          },
          {
            label: 'Maşinani yaşirib qöyadi.',
            continueStory: false,
            feedback: 'Maşinani yaşiriş Azizga yordam bermaydi. Dilnoza bölganini kimga ayta oladi?'
          }
        ]
      }
    ],
    finish: {
      title: 'Birga yeçim izlaşdi.',
      dialogue: 'Dilnoza bölganini aytdi. Döstlari va katta odam bilan maşinani qanday tuzatişni öylab kördi. Xato qilganda yordam söraş mumkin.',
      linkText: 'Maktab öquvçilari uçun mini-test',
      linkHref: '#test'
    }
  },
  {
    id: 'story-team',
    ages: ['7-10'],
    selectorMeta: 'Maktab yoşi',
    selectorTitle: 'Birgalikdagi rasm',
    scenes: [
      {
        name: 'Birga işlaş',
        speaker: 'Aziz',
        title: 'Uç döst rasm çizdi.',
        dialogue: 'Dilnoza, Aziz va Kamol birga boğ rasmini çizişdi. Öqituvçi: “Bu rasmni kim çizdi?” deb söradi. Aziz nima deydi?',
        ariaLabel: 'Birinçi vaziyat uçun tanlovlar',
        choices: [
          {
            label: '“Uçalamiz birga çizdik”, deydi.',
            continueStory: true,
            feedback: 'Birga qilgan işni aytiş har bir döstning hissasini tan olişga yordam beradi.',
            reflection: 'Har bir döstning qaysi işni bajarganini aytiş ham mumkinmi?'
          },
          {
            label: '“Birga çizdik, har kim öz hissasini qöşdi”, deydi.',
            continueStory: true,
            feedback: 'Aziz rasmni döstlari bilan birga çizganini aytib, har birining hissasini tuşuntirişi mumkin.',
            reflection: 'Birgalikda qilingan işni yana qanday tuşuntiriş mumkin?'
          },
          {
            label: '“Hammasini özim çizdim”, deydi.',
            continueStory: false,
            feedback: 'Döstlari ham rasm çizdi. Aziz ularning mehnatini ham aytişi mumkin.'
          }
        ]
      },
      {
        name: 'Ismni qöşiş',
        speaker: 'Dilnoza',
        title: 'Bir ism unutildi.',
        dialogue: 'Döstlar rasmga ismlarini yozişdi. Dilnoza rasmda Kamolning ismi yöqligini kördi. Nima qilsa böladi?',
        ariaLabel: 'Ikkinçi vaziyat uçun tanlovlar',
        choices: [
          {
            label: 'Döstlariga aytib, Kamolning ismini qöşadi.',
            continueStory: true,
            feedback: 'Kamolning ismini qöşiş uning mehnatini tan olişga yordam beradi.',
            reflection: 'Kamolning ismini qöşişni döstlariga qanday aytiş mumkin?'
          },
          {
            label: 'Işonçli kattadan yordam söraşi mumkin.',
            continueStory: true,
            feedback: 'Dilnoza Kamolning ismi qolib ketganini aytib, kattadan yordam söraşi mumkin.',
            reflection: 'Agar aytiş qiyin bölsa, kim yordam bera oladi?'
          },
          {
            label: 'Heç narsa demay, rasmni şunday qoldiradi.',
            continueStory: false,
            feedback: 'Kamol ham rasm çizdi. Uning hissasini ham tan oliş uçun nima qiliş mumkin?'
          }
        ]
      },
      {
        name: 'Mehnatni qadrlaş',
        speaker: 'Kamol',
        title: 'Har kimning hissasi bor.',
        dialogue: 'Uçala ism qöşildi. Kamol: “Boğdagi daraxtlarni Aziz, gullarni Dilnoza, quşlarni esa men çizdim”, dedi. Döstlar nima qilişi mumkin?',
        ariaLabel: 'Uçinçi vaziyat uçun tanlovlar',
        choices: [
          {
            label: 'Bir-biriga rahmat aytişadi va har kimning hissasini aytadi.',
            continueStory: true,
            feedback: 'Bir-birining mehnatini qadrlaş va rahmat aytiş birga işlaşni yoqimli qiladi.',
            reflection: 'Döstlar bir-biriga yana qanday minnatdorçilik bildirişi mumkin?'
          },
          {
            label: 'Rasmda har bir döst nima qilganini aytişadi.',
            continueStory: true,
            feedback: 'Har kimning hissasini alohida aytiş ham mehnatni qadrlaş usuli.',
            reflection: 'Döstlarning qaysi işlari rasmga qöşildi?'
          },
          {
            label: 'Rasmni faqat Aziz çizdi deyişadi.',
            continueStory: false,
            feedback: 'Har bir döst rasmga öz hissasini qöşdi. Ularning mehnatini ham aytaylik.'
          }
        ]
      }
    ],
    finish: {
      title: 'Birgalikdagi mehnat qadrli.',
      dialogue: 'Döstlar rasmni uçalasi çizganini aytişdi va har birining ismini yozişdi. Birga işlaganda har kimning hissasini tan oliş muhim.',
      linkText: 'Mini-testga ötiş',
      linkHref: '#test'
    }
  },
  {
    id: 'story-change',
    selectorMeta: 'Maktab yoşi',
    selectorTitle: 'Ortiqça qaytim',
    ages: ['7-10'],
    scenes: [
      {
        name: 'Qaytim',
        speaker: 'Kamol',
        title: 'Kamolga köp qaytim berildi.',
        dialogue: 'Kamol dökondan non va sut oldi. Taşqariga çiqib, qaytimni sanadi: beş ming söm ortiqça ekan. Endi nima qilsa böladi?',
        ariaLabel: 'Birinçi vaziyat uçun tanlovlar',
        choices: [
          {
            label: 'Dökonga qaytib, sotuvçiga aytadi.',
            continueStory: true,
            feedback: 'Sotuvçi adaşgan bölişi mumkin. Unga aytilsa, xatoni darrov tuzatadi.',
            reflection: 'Sotuvçi ortiqça pul berganini qanday bilib qoladi?'
          },
          {
            label: 'Pulni özida olib qoladi.',
            continueStory: false,
            feedback: 'Bu pul Kamolniki emas. Keçqurun sotuvçining hisobidan beş ming söm kam çiqadi.',
            reflection: 'Sotuvçining örnida bölsangiz, nimani xohlardingiz?'
          },
          {
            label: 'Pulni yana bir marta sanab köradi.',
            continueStory: true,
            feedback: 'Avval tekşirib oliş yaxşi fikr. Pul rostdan ham ortiqça bölsa, sotuvçiga aytiş mumkin.',
            reflection: 'Hisobni tekşirişda kim yordam bera oladi?'
          }
        ]
      },
      {
        name: 'Döstga javob',
        speaker: 'Aziz',
        title: 'Aziz boşqaça öylaydi.',
        dialogue: 'Aziz: “Sotuvçining özi adaşdi-ku! Kel, bu pulga şirinlik olamiz”, dedi. Kamol nima deb javob beradi?',
        ariaLabel: 'Ikkinçi vaziyat uçun tanlovlar',
        choices: [
          {
            label: '“U adaşgan bölsa ham, bu pul bizniki emas”, deydi.',
            continueStory: true,
            feedback: 'Birovning xatosi uning pulini bizniki qilib qöymaydi. Kamol buni döstiga xotirjam tuşuntirdi.',
            reflection: 'Döstingizga “yöq” deyiş qiyin bölsa, nima deysiz?'
          },
          {
            label: '“Kel, onamdan maslahat söraymiz”, deydi.',
            continueStory: true,
            feedback: 'Ikkilanganda işonçli katta odamdan maslahat söraş mumkin.',
            reflection: 'Siz bunday paytda kimdan maslahat söraysiz?'
          },
          {
            label: '“Mayli, baribir heç kim bilmaydi”, deydi.',
            continueStory: false,
            feedback: 'Heç kim bilmasa ham, pul sotuvçiniki bölib qoladi. Kamolning özi esa buni biladi.',
            reflection: 'Heç kim körmaganda ham halol böliş nega muhim?'
          }
        ]
      },
      {
        name: 'Pulni qaytariş',
        speaker: 'Kamol',
        title: 'Kamol biroz uyaldi.',
        dialogue: 'Kamol dökonga qaytdi. Içkarida odam köp, u gapirişga uyaldi. Pulni qanday qaytarsa böladi?',
        ariaLabel: 'Uçinçi vaziyat uçun tanlovlar',
        choices: [
          {
            label: 'Navbatini kutib, “Keçirasiz, qaytimni köp beribsiz”, deydi.',
            continueStory: true,
            feedback: 'Qisqa va muloyim gap yetarli. Sotuvçi nima bölganini darrov tuşunadi.',
            reflection: 'Şu gapni yana qanday aytiş mumkin?'
          },
          {
            label: 'Akasidan birga kirişni söraydi.',
            continueStory: true,
            feedback: 'Uyalganda yaqin odamdan yordam söraş mumkin. Kamol akasi bilan birga pulni qaytaradi.',
            reflection: 'Uyalganingizda sizga nima yordam beradi?'
          },
          {
            label: 'Pulni peştaxtaga qöyib, indamay çiqib ketadi.',
            continueStory: false,
            feedback: 'Sotuvçi bu pul qayerdan kelganini bilmaydi. Uni boşqa birov olib qöyişi ham mumkin.',
            reflection: 'Sotuvçiga tuşunarli bölişi uçun nima deyiş kerak?'
          }
        ]
      }
    ],
    finish: {
      title: 'Pul egasiga qaytdi.',
      dialogue: 'Kamol beş ming sömni qaytardi. Sotuvçi: “Rahmat, adaşib ketibman”, dedi. Hamma adaşişi mumkin. Rostini aytsak, xatoni birga tuzatamiz.',
      linkText: 'Mini-testga ötiş',
      linkHref: '#test'
    }
  },
  {
    id: 'story-promise',
    selectorMeta: 'Maktab yoşi',
    selectorTitle: 'Va’dada turiş',
    ages: ['7-10'],
    scenes: [
      {
        name: 'Va’da beriş',
        speaker: 'Kamol',
        title: 'Dilnoza va’da berdi.',
        dialogue: 'Kamol: “Ertaga ertak kitobingni olib kelasanmi?” deb söradi. Dilnoza: “Olib kelaman”, dedi. Keçqurun va’dasini unutmaslik uçun nima qilsa böladi?',
        ariaLabel: 'Birinçi vaziyat uçun tanlovlar',
        choices: [
          {
            label: 'Kitobni hoziroq sumkasiga solib qöyadi.',
            continueStory: true,
            feedback: 'Va’dani esda tutişning oson yöli — tayyorgarlikni oldindan köriş.',
            reflection: 'Siz muhim işni unutmaslik uçun nima qilasiz?'
          },
          {
            label: 'Onasidan eslatib qöyişni söraydi.',
            continueStory: true,
            feedback: 'Yaqinlarimizdan yordam sörasak, va’damizni bajariş osonlaşadi.',
            reflection: 'Sizga kim eslatib turişi mumkin?'
          },
          {
            label: '“Ertalab eslarman”, deb öynayveradi.',
            continueStory: false,
            feedback: 'Ertalab şoşib, kitobni unutib qöyişi mumkin. Kamol esa uni kutadi.',
            reflection: 'Sizga berilgan va’da unutilsa, özingizni qanday his qilasiz?'
          }
        ]
      },
      {
        name: 'Rostini aytiş',
        speaker: 'Dilnoza',
        title: 'Kitob uyda qoldi.',
        dialogue: 'Ertalab ukasi kitobni körib, uni öqib berişni söradi. Şoşilinçda kitob uyda qoldi. Dilnoza Kamolga nima deydi?',
        ariaLabel: 'Ikkinçi vaziyat uçun tanlovlar',
        choices: [
          {
            label: '“Keçir, kitob uyda qoldi. Ertaga albatta olib kelaman”, deydi.',
            continueStory: true,
            feedback: 'Dilnoza keçirim söradi va kitobni qaçon olib kelişini aytdi. Endi Kamol nima bölganini biladi.',
            reflection: 'Keçirim söraganda yana nima deyiş mumkin?'
          },
          {
            label: 'Nima bölganini aytib, Kamol bilan birga yeçim izlaydi.',
            continueStory: true,
            feedback: 'Ular bugun boşqa kitob öqişi mumkin. Rostini aytsak, birga yeçim topiş oson.',
            reflection: 'Siz qanday yeçim taklif qilardingiz?'
          },
          {
            label: 'Kamolga körinmaslikka harakat qiladi.',
            continueStory: false,
            feedback: 'Kamol kitobni kutib, xafa bölişi mumkin. U nima bölganini bilmaydi.',
            reflection: 'Dilnozaga gap boşlaşda nima yordam beradi?'
          }
        ]
      },
      {
        name: 'Öylab va’da beriş',
        speaker: 'Aziz',
        title: 'Yana bir va’da.',
        dialogue: 'Aziz: “Menga velosipedingni bir haftaga berib turasanmi?” deb söradi. Dilnoza uydagilar rozi bölişini bilmaydi. Nima deb javob beradi?',
        ariaLabel: 'Uçinçi vaziyat uçun tanlovlar',
        choices: [
          {
            label: '“Avval uydagilardan sörayman, keyin aytaman”, deydi.',
            continueStory: true,
            feedback: 'Va’da berişdan oldin uni bajara olişimizni bilib olamiz.',
            reflection: 'Qaysi narsalar uçun kattalardan ruxsat söraysiz?'
          },
          {
            label: '“Keçir, uni bera olmayman”, deydi.',
            continueStory: true,
            feedback: '“Yöq” deyiş ham mumkin. Bajarib bölmaydigan va’dadan köra oçiq javob yaxşi.',
            reflection: '“Yöq” degan gapni qanday muloyim aytiş mumkin?'
          },
          {
            label: 'Öylab körmay, “Ha, beraman”, deydi.',
            continueStory: false,
            feedback: 'Uydagilar rozi bölmasa, Dilnoza va’dasini bajara olmaydi. Aziz esa umid qilib yuradi.',
            reflection: 'Va’da berişdan oldin nimani öylab köriş kerak?'
          }
        ]
      }
    ],
    finish: {
      title: 'Kitob Kamolga yetib bordi.',
      dialogue: 'Ertasi kuni Dilnoza kitobni olib keldi va Kamol bilan birga öqişdi. Va’da berişdan oldin öylab köramiz. Bajara olmasak, vaqtida aytamiz.',
      linkText: 'Mini-testga ötiş',
      linkHref: '#test'
    }
  },
  {
    id: 'story-fair-play',
    selectorMeta: 'Maktabgaça · kattalar bilan',
    selectorTitle: 'Halol öyin',
    ages: ['5-6'],
    scenes: [
      {
        name: 'Rostini aytiş',
        speaker: 'Kamol',
        title: 'Kamol körib qoldi.',
        dialogue: 'Döstlar bekinmaçoq öynaşyapti. Kamol közini yumib sanayapti. Birdan közini oçib, Dilnoza qayerga yaşiringanini körib qoldi. Endi nima qiladi?',
        ariaLabel: 'Birinçi vaziyat uçun tanlovlar',
        choices: [
          {
            label: '“Men körib qoldim. Boşqa joyga yaşirin”, deydi.',
            continueStory: true,
            feedback: 'Kamol rostini aytdi. Endi öyin yana qiziq böladi.',
            reflection: 'Öyinda rostini aytiş oson böladimi?'
          },
          {
            label: 'Öyinni boşidan boşlaşni söraydi.',
            continueStory: true,
            feedback: 'Qaytadan boşlasak, hamma uçun teng böladi.',
            reflection: 'Siz öyinni qaçon qaytadan boşlagansiz?'
          },
          {
            label: 'Indamay borib, Dilnozani darrov topadi.',
            continueStory: false,
            feedback: 'Dilnoza yaxşi yaşiringan edi. Kamol körib qolganini u bilmaydi.',
            reflection: 'Dilnoza buni bilsa, nima deydi?'
          }
        ]
      },
      {
        name: 'Birga sanaş',
        speaker: 'Dilnoza',
        title: 'Aziz köp yurdi.',
        dialogue: 'Döstlar stol öyini öynaşyapti. Aziz uç katak yurişi kerak edi, tört katak yurdi. Dilnoza buni kördi. U nima qiladi?',
        ariaLabel: 'Ikkinçi vaziyat uçun tanlovlar',
        choices: [
          {
            label: '“Aziz, kel, birga sanaymiz”, deydi.',
            continueStory: true,
            feedback: 'Aziz adaşgan bölişi mumkin. Birga sanasak, xatoni topamiz.',
            reflection: 'Döstingiz adaşsa, unga qanday aytasiz?'
          },
          {
            label: 'Kattadan yordam söraydi.',
            continueStory: true,
            feedback: 'Kelişa olmasak, katta odam yordam beradi.',
            reflection: 'Öyinda sizga kim yordam beradi?'
          },
          {
            label: '“Ğirrom!” deb baqirib, öyinni buzadi.',
            continueStory: false,
            feedback: 'Aziz xafa böladi, öyin ham töxtab qoladi. Uning xatosini xotirjam aytsa böladi.',
            reflection: '“Ğirrom” degan sözni eşitsangiz, sizga qanday böladi?'
          }
        ]
      }
    ],
    finish: {
      title: 'Öyin davom etdi.',
      dialogue: 'Aziz qayta sanab, öyin toşini joyiga qöydi. Hamma xursand böldi va öyin davom etdi. Halol öynasak, hammaga qiziq böladi.',
      linkText: 'Maktab öquvçilari uçun mini-test',
      linkHref: '#test'
    }
  }
];
