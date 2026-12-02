const foundGame = document.querySelector('#found-item-game');
const ageButtons = [...foundGame.querySelectorAll('.game-age-select')];
const ageNote = foundGame.querySelector('.game-age-note');
const startButton = foundGame.querySelector('.game-start');
const intro = foundGame.querySelector('.game-intro');
const board = foundGame.querySelector('.game-board');
const progress = foundGame.querySelector('.game-progress');
const question = foundGame.querySelector('.game-question');
const prompt = foundGame.querySelector('.game-prompt');
const choices = foundGame.querySelector('.game-choices');
const feedback = foundGame.querySelector('.game-feedback');
const reflection = foundGame.querySelector('.game-reflection');
const nextButton = foundGame.querySelector('.game-next');
const finish = foundGame.querySelector('.game-finish');
const route = foundGame.querySelector('.game-route');
const restartButton = foundGame.querySelector('.game-restart');
let currentAge = '5-6';
let currentStage = 0;
let selectedActions = [];

const ageGroups = {
  '3-4': {
    note: 'Katta odam matnni öqib bersin. Bola söz bilan, işora yoki tanlov tugmasi orqali javob berishi mumkin.',
    stages: [
      {
        name: 'Topilmani payqaş',
        title: 'Xaltaça topildi.',
        prompt: 'Sayr maydonçasida ismi yöq xaltaça yotibdi. Nima qilamiz?',
        choices: [
          {
            label: 'Tarbiyachiga aytamiz, xaltaçani açmaymiz.',
            safe: true,
            action: 'Xaltaçani açmay, tarbiyaçiga aytdik.',
            feedback: 'Tarbiyachi xaltaçani egasiga qaytarişga yordam bera oladi.',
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
        prompt: 'Tarbiyachi xaltaçani belgilangan joyga qöydi. Egasini kim topishga yordam beradi?',
        choices: [
          {
            label: 'Tarbiyachi egasini topib, xaltaçani qaytaradi.',
            safe: true,
            action: 'Tarbiyachi egasini topib, xaltaçani qaytardi.',
            feedback: 'Mas’ul katta odam egasini aniqlab, buyumni xavfsiz qaytaradi.',
            reflection: 'Egasini topolmasak, tarbiyachi nima qila oladi?'
          },
          {
            label: 'Xaltaçani notaniş kişiga beramiz.',
            safe: false,
            feedback: 'Avval xaltaça kimniki ekanini ishonçli katta odam aniqlashi kerak.',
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
            label: 'Ichida nima borligini körish uçun açamiz.',
            safe: false,
            feedback: 'Xaltaça boşqa kishiniki bölişi mumkin. Uni açmasdan egasini topiş yölini tanlaylik.',
            reflection: 'Xaltaçani kim tekşirishi kerak?'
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
            feedback: 'Topilgan joy va vaqt egasini aniqlashga yordam berishi mumkin.',
            reflection: 'Yana qaysi umumiy ma’lumot yordam beradi?'
          },
          {
            label: 'Pedagog xaltaçani belgilangan xavfsiz joyda saqlaydi.',
            safe: true,
            action: 'Xaltaça pedagog belgilagan xavfsiz joyda saqlandi.',
            feedback: 'Belgilangan joy buyum yöqolib qolmasligiga yordam beradi.',
            reflection: 'Guruhingizda topilmalar qayerda saqlanishi mumkin?'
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
        title: 'Kimniki ekanini bilish.',
        prompt: 'Bir kishi xaltaça öziniki ekanini aytdi. Pedagog nima qilsa böladi?',
        choices: [
          {
            label: 'Pedagog egasidan xaltaçaning umumiy belgisini söraydi.',
            safe: true,
            action: 'Pedagog egasini alohida tekşirib aniqladi.',
            feedback: 'Mas’ul katta odam egasini xususiy tarzda tekşirib, buyumni unga topshiradi.',
            reflection: 'Nega belgilarni hammaga aytib bermaymiz?'
          },
          {
            label: 'Avval pedagogdan yordam söraymiz.',
            safe: true,
            action: 'Egasini aniqlashda pedagog yordam berdi.',
            feedback: 'Pedagog egasini aniqlab, xaltaçani xavfsiz qaytaradi.',
            reflection: 'Buyumni topşirişdan oldin nimani tekşirish kerak?'
          },
          {
            label: 'Xaltaça ichidagilarni hammaga körsatamiz.',
            safe: false,
            feedback: 'Xaltaçani ochib, ichidagini körsatish şaxsiylikka ziyon yetkazishi mumkin.',
            reflection: 'Egasini buyumni ochmasdan qanday aniqlaymiz?'
          }
        ]
      }
    ]
  },
  '7-10': {
    note: 'Jamoa bilan qaror qiling: shaxsiy ma’lumotni oshkor qilmaslik va muassasa tartibiga amal qilishni ham muhokama qiling.',
    stages: [
      {
        name: 'Topilmani payqaş',
        title: 'Egasining ismi yöq.',
        prompt: 'Mubina, Umar va Alihan yölak chetida xaltaça topdi. Egasini bilishmaydi. Dastlabki xavfsiz qadam qaysi?',
        choices: [
          {
            label: 'Xaltaçani açmay, mas’ul pedagogga xabar beramiz.',
            safe: true,
            action: 'Topilma ochilmasdan mas’ul pedagogga xabar berildi.',
            feedback: 'Mas’ul kattaga xabar berish topilmani xavfsiz boshqarishni boshlaydi.',
            reflection: 'Agar pedagog darhol yoningizda bölmasa, nima qilasiz?'
          },
          {
            label: 'Ichidagi buyumlarni chiqarib, egasini taxmin qilamiz.',
            safe: false,
            feedback: 'Xaltaçani ochish buyumga yoki egasining şaxsiyligiga zarar yetkazishi mumkin.',
            reflection: 'Egasini aniqlashni kim xavfsiz tashkil qila oladi?'
          }
        ]
      },
      {
        name: 'Xavfsiz saqlaş',
        title: 'Topilma qayd etildi.',
        prompt: 'Pedagog xaltaçani qabul qildi. Qaysi ma’lumotlar xavfsiz tarzda qayd etilishi mumkin?',
        choices: [
          {
            label: 'Topilgan joy va vaqtni mas’ul kattaga aytamiz.',
            safe: true,
            action: 'Topilgan joy va vaqt mas’ul kattaga bildirildi.',
            feedback: 'Joy va vaqt egasini topişga yordam berishi mumkin; bolalar shaxsiy ma’lumotni tarqatmaydi.',
            reflection: 'Bu ma’lumotlar kimga kerak va nima uçun?'
          },
          {
            label: 'Xaltaçani belgilangan joyda, mas’ul kattada qoldiramiz.',
            safe: true,
            action: 'Topilma mas’ul kattada xavfsiz saqlandi.',
            feedback: 'Mas’ul kattada saqlash buyum yöqolib qolishining oldini oladi.',
            reflection: 'Muassasada bunday buyumlar uchun qanday tartib bölişi kerak?'
          },
          {
            label: 'Xaltaça va egasini ijtimoiy tarmoqda e’lon qilamiz.',
            safe: false,
            feedback: 'Ommaviy e’lon shaxsiy ma’lumotni oshkor qilishi mumkin. Muassasa tartibidan foydalanaylik.',
            reflection: 'Egasini topishda qaysi ma’lumotni ommaga chiqarmaslik kerak?'
          }
        ]
      },
      {
        name: 'Egasini tekşiriş',
        title: 'Taxmin emas, tekşiruv.',
        prompt: 'Xaltaça sörab kelgan kishi bor. Mas’ul katta egasini qanday xavfsiz aniqlaydi?',
        choices: [
          {
            label: 'Egasidan buyumning umumiy belgilarini alohida söraydi.',
            safe: true,
            action: 'Mas’ul katta egasini umumiy belgilar orqali alohida tekşirdi.',
            feedback: 'Oldindan oshkor qilinmagan belgilarni egasidan sörash taxminni tekşirishga yordam beradi.',
            reflection: 'Qaysi belgilarni ommaga aytmaslik kerak?'
          },
          {
            label: 'Buyumning ichidagini avval hammaga aytib beradi.',
            safe: false,
            feedback: 'Ichidagi narsalarni oshkor qilish haqiqiy egani aniqlashni qiyinlaştirishi mumkin.',
            reflection: 'Tekşiruvni qanday qilib xususiy ötkaziş mumkin?'
          }
        ]
      },
      {
        name: 'Egasiga qaytariş',
        title: 'Topilma egasiga qaytdi.',
        prompt: 'Mas’ul katta egasini aniqladi. Yakuniy qadam qanday bo‘ladi?',
        choices: [
          {
            label: 'Pedagog buyumni egasiga topshirib, içki tartib böyicha qayd qiladi.',
            safe: true,
            action: 'Buyum egasiga mas’ul katta orqali qaytarildi.',
            feedback: 'Mas’ul katta buyumni xavfsiz topshiradi va muassasa tartibiga amal qiladi.',
            reflection: 'Topşirilganini qayd etiş nima uçun foydali?'
          },
          {
            label: 'Buyumni egasiman degan birinchi kishiga beramiz.',
            safe: false,
            feedback: 'Faqat aytganiga qarab topshirish yetarli emas. Egasini mas’ul katta tekşiradi.',
            reflection: 'Buyumni topshirishdan oldin kim tekşiradi?'
          }
        ]
      }
    ]
  }
};

function clearResponse() {
  feedback.textContent = '';
  reflection.textContent = '';
  reflection.hidden = true;
  nextButton.hidden = true;
  choices.replaceChildren();
}

function showIntro() {
  currentStage = 0;
  selectedActions = [];
  clearResponse();
  board.hidden = true;
  finish.hidden = true;
  intro.hidden = false;
  ageButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.age === currentAge));
  });
  ageNote.textContent = ageGroups[currentAge].note;
}

function renderStage() {
  const stages = ageGroups[currentAge].stages;
  const stage = stages[currentStage];
  progress.textContent = `${currentStage + 1} / ${stages.length} · ${stage.name}`;
  question.textContent = stage.title;
  prompt.textContent = stage.prompt;
  clearResponse();

  stage.choices.forEach((option) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'game-choice';
    button.setAttribute('aria-pressed', 'false');
    button.textContent = option.label;
    button.addEventListener('click', () => {
      choices.querySelectorAll('.game-choice').forEach((choice) => {
        choice.setAttribute('aria-pressed', String(choice === button));
      });
      selectedActions[currentStage] = option.safe ? option.action : '';
      feedback.textContent = option.feedback;
      reflection.textContent = option.reflection;
      reflection.hidden = false;
      nextButton.hidden = !option.safe;
    });
    choices.append(button);
  });

  question.focus();
}

function startGame() {
  currentStage = 0;
  selectedActions = [];
  intro.hidden = true;
  finish.hidden = true;
  board.hidden = false;
  renderStage();
}

function finishGame() {
  board.hidden = true;
  finish.hidden = false;
  route.replaceChildren();
  selectedActions.forEach((action) => {
    const item = document.createElement('li');
    item.textContent = action;
    route.append(item);
  });
  finish.querySelector('h3').focus();
}

ageButtons.forEach((button) => {
  button.disabled = false;
  button.addEventListener('click', () => {
    if (button.dataset.age === currentAge) return;
    currentAge = button.dataset.age;
    showIntro();
  });
});

startButton.disabled = false;
startButton.addEventListener('click', startGame);
nextButton.addEventListener('click', () => {
  currentStage += 1;
  if (currentStage === ageGroups[currentAge].stages.length) {
    finishGame();
    return;
  }
  renderStage();
});
restartButton.addEventListener('click', startGame);

foundGame.querySelector('.game-age-selector').hidden = false;
showIntro();
