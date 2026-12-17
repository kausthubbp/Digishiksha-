// Karnataka DSERT / KSEAB Curriculum Capsules (Classes 1 to 10)
// Languages: English, Kannada, Hindi

export const CLASSES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export const LANGUAGES = ['English', 'Kannada', 'Hindi'];

export const SUBJECTS = [
  'Science',
  'Mathematics',
  'Social Science',
  'Kannada',
  'Hindi',
  'English',
];

export const CONTENT_TYPES = [
  'Teacher PDF Notes',
  'Digital Book',
  'Study Material',
  'Book Summary',
];

export const INITIAL_RESOURCES = [
  {
    id: 'dsert-10-sci-elec',
    title: 'Electricity — Ohm’s Law, Resistance & Circuits',
    classLevel: 10,
    language: 'English',
    subject: 'Science',
    type: 'Digital Book',
    attribution: 'KSEAB / DSERT Class 10 Science — Chapter 12',
    excerpt:
      'Covers electric current, potential difference, Ohm’s Law (V = IR), series and parallel resistor combinations, and Joule’s Law of heating.',
    content: [
      'Electric current (I) is the rate of flow of electric charge through a conductor, measured in amperes (A). One ampere equals one coulomb of charge flowing per second (I = Q / t).',
      'Potential difference (V) between two points is the work done to move a unit positive charge from one point to the other, measured in volts (V = W / Q) using a voltmeter connected in parallel.',
      'Ohm’s Law states that at constant temperature, the current through a metallic conductor is directly proportional to the potential difference across its ends: V = I × R, where R is resistance measured in ohms (Ω).',
      'Resistors in series share the same current and add directly: R_total = R1 + R2 + R3. Resistors in parallel share the same voltage and follow: 1/R_total = 1/R1 + 1/R2 + 1/R3.',
      'Joule’s Law of Heating states that heat produced in a resistor is H = I²Rt, which explains how electric irons, toasters, and safety fuses work.',
    ],
    keyTakeaways: [
      'SI unit of electric current is Ampere (A); SI unit of resistance is Ohm (Ω).',
      'Ammeter is always connected in series; Voltmeter is always connected in parallel.',
      'Domestic circuits use parallel connections so each appliance gets full voltage independently.',
    ],
    pdfUrl: null,
    quiz: [
      {
        question: 'According to Ohm’s Law at constant temperature, what is the relation between V, I, and R?',
        options: ['V = I / R', 'V = I × R', 'R = V × I', 'I = V × R'],
        correctIndex: 1,
        explanation: 'Ohm’s Law gives V = I × R, so resistance R = V / I.',
      },
      {
        question: 'What is the SI unit of electrical resistance?',
        options: ['Volt (V)', 'Ampere (A)', 'Ohm (Ω)', 'Watt (W)'],
        correctIndex: 2,
        explanation: 'Electrical resistance is measured in ohms, represented by the symbol Ω.',
      },
      {
        question: 'Two resistors of 4 Ω and 6 Ω are connected in series. What is their total resistance?',
        options: ['2.4 Ω', '10 Ω', '24 Ω', '2 Ω'],
        correctIndex: 1,
        explanation: 'In a series circuit, resistances add directly: 4 Ω + 6 Ω = 10 Ω.',
      },
      {
        question: 'Why are household appliances connected in parallel instead of series?',
        options: [
          'To increase total circuit resistance',
          'So each appliance receives full mains voltage and works independently',
          'To stop current from flowing through the fuse',
          'Because parallel wires require no insulation',
        ],
        correctIndex: 1,
        explanation: 'In parallel wiring, switching off or breaking one appliance does not cut off others.',
      },
    ],
  },
  {
    id: 'dsert-9-kan-sahitya',
    title: 'ಹೊಸ ಹಾಡು — ಕಯ್ಯಾರ ಕಿಞ್ಞಣ್ಣ ರೈ (ಗದ್ಯ ಮತ್ತು ಪದ್ಯ ಸಾರಾಂಶ)',
    classLevel: 9,
    language: 'Kannada',
    subject: 'Kannada',
    type: 'Book Summary',
    attribution: 'DSERT 9ನೇ ತರಗತಿ ಪ್ರಥಮ ಭಾಷೆ ಕನ್ನಡ — ಪದ್ಯಭಾಗ',
    excerpt:
      'ಕವಿ ಕಯ್ಯಾರ ಕಿಞ್ಞಣ್ಣ ರೈ ಅವರ "ಹೊಸ ಹಾಡು" ಕವನದ ಭಾವಾರ್ಥ, ಪ್ರಮುಖ ಪದಗಳ ಅರ್ಥ ಮತ್ತು ಪರೀಕ್ಷಾ ಸಿದ್ಧತಾ ಟಿಪ್ಪಣಿಗಳು.',
    content: [
      'ಕಯ್ಯಾರ ಕಿಞ್ಞಣ್ಣ ರೈ ಅವರು ಕಾಸರಗೋಡಿನ ಪ್ರಸಿದ್ಧ ಕನ್ನಡ ಕವಿ, ಸ್ವಾತಂತ್ರ್ಯ ಹೋರಾಟಗಾರ ಮತ್ತು ಕರ್ನಾಟಕ ಏಕೀಕರಣದ ಪ್ರಮುಖ ಧ್ವನಿಯಾಗಿದ್ದರು.',
      '"ಹೊಸ ಹಾಡು" ಕವನದಲ್ಲಿ ಕವಿಯು ಹಳೆಯ ಜಡತ್ವ, ಅಸಮಾನತೆ ಮತ್ತು ಮೂಢನಂಬಿಕೆಗಳನ್ನು ಬಿಟ್ಟು ಹೊಸ ಚೈತನ್ಯ, ಸಮಾನತೆ ಮತ್ತು ಮಾನವೀಯತೆಯ ಹಾಡನ್ನು ಹಾಡಲು ಕರೆ ನೀಡುತ್ತಾರೆ.',
      'ಕನ್ನಡ ನಾಡು-ನುಡಿಯ ಅಭಿಮಾನದೊಂದಿಗೆ ಪ್ರತಿಯೊಬ್ಬ ವಿದ್ಯಾರ್ಥಿಯೂ ಆತ್ಮವಿಶ್ವಾಸ, ಪರಿಶ್ರಮ ಮತ್ತು ಸೇವಾ ಮನೋಭಾವವನ್ನು ಬೆಳೆಸಿಕೊಳ್ಳಬೇಕು ಎಂಬುದು ಈ ಪದ್ಯದ ಕೇಂದ್ರ ಸಂದೇಶವಾಗಿದೆ.',
      'ಪರೀಕ್ಷಾ ದೃಷ್ಟಿಯಿಂದ ಕವಿ ಪರಿಚಯ (ಜನ್ಮಸ್ಥಳ: ಪೆರಡಾಲ, ಕಾಸರಗೋಡು; ಪ್ರಮುಖ ಕೃತಿಗಳು: ಶ್ರೀಮುಖ, ಐಕ್ಯಗಾನ, ಪುನರ್ನವ) ಹಾಗೂ ಪದ್ಯದ ಸಂದರ್ಭ ಸಹಿತ ವಿವರಣೆ ಬಹಳ ಮುಖ್ಯ.',
    ],
    keyTakeaways: [
      'ಕವಿ: ಕಯ್ಯಾರ ಕಿಞ್ಞಣ್ಣ ರೈ (ಜನನ: 1915, ಪೆರಡಾಲ, ಕಾಸರಗೋಡು).',
      'ಪ್ರಮುಖ ಕವನ ಸಂಕಲನಗಳು: ಶ್ರೀಮುಖ, ಐಕ್ಯಗಾನ, ಚೇತನ, ಕೊರಗ.',
      'ಕವನದ ಆಶಯ: ನವಸಮಾಜ ನಿರ್ಮಾಣ, ಸಮಾನತೆ ಮತ್ತು ಹೊಸ ಆಶಾವಾದ.',
    ],
    pdfUrl: null,
    quiz: [
      {
        question: '"ಹೊಸ ಹಾಡು" ಪದ್ಯವನ್ನು ರಚಿಸಿದ ಕನ್ನಡ ಕವಿ ಯಾರು?',
        options: ['ಕುವೆಂಪು', 'ಕಯ್ಯಾರ ಕಿಞ್ಞಣ್ಣ ರೈ', 'ದ.ರಾ. ಬೇಂದ್ರೆ', 'ಜಿ.ಎಸ್. ಶಿವರುದ್ರಪ್ಪ'],
        correctIndex: 1,
        explanation: '"ಹೊಸ ಹಾಡು" ಪದ್ಯದ ಕವಿ ಕಯ್ಯಾರ ಕಿಞ್ಞಣ್ಣ ರೈ.',
      },
      {
        question: 'ಕಯ್ಯಾರ ಕಿಞ್ಞಣ್ಣ ರೈ ಅವರು ಯಾವ ಪ್ರದೇಶದ ಪ್ರಮುಖ ಕನ್ನಡ ಹೋರಾಟಗಾರರಾಗಿದ್ದರು?',
        options: ['ಬೀದರ್', 'ಕಾಸರಗೋಡು', 'ಕೋಲಾರ', 'ಬಳ್ಳಾರಿ'],
        correctIndex: 1,
        explanation: 'ಕಯ್ಯಾರ ಕಿಞ್ಞಣ್ಣ ರೈ ಅವರು ಕಾಸರಗೋಡಿನ ಪೆರಡಾಲ ಗ್ರಾಮದಲ್ಲಿ ಜನಿಸಿದರು.',
      },
      {
        question: '"ಹೊಸ ಹಾಡು" ಕವನದ ಮುಖ್ಯ ಆಶಯವೇನು?',
        options: [
          'ಹಳೆಯ ಜಡತ್ವವನ್ನು ಬಿಟ್ಟು ಹೊಸ ಚೈತನ್ಯ ಮತ್ತು ಸಮಾನತೆಯನ್ನು ತರುವುದು',
          'ಕೇವಲ ಪ್ರಕೃತಿಯ ವರ್ಣನೆ ಮಾಡುವುದು',
          'ಯುದ್ಧದ ಕಥೆಯನ್ನು ವಿವರಿಸುವುದು',
          'ವ್ಯಾಪಾರದ ನಿಯಮಗಳನ್ನು ಹೇಳುವುದು',
        ],
        correctIndex: 0,
        explanation: 'ಸಮಾಜದಲ್ಲಿ ಹೊಸ ಚೈತನ್ಯ, ಸಮಾನತೆ ಮತ್ತು ಪ್ರಗತಿಯ ಆಶಯವನ್ನು ಕವನ ಸಾರುತ್ತದೆ.',
      },
    ],
  },
  {
    id: 'dsert-8-math-mensuration',
    title: 'Mensuration — Area of Polygons, Cylinders & Cubes',
    classLevel: 8,
    language: 'English',
    subject: 'Mathematics',
    type: 'Teacher PDF Notes',
    attribution: 'Smt. Manjula Devi, Govt. High School, Mandya (DSERT Class 8)',
    excerpt:
      'Step-by-step revision sheet covering perimeter and area of trapeziums, surface area of cuboids and cylinders, and volume problems.',
    content: [
      'A trapezium has one pair of parallel sides (a and b) separated by perpendicular height h. Its area is: Area = ½ × (a + b) × h.',
      'For a rhombus with diagonals d1 and d2, the area is ½ × d1 × d2. This is useful when side height is not directly given.',
      'Total Surface Area (TSA) of a cuboid with length l, breadth b, and height h is 2(lb + bh + hl), while its Volume is l × b × h.',
      'For a right circular cylinder with radius r and height h: Curved Surface Area = 2πrh, Total Surface Area = 2πr(r + h), and Volume = πr²h.',
      'Unit conversion reminder for board exams: 1 m³ = 1,000 litres and 1,000 cm³ = 1 litre.',
    ],
    keyTakeaways: [
      'Area of Trapezium = ½ × (sum of parallel sides) × height.',
      'Volume of Cylinder = πr²h (use π = 22/7 unless 3.14 is stated).',
      '1,000 cm³ = 1 litre; 1 m³ = 1,000 litres.',
    ],
    pdfUrl: null,
    quiz: [
      {
        question: 'Find the area of a trapezium whose parallel sides are 10 cm and 14 cm, and height is 6 cm.',
        options: ['48 cm²', '72 cm²', '84 cm²', '144 cm²'],
        correctIndex: 1,
        explanation: 'Area = ½ × (10 + 14) × 6 = ½ × 24 × 6 = 72 cm².',
      },
      {
        question: 'What is the formula for the volume of a right circular cylinder of radius r and height h?',
        options: ['2πrh', 'πr²h', '2πr(r + h)', '⅓πr²h'],
        correctIndex: 1,
        explanation: 'Cylinder volume equals base circle area (πr²) multiplied by height (h).',
      },
      {
        question: 'How many litres of water can a cubical tank of volume 2 m³ hold?',
        options: ['200 litres', '1,000 litres', '2,000 litres', '20,000 litres'],
        correctIndex: 2,
        explanation: 'Since 1 m³ = 1,000 litres, 2 m³ equals 2,000 litres.',
      },
    ],
  },
  {
    id: 'dsert-10-hin-kashmiri',
    title: 'कश्मीरी सेब — प्रेमचंद (पाठ सारांश और प्रश्नोत्तर)',
    classLevel: 10,
    language: 'Hindi',
    subject: 'Hindi',
    type: 'Study Material',
    attribution: 'KSEAB / DSERT Class 10 Third Language Hindi — पाठ 1',
    excerpt:
      'मुंशी प्रेमचंद की कहानी "कश्मीरी सेब" का सरल सारांश, ग्राहक जागरूकता का संदेश, कठिन शब्दार्थ और मुख्य परीक्षा प्रश्न।',
    content: [
      '"कश्मीरी सेब" हिंदी के प्रसिद्ध कथाकार मुंशी प्रेमचंद द्वारा रचित एक शिक्षाप्रद कहानी है। इसमें लेखक ने बाज़ार में खरीदारी करते समय सावधान रहने की सीख दी है।',
      'एक शाम लेखक चौक बाज़ार में कुछ ज़रूरी चीज़ें खरीदने गए। वहाँ एक दुकान पर उन्हें सुंदर, लाल और ताज़े दिखने वाले कश्मीरी सेब दिखाई दिए।',
      'लेखक ने दुकानदार पर भरोसा करके बिना देखे आधा सेर सेब तौलवा लिए। दुकानदार ने चालाकी से सड़े और दाग़दार सेब लिफ़ाफ़े में रख दिए।',
      'अगले दिन सुबह जब लेखक ने सेब निकाले, तो चारों सेब खराब निकले — एक सड़ा हुआ, दूसरा आधा सड़ा, तीसरा पिचका हुआ और चौथे में कीड़े का सुराख था।',
      'कहानी का मुख्य संदेश यह है कि बाज़ार में आँखें बंद करके किसी पर भरोसा नहीं करना चाहिए; सचेत और जागरूक ग्राहक बनना हर नागरिक का कर्तव्य है।',
    ],
    keyTakeaways: [
      'लेखक: मुंशी प्रेमचंद (उपन्यास सम्राट)।',
      'लेखक ने चौक बाज़ार से आधा सेर कश्मीरी सेब खरीदे थे।',
      'मुख्य सीख: खरीदारी करते समय स्वयं वस्तुओं की जाँच अवश्य करें।',
    ],
    pdfUrl: null,
    quiz: [
      {
        question: '"कश्मीरी सेब" कहानी के लेखक कौन हैं?',
        options: ['सूर्यकांत त्रिपाठी निराला', 'मुंशी प्रेमचंद', 'महादेवी वर्मा', 'जयशंकर प्रसाद'],
        correctIndex: 1,
        explanation: '"कश्मीरी सेब" मुंशी प्रेमचंद की प्रसिद्ध कहानी है।',
      },
      {
        question: 'लेखक ने दुकानदार से कितने कश्मीरी सेब खरीदे थे?',
        options: ['एक किलो', 'आधा सेर', 'दो सेर', 'एक दर्जन'],
        correctIndex: 1,
        explanation: 'लेखक ने दुकानदार से आधा सेर कश्मीरी सेब खरीदे थे।',
      },
      {
        question: 'इस पाठ से हमें क्या मुख्य शिक्षा मिलती है?',
        options: [
          'सदैव महँगे फल खरीदने चाहिए',
          'खरीदारी करते समय सावधान और जागरूक रहना चाहिए',
          'सुबह बाज़ार नहीं जाना चाहिए',
          'केवल लिफ़ाफ़े का रंग देखना चाहिए',
        ],
        correctIndex: 1,
        explanation: 'कहानी ग्राहक जागरूकता और सावधानी का महत्व बताती है।',
      },
    ],
  },
  {
    id: 'dsert-7-ss-vijayanagara',
    title: 'Vijayanagara Empire — Heritage, Trade & Administration',
    classLevel: 7,
    language: 'English',
    subject: 'Social Science',
    type: 'Digital Book',
    attribution: 'DSERT Class 7 Social Science — History Unit 4',
    excerpt:
      'Founding of Hampi on the Tungabhadra river by Hakka and Bukka, the golden reign of Krishnadevaraya, and stone architecture.',
    content: [
      'The Vijayanagara Empire was founded in 1336 CE on the southern bank of the Tungabhadra river by Harihara I (Hakka) and Bukka Raya I of the Sangama dynasty, with guidance from Sage Vidyaranya.',
      'Hampi (Vijayanagara) grew into one of the richest cities in medieval Asia. Foreign travellers like Nicolo Conti, Abdur Razzaq, and Domingo Paes praised its wide bazaars, irrigation canals, and stone temples.',
      'Krishnadevaraya (1509–1529 CE) of the Tuluva dynasty was the greatest ruler of Vijayanagara. He wrote Amuktamalyada in Telugu and patronized Kannada, Sanskrit, and Telugu poets including the Ashtadiggajas.',
      'The empire excelled in water management (tanks and aqueducts) and Dravidian temple architecture, seen today at the Vittala Temple stone chariot and the Virupaksha Temple in Hampi.',
    ],
    keyTakeaways: [
      'Founded in 1336 CE by Hakka (Harihara I) and Bukka Raya I on the Tungabhadra river.',
      'Krishnadevaraya belonged to the Tuluva dynasty and promoted literature and irrigation.',
      'Hampi is a UNESCO World Heritage Site in Karnataka.',
    ],
    pdfUrl: null,
    quiz: [
      {
        question: 'On the banks of which river was the Vijayanagara capital Hampi founded?',
        options: ['Kaveri', 'Tungabhadra', 'Krishna', 'Sharavathi'],
        correctIndex: 1,
        explanation: 'Vijayanagara (Hampi) was established along the Tungabhadra river in 1336 CE.',
      },
      {
        question: 'Who founded the Vijayanagara Empire in 1336 CE?',
        options: [
          'Pulakeshin II and Kirtivarman',
          'Harihara I (Hakka) and Bukka Raya I',
          'Mayurasharma and Kakusthavarma',
          'Kempegowda I and II',
        ],
        correctIndex: 1,
        explanation: 'Hakka (Harihara I) and Bukka Raya I founded the Sangama dynasty of Vijayanagara.',
      },
      {
        question: 'Which famous dynasty did Emperor Krishnadevaraya belong to?',
        options: ['Sangama', 'Saluva', 'Tuluva', 'Aravidu'],
        correctIndex: 2,
        explanation: 'Krishnadevaraya (1509–1529 CE) was the most celebrated ruler of the Tuluva dynasty.',
      },
    ],
  },
  {
    id: 'dsert-6-sci-plants-kan',
    title: 'ಸಸ್ಯಗಳನ್ನು ತಿಳಿಯಿರಿ — ಬೇರು, ಕಾಂಡ ಮತ್ತು ಎಲೆಗಳ ಕಾರ್ಯ',
    classLevel: 6,
    language: 'Kannada',
    subject: 'Science',
    type: 'Study Material',
    attribution: 'DSERT 6ನೇ ತರಗತಿ ವಿಜ್ಞಾನ — ಅಧ್ಯಾಯ 7',
    excerpt:
      'ಗಿಡಮೂಲಿಕೆಗಳು, ಪೊದೆಗಳು ಮತ್ತು ಮರಗಳ ವ್ಯತ್ಯಾಸ, ತಾಯಿಬೇರು ಮತ್ತು ತಂತುಬೇರು ಹಾಗೂ ಎಲೆಗಳಲ್ಲಿ ನಡೆಯುವ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ವಿವರಣೆ.',
    content: [
      'ಸಸ್ಯಗಳನ್ನು ಅವುಗಳ ಎತ್ತರ, ಕಾಂಡದ ಗಡಸುತನ ಮತ್ತು ಕೊಂಬೆಗಳ ಆಧಾರದ ಮೇಲೆ ಗಿಡಮೂಲಿಕೆಗಳು (Herbs), ಪೊದೆಗಳು (Shrubs) ಮತ್ತು ಮರಗಳು (Trees) ಎಂದು ಮೂರು ಗುಂಪುಗಳಾಗಿ ವಿಂಗಡಿಸಲಾಗುತ್ತದೆ.',
      'ಬೇರುಗಳು ಸಸ್ಯವನ್ನು ಮಣ್ಣಿನಲ್ಲಿ ದೃಢವಾಗಿ ಹಿಡಿದಿಡುತ್ತವೆ ಮತ್ತು ಮಣ್ಣಿನಿಂದ ನೀರು ಹಾಗೂ ಖನಿಜ ಲವಣಗಳನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತವೆ. ಪ್ರಮುಖವಾಗಿ ತಾಯಿಬೇರು (Tap root) ಮತ್ತು ತಂತುಬೇರು (Fibrous root) ಎಂಬ ಎರಡು ವಿಧಗಳಿವೆ.',
      'ಕಾಂಡವು ಬೇರುಗಳಿಂದ ಹೀರಿಕೊಂಡ ನೀರು ಮತ್ತು ಖನಿಜಗಳನ್ನು ಎಲೆಗಳಿಗೆ ಸಾಗಿಸುವ ದ್ವಿಮುಖ ಮಾರ್ಗದಂತೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
      'ಹಸಿರು ಎಲೆಗಳು ಸೂರ್ಯನ ಬೆಳಕು, ನೀರು ಮತ್ತು ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಬಳಸಿ ತಮ್ಮ ಆಹಾರವನ್ನು ತಯಾರಿಸುತ್ತವೆ. ಈ ಪ್ರಕ್ರಿಯೆಯನ್ನು ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ (Photosynthesis) ಎಂದು ಕರೆಯುತ್ತಾರೆ.',
    ],
    keyTakeaways: [
      'ತಾಯಿಬೇರು ಇರುವ ಸಸ್ಯಗಳಲ್ಲಿ ಜಾಲಬಂಧ ಸಿರಾವಿನ್ಯಾಸ (Reticulate venation) ಕಂಡುಬರುತ್ತದೆ.',
      'ತಂತುಬೇರು ಇರುವ ಸಸ್ಯಗಳಲ್ಲಿ ಸಮಾನಾಂತರ ಸಿರಾವಿನ್ಯಾಸ (Parallel venation) ಕಂಡುಬರುತ್ತದೆ.',
      'ಎಲೆಗಳು ಬಾಷ್ಪವಿಸರ್ಜನೆ ಮೂಲಕ ಹೆಚ್ಚುವರಿ ನೀರನ್ನು ಆವಿಯ ರೂಪದಲ್ಲಿ ಹೊರಹಾಕುತ್ತವೆ.',
    ],
    pdfUrl: null,
    quiz: [
      {
        question: 'ಹಸಿರು ಎಲೆಗಳು ಸೂರ್ಯನ ಬೆಳಕಿನಲ್ಲಿ ಆಹಾರ ತಯಾರಿಸುವ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?',
        options: ['ಬಾಷ್ಪವಿಸರ್ಜನೆ', 'ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ', 'ಉಸಿರಾಟ', 'ಮೊಳಕೆಯೊಡೆಯುವಿಕೆ'],
        correctIndex: 1,
        explanation: 'ಸೂರ್ಯನ ಬೆಳಕು, ನೀರು ಮತ್ತು CO₂ ಬಳಸಿ ಆಹಾರ ತಯಾರಿಸುವ ಪ್ರಕ್ರಿಯೆ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ.',
      },
      {
        question: 'ಮಣ್ಣಿನಿಂದ ನೀರು ಮತ್ತು ಖನಿಜಗಳನ್ನು ಹೀರಿಕೊಳ್ಳುವ ಸಸ್ಯದ ಭಾಗ ಯಾವುದು?',
        options: ['ಹೂವು', 'ಬೇರು', 'ಹಣ್ಣು', 'ಬೀಜ'],
        correctIndex: 1,
        explanation: 'ಬೇರುಗಳು ಸಸ್ಯವನ್ನು ಮಣ್ಣಿನಲ್ಲಿ ನೆಲೆಗೊಳಿಸಿ ನೀರು ಮತ್ತು ಖನಿಜಗಳನ್ನು ಹೀರುತ್ತವೆ.',
      },
      {
        question: 'ಹುಲ್ಲು ಮತ್ತು ಗೋಧಿ ಸಸ್ಯಗಳಲ್ಲಿ ಯಾವ ಬಗೆಯ ಬೇರು ಕಂಡುಬರುತ್ತದೆ?',
        options: ['ತಾಯಿಬೇರು', 'ತಂತುಬೇರು', 'ವಾಯವಿಕ ಬೇರು', 'ಆಸರೆ ಬೇರು'],
        correctIndex: 1,
        explanation: 'ಹುಲ್ಲು, ಭತ್ತ ಮತ್ತು ಗೋಧಿಗಳಲ್ಲಿ ತಂತುಬೇರು (Fibrous root) ಇರುತ್ತದೆ.',
      },
    ],
  },
  {
    id: 'dsert-5-eng-grammar',
    title: 'Everyday English — Nouns, Tenses & Sentence Building',
    classLevel: 5,
    language: 'English',
    subject: 'English',
    type: 'Book Summary',
    attribution: 'DSERT Class 5 Second Language English — Grammar Guide',
    excerpt:
      'Friendly primary-level guide to naming words, action words, simple past and present tenses, and everyday classroom conversations.',
    content: [
      'A Noun is the name of a person, place, animal, or thing — for example: teacher, Mysuru, elephant, and blackboard. Proper nouns like Bengaluru or Kannada always start with a capital letter.',
      'A Verb is an action word that tells us what someone does — such as read, write, plant, or play.',
      'Simple Present Tense talks about daily habits and facts: "Meera reads a library book every evening." Add -s or -es for he, she, or it.',
      'Simple Past Tense talks about completed actions: "Yesterday, our class planted ten saplings in the school garden."',
    ],
    keyTakeaways: [
      'Always begin a sentence and a Proper Noun with a capital letter.',
      'Simple Present describes habits; Simple Past describes finished actions.',
      'End a telling sentence with a full stop (.) and an asking sentence with a question mark (?).',
    ],
    pdfUrl: null,
    quiz: [
      {
        question: 'Which word in this sentence is a Proper Noun? "Ravi lives in Mysuru with his grandmother."',
        options: ['lives', 'Mysuru', 'grandmother', 'with'],
        correctIndex: 1,
        explanation: 'Mysuru (and Ravi) are specific names, so they are Proper Nouns.',
      },
      {
        question: 'Choose the correct Simple Past verb: "Yesterday, we _____ a science chart in class."',
        options: ['make', 'making', 'made', 'makes'],
        correctIndex: 2,
        explanation: '"Made" is the Simple Past form of "make", used with "yesterday".',
      },
      {
        question: 'Which sentence is written correctly in Simple Present Tense?',
        options: [
          'She walk to school every day.',
          'She walks to school every day.',
          'She walking to school every day.',
          'She walked to school tomorrow.',
        ],
        correctIndex: 1,
        explanation: 'With "She", add -s to the verb in Simple Present Tense: "She walks".',
      },
    ],
  },
  {
    id: 'dsert-3-math-fractions',
    title: 'Fractions & Equal Sharing — Halves, Quarters & Everyday Math',
    classLevel: 3,
    language: 'English',
    subject: 'Mathematics',
    type: 'Teacher PDF Notes',
    attribution: 'Sri Ramesh Naik, Govt. Higher Primary School, Dharwad (DSERT Class 3)',
    excerpt:
      'Visual everyday examples using rotis, water bottles, and classroom chalk to understand ½, ¼, and ¾ with ease.',
    content: [
      'A fraction shows an equal part of a whole object or a group of objects. Every share must be the exact same size to be a true fraction.',
      'When 1 whole roti is cut into 2 equal pieces, each piece is called one-half and written as ½. Two halves together make 1 whole (½ + ½ = 1).',
      'When 1 whole paper strip is folded into 4 equal parts, each part is one-quarter (¼). Three such parts together make three-quarters (¾).',
      'In a fraction like ¾, the top number (3) is the Numerator (parts chosen) and the bottom number (4) is the Denominator (total equal parts).',
    ],
    keyTakeaways: [
      'Fractions always mean equal parts of a whole.',
      '2 halves (½ + ½) = 1 whole; 4 quarters (¼ × 4) = 1 whole.',
      'Top number = Numerator; Bottom number = Denominator.',
    ],
    pdfUrl: null,
    quiz: [
      {
        question: 'If a sugarcane stick is cut into 4 equal pieces and you eat 1 piece, what fraction did you eat?',
        options: ['1/2', '1/3', '1/4', '3/4'],
        correctIndex: 2,
        explanation: '1 out of 4 equal pieces is one-quarter, written as 1/4.',
      },
      {
        question: 'In the fraction 3/4, which number is the Denominator?',
        options: ['3', '4', '7', '1'],
        correctIndex: 1,
        explanation: 'The denominator is the bottom number (4), showing total equal parts.',
      },
      {
        question: 'How many quarters (1/4) are needed to make 1 whole mango?',
        options: ['2', '3', '4', '5'],
        correctIndex: 2,
        explanation: 'Four equal quarters (1/4 + 1/4 + 1/4 + 1/4) make 1 whole.',
      },
    ],
  },
];

export const INITIAL_DEMO_SCORES = [
  {
    id: 'score-seed-1',
    student_id: 'demo-classmate-kavya',
    student_name: 'Kavya R.',
    student_class: 10,
    subject: 'Science',
    chapter_title: 'Electricity — Ohm’s Law, Resistance & Circuits',
    score: 4,
    total: 4,
    created_at: '2026-12-06T09:30:00.000Z',
  },
  {
    id: 'score-seed-2',
    student_id: 'demo-classmate-darshan',
    student_name: 'Darshan M.',
    student_class: 8,
    subject: 'Mathematics',
    chapter_title: 'Mensuration — Area of Polygons, Cylinders & Cubes',
    score: 2,
    total: 3,
    created_at: '2026-12-06T11:15:00.000Z',
  },
  {
    id: 'score-seed-3',
    student_id: 'demo-classmate-ananya',
    student_name: 'Ananya S.',
    student_class: 9,
    subject: 'Kannada',
    chapter_title: 'ಹೊಸ ಹಾಡು — ಕಯ್ಯಾರ ಕಿಞ್ಞಣ್ಣ ರೈ (ಗದ್ಯ ಮತ್ತು ಪದ್ಯ ಸಾರಾಂಶ)',
    score: 3,
    total: 3,
    created_at: '2026-12-07T08:45:00.000Z',
  },
  {
    id: 'score-seed-4',
    student_id: 'demo-classmate-rohit',
    student_name: 'Rohit K.',
    student_class: 7,
    subject: 'Social Science',
    chapter_title: 'Vijayanagara Empire — Heritage, Trade & Administration',
    score: 2,
    total: 3,
    created_at: '2026-12-07T14:20:00.000Z',
  },
];

export const INITIAL_DOUBTS = [
  {
    id: 'doubt-seed-1',
    student_id: 'demo-classmate-kavya',
    author_name: 'Kavya R.',
    author_role: 'student',
    class_level: 10,
    subject: 'Science',
    question: 'Why does connecting resistors in parallel decrease the total resistance of a circuit?',
    details:
      'In Chapter 12 Electricity, when I put two 6 Ω resistors in parallel, the answer is 3 Ω. Why is it smaller than either resistor?',
    created_at: '2026-12-06T10:05:00.000Z',
    replies: [
      {
        id: 'reply-seed-1',
        author_name: 'Smt. Lakshmi Narayan',
        author_role: 'teacher',
        teacher_subject: 'Science',
        body: 'Great question, Kavya! Think of electric current like students walking out of a school gate. Two parallel branches act like opening a second gate side by side — more current can flow at the same voltage, so overall opposition (resistance) drops to half (3 Ω).',
        created_at: '2026-12-06T12:10:00.000Z',
      },
    ],
  },
  {
    id: 'doubt-seed-2',
    student_id: 'demo-classmate-darshan',
    author_name: 'Darshan M.',
    author_role: 'student',
    class_level: 8,
    subject: 'Mathematics',
    question: 'When should we use π = 22/7 and when should we use π = 3.14 in Mensuration?',
    details:
      'In exam problems for cylinder volume, sometimes 22/7 cancels cleanly and sometimes decimals appear. Is there a quick rule?',
    created_at: '2026-12-07T09:20:00.000Z',
    replies: [],
  },
];
