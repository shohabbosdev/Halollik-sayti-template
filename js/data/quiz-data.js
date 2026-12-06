export const QUIZ_QUESTIONS = [
  {
    number: '01',
    name: 'question-1',
    legend: 'Döstingizning qalami sizda qolib ketdi. Nima qilasiz?',
    options: [
      {
        value: 'keep',
        required: true,
        label: 'Qalamni özimda olib qolaman.',
        feedback: 'Qalam döstingizniki. Unga aytiş yoki qalamni işonçli kattaga beriş orqali qaytarişga yordam bera olasiz.'
      },
      {
        value: 'return',
        label: 'Döstimga aytib, qalamini qaytaraman.',
        feedback: 'Döstingizga aytiş qalamni qaytarişga yordam beradi. Agar uni topolmasangiz, işonçli kattadan yordam söraş mumkin.'
      },
      {
        value: 'adult',
        label: 'Döstimni topolmasam, öqituvçiga beraman.',
        feedback: 'Döstingizni topa olmasangiz, qalamni öqituvçiga beriş ham egasiga yetkazişga yordam beradi.'
      }
    ]
  },
  {
    number: '02',
    name: 'question-2',
    legend: 'Darsda xato qildingiz. Nima qilasiz?',
    options: [
      {
        value: 'hide',
        required: true,
        label: 'Xatoni yaşiraman.',
        feedback: 'Xatoni yaşiriş uni tuzatişni qiyinlaştirishi mumkin. İşonçli kattaga aytib, yordam söraş mumkin.'
      },
      {
        value: 'explain',
        label: 'Nima bölganini aytib, qanday tuzatişni sörayman.',
        feedback: 'Nima bölganini aytiş boşqalarga vaziyatni tuşuniş va birga yeçim topişga yordam beradi.'
      },
      {
        value: 'adult',
        label: 'Öqituvçimdan yordam sörayman.',
        feedback: 'Öqituvçingizdan yordam söraş — xatoni birga tuzatişning bir yöli.'
      }
    ]
  },
  {
    number: '03',
    name: 'question-3',
    legend: 'Öyinda bolalar navbat kutmoqda. Sizni navbatsiz oldinga çaqirişdi. Nima qilasiz?',
    options: [
      {
        value: 'wait',
        required: true,
        label: 'Rahmat aytib, navbatimni kutaman.',
        feedback: 'Navbatni kutiş boşqa bolalarga ham imkon berişga yordam beradi.'
      },
      {
        value: 'clarify',
        label: 'Navbat qayerdanligini aniqlashtiraman.',
        feedback: 'Navbat qayerdanligini bilmasangiz, kattadan yoki navbat kutayotganlardan aniqlashtiriş mumkin.'
      },
      {
        value: 'skip',
        label: 'Boşqalardan oldinga ötaman.',
        feedback: 'Navbatsiz ötib ketiş boşqalarning kutişiga sabab bölişi mumkin. Navbatni birga aniqlab olaylik.'
      }
    ]
  }
];
