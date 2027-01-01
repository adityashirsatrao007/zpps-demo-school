// ─────────────────────────────────────────────────────────────
//  THE ONLY FILE TO EDIT FOR A NEW SCHOOL.
//  Every text has a Marathi (mr) and an English (en) version.
//  After editing, run:  node build.mjs
//  Never put student names, parents' numbers or private documents here.
// ─────────────────────────────────────────────────────────────
const t = (mr, en) => ({ mr, en });

export const school = {
  demo: true, // true = shows the "sample site" strip and keeps the site out of Google
  siteUrl: 'https://adityashirsatrao007.github.io/zpps-demo-school/', // must end with /
  name: t('जि. प. प्राथमिक शाळा, नमुनेवाडी', 'Z.P. Primary School, Namunewadi'),
  board: { mr: ['जि. प. प्राथमिक शाळा', 'नमुनेवाडी'], en: ['Z.P. Primary School', 'Namunewadi'] }, // painted on the building
  place: t('ता. उदाहरणपूर, जि. नमुना', 'Tal. Udaharanpur, Dist. Namuna'),
  tagline: t('पहिली ते पाचवीपर्यंत मराठी माध्यमाचे मोफत आणि आनंददायी शिक्षण, आपल्याच गावात.', 'Free, joyful Marathi-medium schooling from Class 1 to Class 5, right here in the village.'),
  facts: [
    [t('१९६२', '1962'), t('स्थापना', 'Founded')],
    [t('१२४', '124'), t('विद्यार्थी', 'Students')],
    [t('५', '5'), t('शिक्षक', 'Teachers')],
    [t('१ ली ते ५ वी', '1 to 5'), t('इयत्ता', 'Classes')],
  ],
  contact: {
    address: t('जि. प. प्राथमिक शाळा, ग्रामपंचायतीजवळ, मु. पो. नमुनेवाडी, ता. उदाहरणपूर, जि. नमुना ०००००० (महाराष्ट्र)', 'Z.P. Primary School, near the Gram Panchayat, Namunewadi, Tal. Udaharanpur, Dist. Namuna 000000, Maharashtra'),
    phone: '00000 00000',
    whatsapp: '', // e.g. '919812345678'. Empty = WhatsApp asks the visitor whom to send to
    email: 'shala@example.com',
    udise: 'XXXXXXXXXXX',
    mapUrl: '', // paste the school's Google Maps link here
  },
  timings: [
    [t('सोमवार ते शुक्रवार', 'Monday to Friday'), t('सकाळी १०.३० ते सायं. ५.००', '10:30 am to 5:00 pm')],
    [t('शनिवार', 'Saturday'), t('सकाळी ७.३० ते ११.३०', '7:30 am to 11:30 am')],
    [t('रविवार', 'Sunday'), t('सुट्टी', 'Closed')],
  ],

  // Thought for the day, one per weekday starting Sunday
  thoughts: [
    t('हसत खेळत शिकूया.', 'Let us learn while we laugh and play.'),
    t('वाचाल तर वाचाल.', 'Those who read will thrive.'),
    t('थेंबे थेंबे तळे साचे.', 'Drop by drop, a lake is filled.'),
    t('प्रयत्नांती परमेश्वर.', 'Keep trying, and the way will open.'),
    t('एकमेकां साहाय्य करू, अवघे धरू सुपंथ.', 'Let us help one another and walk the good path together.'),
    t('स्वच्छता असे जिथे, आरोग्य वसे तिथे.', 'Where there is cleanliness, there is health.'),
    t('आधी केले, मग सांगितले.', 'First do it, then speak of it.'),
  ],

  // Newest first. id must be unique, in English letters, with no spaces
  notices: [
    { id: 'republic-day', date: '2027-01-01', title: t('प्रजासत्ताक दिन : ध्वजवंदन सकाळी ७.३० वाजता', 'Republic Day: flag hoisting at 7:30 am'), body: t('मंगळवार, २६ जानेवारी रोजी सर्व विद्यार्थ्यांनी पूर्ण गणवेशात सकाळी ७ वाजता शाळेत यावे. पालक आणि ग्रामस्थांनी आवर्जून उपस्थित राहावे.', 'On Tuesday 26 January, all students should reach school by 7 am in full uniform. Parents and villagers are warmly invited.') },
    { id: 'parent-meeting', date: '2026-12-30', title: t('पालक सभा : शनिवार, ९ जानेवारी', 'Parents’ meeting: Saturday 9 January'), body: t('सकाळी ११.३० वाजता आपल्या पाल्याच्या वर्गात. प्रथम सत्राच्या प्रगतीबद्दल वर्गशिक्षकांशी बोलता येईल.', 'At 11:30 am in your child’s classroom. Class teachers will talk with you about first-term progress.') },
    { id: 'balika-din', date: '2026-12-28', title: t('सावित्रीबाई फुले जयंती : भाषण स्पर्धा', 'Savitribai Phule Jayanti: speech contest'), body: t('३ जानेवारीला रविवार असल्याने कार्यक्रम सोमवार, ४ जानेवारी रोजी होईल. सहभागासाठी वर्गशिक्षकांकडे नाव द्यावे.', 'As 3 January is a Sunday, the programme will be held on Monday 4 January. Give your name to your class teacher to take part.') },
    { id: 'health-checkup', date: '2026-12-22', title: t('आरोग्य तपासणी शिबिर : मंगळवार, १२ जानेवारी', 'Health check-up camp: Tuesday 12 January'), body: t('सर्व विद्यार्थ्यांची दात, डोळे आणि वजन-उंची तपासणी होईल. त्या दिवशी कोणीही गैरहजर राहू नये.', 'Teeth, eyes, height and weight will be checked for every student. Please make sure nobody is absent that day.') },
    { id: 'annual-day', date: '2026-12-15', title: t('वार्षिक स्नेहसंमेलन : शनिवार, ३० जानेवारी', 'Annual gathering: Saturday 30 January'), body: t('लेझीम, नाटिका आणि समूहगीतांचा सराव सुरू झाला आहे. कार्यक्रम सायंकाळी ५ वाजता शाळेच्या मैदानावर होईल.', 'Practice for lezim, plays and group songs has begun. The programme starts at 5 pm on the school ground.') },
  ],
  calendar: [
    [t('४ जानेवारी', '4 January'), t('सावित्रीबाई फुले जयंती कार्यक्रम', 'Savitribai Phule Jayanti programme')],
    [t('९ जानेवारी', '9 January'), t('पालक सभा', 'Parents’ meeting')],
    [t('१२ जानेवारी', '12 January'), t('आरोग्य तपासणी शिबिर', 'Health check-up camp')],
    [t('२६ जानेवारी', '26 January'), t('प्रजासत्ताक दिन', 'Republic Day')],
    [t('३० जानेवारी', '30 January'), t('वार्षिक स्नेहसंमेलन', 'Annual gathering')],
    [t('२७ फेब्रुवारी', '27 February'), t('मराठी भाषा गौरव दिन', 'Marathi Language Day')],
  ],

  about: {
    intro: [
      t('१९६२ साली गावकऱ्यांनी दिलेल्या जागेवर दोन खोल्यांपासून ही शाळा सुरू झाली. आज सहा वर्गखोल्या, वाचनालय, डिजिटल वर्ग आणि मोठे मैदान असलेली ही शाळा नमुनेवाडी आणि आसपासच्या वस्त्यांवरील मुलांचे दुसरे घर आहे.', 'The school began in 1962 with two rooms on land given by the villagers. Today it has six classrooms, a library, a digital classroom and a large playground, and is a second home for children from Namunewadi and the hamlets around it.'),
      t('शाळेच्या भिंतीही शिकवतात. मुळाक्षरे, पाढे आणि नकाशे भिंतींवर रंगवलेले आहेत, त्यामुळे मधल्या सुट्टीतही मुले खेळता खेळता शिकतात.', 'Even our walls teach. Letters, times tables and maps are painted on them, so children keep learning as they play during recess.'),
    ],
    message: t('प्रत्येक मूल वेगळे असते आणि प्रत्येकाला शिकण्याची आपली गती असते. ती गती ओळखणे हेच आमचे काम. आपण कधीही शाळेत या, मुलांचे काम पाहा आणि आमच्याशी बोला.', 'Every child is different, and each learns at their own pace. Our job is to find that pace. Visit the school any time, see the children’s work and talk to us.'),
    messageBy: t('सुनीता पाटील, मुख्याध्यापिका', 'Sunita Patil, Headmistress'),
  },
  facilities: [
    [t('डिजिटल वर्ग', 'Digital classroom'), t('मोठ्या पडद्यावर चित्रे, गाणी आणि प्रयोग', 'Pictures, songs and experiments on a big screen')],
    [t('वाचनालय', 'Library'), t('५०० हून अधिक गोष्टींची पुस्तके, घरी नेण्याची सोय', 'Over 500 story books that children can take home')],
    [t('शालेय पोषण आहार', 'School meal'), t('दररोज गरम आणि ताजे जेवण', 'A hot, fresh meal every school day')],
    [t('शुद्ध पिण्याचे पाणी', 'Clean drinking water'), t('फिल्टरचे पाणी आणि हात धुण्याची जागा', 'Filtered water and a handwashing station')],
    [t('स्वतंत्र स्वच्छतागृहे', 'Separate toilets'), t('मुली आणि मुलांसाठी वेगळी, रोज स्वच्छ', 'For girls and boys, cleaned daily')],
    [t('मैदान आणि परसबाग', 'Playground and garden'), t('खो-खो, कबड्डी आणि मुलांनी लावलेल्या भाज्या', 'Kho-kho, kabaddi and vegetables the children grow')],
  ],
  staff: [
    ['staff-1', t('सुनीता पाटील', 'Sunita Patil'), t('मुख्याध्यापिका', 'Headmistress')],
    ['staff-2', t('रमेश जाधव', 'Ramesh Jadhav'), t('इ. ५ वी, गणित', 'Class 5, Maths')],
    ['staff-3', t('वैशाली मोरे', 'Vaishali More'), t('इ. १ ली आणि २ री', 'Classes 1 and 2')],
    ['staff-4', t('संतोष शिंदे', 'Santosh Shinde'), t('इ. ४ थी, क्रीडा', 'Class 4, Sports')],
    ['staff-5', t('अर्चना कांबळे', 'Archana Kamble'), t('इ. ३ री, कला', 'Class 3, Art')],
  ],
  smc: t('शाळा व्यवस्थापन समितीत पालक, शिक्षक आणि ग्रामपंचायत सदस्य असतात. समितीची बैठक दर महिन्याला होते आणि शाळेचे निर्णय त्यात एकत्र घेतले जातात.', 'The School Management Committee brings together parents, teachers and Gram Panchayat members. It meets every month, and decisions about the school are made there together.'),

  // file name in docs/img (without .jpg), caption. The first three also appear on the home page
  gallery: [
    ['lezim', t('वार्षिक स्नेहसंमेलनात लेझीम', 'Lezim at the annual gathering')],
    ['trees', t('एक मूल, एक झाड : वृक्षारोपण', 'One child, one tree: planting day')],
    ['digital', t('डिजिटल वर्गात सूर्यमालेची सफर', 'Touring the solar system in the digital classroom')],
    ['flag', t('प्रजासत्ताक दिनाचे ध्वजवंदन', 'Flag hoisting on Republic Day')],
    ['sports', t('क्रीडा सप्ताहातील धावण्याची शर्यत', 'Running race in sports week')],
    ['reading', t('झाडाखालचा वाचन तास', 'Reading hour under the tree')],
    ['meal', t('एकत्र बसून पोषण आहार', 'Sharing the school meal')],
    ['classroom', t('पाण्याचा पाठ', 'A lesson about water')],
    ['school', t('आपली शाळा', 'Our school')],
  ],

  admission: {
    intro: t('इयत्ता पहिली ते पाचवीसाठी प्रवेश मोफत आहे. कोणतीही प्रवेश परीक्षा नाही.', 'Admission to Classes 1 to 5 is free. There is no entrance test.'),
    steps: [
      [t('शाळेत या', 'Visit the school'), t('शाळेच्या वेळेत मुलासोबत या आणि वर्ग पाहा.', 'Come with your child during school hours and see the classrooms.')],
      [t('अर्ज भरा', 'Fill in the form'), t('अर्ज शाळेत मोफत मिळतो. भरण्यासाठी शिक्षक मदत करतात.', 'The form is free at the school, and a teacher will help you fill it in.')],
      [t('कागदपत्रे द्या', 'Give the documents'), t('खालील कागदपत्रांच्या प्रती जोडा. एखादे नसेल तरी येऊन बोला.', 'Attach copies of the documents listed here. If one is missing, come and talk to us anyway.')],
    ],
    documents: [
      t('मुलाचा जन्म दाखला', 'Child’s birth certificate'), t('आधार कार्डाची प्रत, असल्यास', 'Copy of Aadhaar card, if available'),
      t('पासपोर्ट आकाराचे दोन फोटो', 'Two passport-size photos'), t('आधीच्या शाळेचा दाखला (इ. २ री ते ५ वी)', 'Leaving certificate from the previous school (Classes 2 to 5)'),
    ],
    free: [t('शिक्षण', 'Tuition'), t('पाठ्यपुस्तके', 'Textbooks'), t('गणवेश', 'Uniform'), t('पोषण आहार', 'School meal')],
    faq: [
      [t('पहिलीसाठी वय किती हवे?', 'How old must a child be for Class 1?'), t('वयाची अट शासनाच्या चालू नियमांनुसार असते. जन्म दाखला घेऊन या, आम्ही लगेच सांगू.', 'The age limit follows current government rules. Bring the birth certificate and we will tell you straight away.')],
      [t('वर्षाच्या मध्ये प्रवेश मिळतो का?', 'Can my child join in the middle of the year?'), t('हो. स्थलांतर करून आलेल्या मुलांना वर्षभरात केव्हाही प्रवेश मिळतो.', 'Yes. Children whose families have moved can join at any time of the year.')],
      [t('इंग्रजी शिकवले जाते का?', 'Is English taught?'), t('हो. पहिलीपासून इंग्रजी हा विषय शिकवला जातो.', 'Yes. English is taught as a subject from Class 1.')],
    ],
  },
};
