export const STORIES = [
  {
    id: 'story',
    ages: ['7-10'],
    selectorMeta: 'Maktab yoşi',
    selectorTitle: 'Topilgan daftar',
    label: 'MAKTAB YOŞI · TOPILGAN DAFTAR',
    scenes: [
      {
        name: 'Topilma',
        speaker: 'DILNOZA',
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
        speaker: 'AZIZ',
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
        speaker: 'KAMOL',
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
    label: 'MAKTABGAÇA · KATTALAR BILAN',
    scenes: [
      {
        name: 'Ruxsat söraş',
        speaker: 'DILNOZA',
        title: 'Azizning maşinasi.',
        dialogue: 'Dilnoza Azizning maşinasi bilan öynagisi keldi. Avval nima qilişi mumkin?',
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
        speaker: 'AZIZ',
        title: 'Maşinaning ğildiragi çiqdi.',
        dialogue: 'Aziz ruxsat berdi. Dilnoza öynayotib maşinani tuşurib yubordi. Ğildiragi çiqdi. Endi nima qilişi mumkin?',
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
    label: 'MAKTAB YOŞI · BIRGALIKDAGI RASM',
    scenes: [
      {
        name: 'Birga işlaş',
        speaker: 'AZIZ',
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
        speaker: 'DILNOZA',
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
        speaker: 'KAMOL',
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
  }
];
