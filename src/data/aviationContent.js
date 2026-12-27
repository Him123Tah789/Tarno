export const aviationQuotes = [
  {
    en: 'The engine is the heart of an airplane, but the pilot is its soul.',
    nb: 'Motoren er hjertet i et fly, men piloten er sjelen.',
    author: 'Walter Raleigh',
  },
  {
    en: 'Once you have tasted flight, you will forever walk the earth with your eyes turned skyward.',
    nb: 'Når du først har smakt på det å fly, vil du alltid vandre på jorden med blikket vendt mot himmelen.',
    author: 'Leonardo da Vinci',
  },
  {
    en: 'A superior pilot uses their superior judgment to avoid situations that require superior skill.',
    nb: 'En dyktig pilot bruker god dømmekraft for å unngå situasjoner som krever ekstraordinære ferdigheter.',
    author: 'Frank Borman',
  },
  {
    en: 'Aviation is proof that given the will, we have the capacity to achieve the impossible.',
    nb: 'Luftfart er et bevis på at med vilje har vi evnen til å oppnå det umulige.',
    author: 'Eddie Rickenbacker',
  },
  {
    en: 'Every master pilot was once a student looking up at the clouds.',
    nb: 'Hver eneste kaptein var en gang en elev som så opp mot skyene.',
    author: 'SKYBOUND',
  },
  {
    en: 'Discipline on the ground builds confidence in the sky.',
    nb: 'Disiplin på bakken bygger trygghet i luften.',
    author: 'SKYBOUND',
  },
  {
    en: 'The sky is not the limit — it is your home.',
    nb: 'Himmelen er ikke grensen — den er ditt hjem.',
    author: 'SKYBOUND',
  },
  {
    en: 'Preparation turns big dreams into steady flight plans.',
    nb: 'God forberedelse gjør store drømmer til trygge flyplaner.',
    author: 'SKYBOUND',
  },
];

export const aviationFacts = [
  {
    en: 'Air traffic controllers and commercial pilots worldwide use English as their standard international language to keep flights safe.',
    nb: 'Flygeledere og trafikkflygere over hele verden bruker engelsk som internasjonalt standardspråk for å holde flyvninger trygge.',
  },
  {
    en: 'Commercial airliners typically cruise between 30,000 and 42,000 feet (9–13 km), where the air is thinner and aircraft use less fuel.',
    nb: 'Rutefly cruiser vanligvis mellom 30 000 og 42 000 fot (9–13 km), der luften er tynnere og flyene bruker mindre drivstoff.',
  },
  {
    en: 'The wing shape of an airplane creates lift using air pressure differences and angle of attack — a real-life application of physics.',
    nb: 'Vingeformen på et fly skaper løft ved hjelp av trykkforskjeller og angrepsvinkel — ekte fysikk i praksis.',
  },
  {
    en: 'Most modern airliners have a "glass cockpit" with digital screens that combine altitude, airspeed, navigation, and weather radar.',
    nb: 'De fleste moderne passasjerfly har en «glasscockpit» med digitale skjermer som samler høyde, fart, navigasjon og værradar.',
  },
  {
    en: 'The Airbus A350 and Boeing 787 use lightweight carbon-fiber composites for over 50% of their primary structure to save fuel.',
    nb: 'Airbus A350 og Boeing 787 bruker lette karbonfiberkompositter i over 50 % av hovedstrukturen for å spare drivstoff.',
  },
  {
    en: 'Pilots always follow written checklists before takeoff, climb, descent, and landing — even after thousands of hours of flying.',
    nb: 'Piloter følger alltid skriftlige sjekklister før avgang, stigning, nedstigning og landing — selv etter tusenvis av flytimer.',
  },
  {
    en: 'Runway numbers come from their magnetic compass heading divided by 10. Runway 27 points roughly west (270°).',
    nb: 'Rullebanenumre kommer fra den magnetiske kompasskursen delt på 10. Rullebane 27 peker omtrent rett vest (270°).',
  },
  {
    en: 'Jet streams — fast rivers of high-altitude wind — can speed up eastbound flights by over 160 km/h (100 mph).',
    nb: 'Jetstrømmer — raske elver av vind i stor høyde — kan øke farten på flyvninger østover med over 160 km/t.',
  },
];

export const aviationKnowledgeCards = [
  {
    id: 'cessna-172',
    category: 'aircraft',
    badge: { en: 'Trainer Aircraft', nb: 'Skolefly' },
    title: { en: 'Cessna 172 Skyhawk', nb: 'Cessna 172 Skyhawk' },
    summary: {
      en: 'The most popular training aircraft in history — where thousands of student pilots take their very first flight.',
      nb: 'Historiens mest populære skolefly — der tusenvis av pilotelever tar sin aller første flytur.',
    },
    details: {
      en: [
        'Seats: 4 (1 pilot + 3 passengers)',
        'Cruise speed: ~226 km/h (122 knots)',
        'Why pilots love it: Forgiving handling, high wing for great ground visibility, and reliable piston engine.',
      ],
      nb: [
        'Seter: 4 (1 pilot + 3 passasjerer)',
        'Marsjfart: ca. 226 km/t (122 knop)',
        'Hvorfor piloter liker den: Stabil å fly, høyvinget med god sikt mot bakken og pålitelig stempelmotor.',
      ],
    },
    color: '#3989D9',
  },
  {
    id: 'boeing-787',
    category: 'aircraft',
    badge: { en: 'Long-Haul Jet', nb: 'Langdistansefly' },
    title: { en: 'Boeing 787 Dreamliner', nb: 'Boeing 787 Dreamliner' },
    summary: {
      en: 'A modern widebody jet built for long international routes with composite wings and quiet engines.',
      nb: 'Et moderne bredbuksfly laget for lange internasjonale ruter med komposittvinger og stillegående motorer.',
    },
    details: {
      en: [
        'Range: Up to ~14,100 km depending on variant',
        'Cruise speed: ~Mach 0.85 (~903 km/h)',
        'Notable tech: Large dimmable windows, higher cabin humidity, and efficient twin turbofan engines.',
      ],
      nb: [
        'Rekkevidde: opptil ca. 14 100 km avhengig av versjon',
        'Marsjfart: ca. Mach 0,85 (ca. 903 km/t)',
        'Spesiell teknologi: Store dimbare vinduer, bedre kabinluft og effektive twin-turbofanmotorer.',
      ],
    },
    color: '#173B65',
  },
  {
    id: 'airbus-a350',
    category: 'aircraft',
    badge: { en: 'Widebody Jet', nb: 'Bredbuksfly' },
    title: { en: 'Airbus A350', nb: 'Airbus A350' },
    summary: {
      en: 'One of the most advanced passenger jets flying today, famous for its curved winglets and quiet cockpit.',
      nb: 'Et av verdens mest avanserte passasjerfly, kjent for sine buede vinger og stillegående cockpit.',
    },
    details: {
      en: [
        'Range: Up to ~15,000+ km (A350-900 / ULR)',
        'Flight controls: Fly-by-wire digital sidestick system',
        'Structure: Over half carbon-fiber reinforced polymer for lower weight and fuel burn.',
      ],
      nb: [
        'Rekkevidde: opptil 15 000+ km (A350-900 / ULR)',
        'Styresystem: Digitalt fly-by-wire med sidestick',
        'Konstruksjon: Over halvparten karbonfiber for lavere vekt og drivstofforbruk.',
      ],
    },
    color: '#0EA5E9',
  },
  {
    id: 'aerodynamics',
    category: 'concept',
    badge: { en: 'Flight Physics', nb: 'Flyfysikk' },
    title: { en: 'The Four Forces of Flight', nb: 'De fire kreftene i flyvning' },
    summary: {
      en: 'Every airplane balances four forces: Lift, Weight, Thrust, and Drag.',
      nb: 'Hvert fly balanserer fire krefter: Løft, Vekt, Skyvekraft og Luftmotstand.',
    },
    details: {
      en: [
        'Lift pushes up (created by wings moving through air) and opposes Weight (gravity).',
        'Thrust pushes forward (engines/propeller) and opposes Drag (air resistance).',
        'In steady, level flight: Lift = Weight and Thrust = Drag.',
      ],
      nb: [
        'Løft virker oppover (skapes av vingene i luftstrømmen) og motvirker Vekt (tyngdekraft).',
        'Skyvekraft driver flyet fremover (motor/propell) og motvirker Luftmotstand.',
        'I jevn, rett flyvning gjelder: Løft = Vekt og Skyvekraft = Luftmotstand.',
      ],
    },
    color: '#10B981',
  },
  {
    id: 'instruments',
    category: 'concept',
    badge: { en: 'Cockpit Basics', nb: 'Cockpit-grunnlag' },
    title: { en: 'Key Flight Instruments', nb: 'Viktige flyinstrumenter' },
    summary: {
      en: 'The core gauges help pilots fly safely even inside thick clouds with zero outside visibility.',
      nb: 'Hovedinstrumentene hjelper piloter å fly trygt selv inne i tykke skyer uten sikt.',
    },
    details: {
      en: [
        'Airspeed Indicator (speed through air) & Altimeter (height above sea level).',
        'Attitude Indicator (shows wings level, pitch up/down) & Heading Indicator (direction).',
        'Vertical Speed Indicator (climb/descent rate) & Turn Coordinator.',
      ],
      nb: [
        'Fartsmåler (fart gjennom luften) og Høydemåler (høyde over havet).',
        'Kunstig horisont (viser helning og nesestilling) og Kursindikator (retning).',
        'Stige-/synkemåler og Svingkoordinator.',
      ],
    },
    color: '#6366F1',
  },
  {
    id: 'weather',
    category: 'concept',
    badge: { en: 'Meteorology', nb: 'Meteorologi' },
    title: { en: 'Weather & Aviation', nb: 'Vær og luftfart' },
    summary: {
      en: 'Before every flight, pilots study wind, clouds, visibility, and pressure reports called METARs.',
      nb: 'Før hver flyvning studerer piloter vind, skyer, sikt og lufttrykk via rapporter som kalles METAR.',
    },
    details: {
      en: [
        'Headwinds help airplanes take off in a shorter distance.',
        'METAR reports give real-time airport weather; TAF reports forecast upcoming weather.',
        'Turbulence is bumpy air movement — uncomfortable sometimes, but aircraft wings are tested far beyond it.',
      ],
      nb: [
        'Motvind hjelper fly å lette på kortere rullebane.',
        'METAR gir sanntidsvær på flyplassen; TAF er værmelding for kommende timer.',
        'Turbulens er ujevn luftstrøm — kan føles ubehagelig, men flyvinger er bygget for mye mer.',
      ],
    },
    color: '#F59E0B',
  },
];

export const defaultPilotMilestones = [
  { id: 'ms-1', key: 'm1', completed: false, isCustom: false },
  { id: 'ms-2', key: 'm2', completed: false, isCustom: false },
  { id: 'ms-3', key: 'm3', completed: false, isCustom: false },
  { id: 'ms-4', key: 'm4', completed: false, isCustom: false },
  { id: 'ms-5', key: 'm5', completed: false, isCustom: false },
  { id: 'ms-6', key: 'm6', completed: false, isCustom: false },
  { id: 'ms-7', key: 'm7', completed: false, isCustom: false },
  { id: 'ms-8', key: 'm8', completed: false, isCustom: false },
];

export const subjectPresets = [
  { name: { en: 'Mathematics', nb: 'Matematikk' }, color: '#3989D9' },
  { name: { en: 'Physics', nb: 'Fysikk' }, color: '#173B65' },
  { name: { en: 'Chemistry', nb: 'Kjemi' }, color: '#0EA5E9' },
  { name: { en: 'Biology', nb: 'Biologi' }, color: '#10B981' },
  { name: { en: 'English', nb: 'Engelsk' }, color: '#6366F1' },
  { name: { en: 'Norwegian', nb: 'Norsk' }, color: '#EF4444' },
  { name: { en: 'ICT', nb: 'IKT / Teknologi' }, color: '#F59E0B' },
];

export const tarnoPhotos = [
  {
    id: 'birthday-poster',
    src: '/images/tarno/birthday-poster.jpg',
    objectPosition: 'center center',
    tag: { en: 'BIRTHDAY', nb: 'BURSDAG' },
    caption: {
      en: 'Happy Birthday, Future Captain!',
      nb: 'Gratulerer med dagen, fremtidige kaptein!',
    },
  },
  {
    id: 'suit',
    src: '/images/tarno/tarno-suit.jpg',
    objectPosition: 'center 18%',
    tag: { en: 'CAPTAIN', nb: 'KAPTEIN' },
    caption: { en: 'Future Captain Mode', nb: 'Fremtidig kaptein-stil' },
  },
  {
    id: 'dinner',
    src: '/images/tarno/tarno-dinner.jpg',
    objectPosition: 'center 22%',
    tag: { en: 'CELEBRATE', nb: 'FEIRING' },
    caption: { en: 'Steak & Good Vibes', nb: 'God mat og god stemning' },
  },
  {
    id: 'travel',
    src: '/images/tarno/tarno-travel.jpg',
    objectPosition: 'center 15%',
    tag: { en: 'TRAVEL', nb: 'REISE' },
    caption: { en: 'Exploring New Horizons', nb: 'Utforsker nye horisonter' },
  },
  {
    id: 'family-tree',
    src: '/images/tarno/tarno-family-tree.jpg',
    objectPosition: 'center 20%',
    tag: { en: 'CREW', nb: 'FAMILIE' },
    caption: { en: 'Home Crew', nb: 'Hjemmemannskapet' },
  },
  {
    id: 'mom',
    src: '/images/tarno/tarno-mom.jpg',
    objectPosition: 'center 18%',
    tag: { en: 'SUPPORT', nb: 'STØTTE' },
    caption: { en: 'Always Backed by Family', nb: 'Alltid støttet hjemmefra' },
  },
];

export const natoAlphabet = {
  A: 'Alpha',
  B: 'Bravo',
  C: 'Charlie',
  D: 'Delta',
  E: 'Echo',
  F: 'Foxtrot',
  G: 'Golf',
  H: 'Hotel',
  I: 'India',
  J: 'Juliett',
  K: 'Kilo',
  L: 'Lima',
  M: 'Mike',
  N: 'November',
  O: 'Oscar',
  P: 'Papa',
  Q: 'Quebec',
  R: 'Romeo',
  S: 'Sierra',
  T: 'Tango',
  U: 'Uniform',
  V: 'Victor',
  W: 'Whiskey',
  X: 'X-ray',
  Y: 'Yankee',
  Z: 'Zulu',
};

export const callsignWords = [
  'TARNO',
  'PILOT',
  'CAPTAIN',
  'SKYBOUND',
  'RUNWAY',
  'BOEING',
  'AIRBUS',
  'OSLO',
  'CLOUD',
  'WING',
];

export const cockpitQuizQuestions = [
  {
    id: 'q1',
    question: {
      en: 'What are the four forces acting on an airplane in flight?',
      nb: 'Hvilke fire krefter virker på et fly i luften?',
    },
    options: {
      en: ['Lift, Weight, Thrust, Drag', 'Speed, Height, Wind, Fuel', 'Push, Pull, Spin, Drop', 'Gravity, Friction, Heat, Sound'],
      nb: ['Løft, Vekt, Skyvekraft, Luftmotstand', 'Fart, Høyde, Vind, Drivstoff', 'Dytte, Trekk, Spinn, Fall', 'Tyngde, Friksjon, Varme, Lyd'],
    },
    answerIndex: 0,
    explanation: {
      en: 'In steady level flight, Lift balances Weight and Thrust balances Drag.',
      nb: 'I jevn, rett flyvning balanserer Løft mot Vekt, og Skyvekraft mot Luftmotstand.',
    },
  },
  {
    id: 'q2',
    question: {
      en: 'Which language is used internationally by pilots and air traffic control?',
      nb: 'Hvilket språk brukes internasjonalt av piloter og flygeledere?',
    },
    options: {
      en: ['French', 'English', 'Spanish', 'German'],
      nb: ['Fransk', 'Engelsk', 'Spansk', 'Tysk'],
    },
    answerIndex: 1,
    explanation: {
      en: 'English is the ICAO standard international aviation language worldwide.',
      nb: 'Engelsk er det internasjonale standardspråket i luftfart over hele verden.',
    },
  },
  {
    id: 'q3',
    question: {
      en: 'What does Runway 27 mean about the runway direction?',
      nb: 'Hva betyr rullebane 27 om retningen på rullebanen?',
    },
    options: {
      en: ['It is 27 meters wide', 'It points roughly 270° (West)', 'It holds 27 planes', 'It was built in 1927'],
      nb: ['Den er 27 meter bred', 'Den peker omtrent mot 270° (vest)', 'Den har plass til 27 fly', 'Den ble bygget i 1927'],
    },
    answerIndex: 1,
    explanation: {
      en: 'Runway numbers are the magnetic heading rounded to the nearest 10°, divided by 10.',
      nb: 'Rullebanenummeret er den magnetiske kompasskursen rundet av og delt på 10.',
    },
  },
  {
    id: 'q4',
    question: {
      en: 'Which instrument shows an aircraft’s height above sea level?',
      nb: 'Hvilket instrument viser flyets høyde over havet?',
    },
    options: {
      en: ['Altimeter', 'Speedometer', 'Compass', 'Thermometer'],
      nb: ['Høydemåler (altimeter)', 'Fartsmåler', 'Kompass', 'Termometer'],
    },
    answerIndex: 0,
    explanation: {
      en: 'The altimeter measures air pressure outside the plane to calculate altitude.',
      nb: 'Høydemåleren måler lufttrykket utenfor flyet for å beregne høyden.',
    },
  },
  {
    id: 'q5',
    question: {
      en: 'In the NATO phonetic alphabet, what word stands for "T"?',
      nb: 'Hvilket ord står for bokstaven «T» i NATO-alfabetet?',
    },
    options: {
      en: ['Tiger', 'Tower', 'Tango', 'Turbo'],
      nb: ['Tiger', 'Tower', 'Tango', 'Turbo'],
    },
    answerIndex: 2,
    explanation: {
      en: 'T is Tango — the very first letter in Captain Tarno’s name!',
      nb: 'T står for Tango — den første bokstaven i kaptein Tarnos navn!',
    },
  },
  {
    id: 'q6',
    question: {
      en: 'Which aircraft is famous as the world’s most popular student trainer?',
      nb: 'Hvilket fly er verdens mest populære skolefly?',
    },
    options: {
      en: ['Boeing 747', 'Cessna 172 Skyhawk', 'Concorde', 'Airbus A380'],
      nb: ['Boeing 747', 'Cessna 172 Skyhawk', 'Concorde', 'Airbus A380'],
    },
    answerIndex: 1,
    explanation: {
      en: 'Over 44,000 Cessna 172s have been built, making it a classic for learning to fly.',
      nb: 'Over 44 000 Cessna 172 er bygget, og den er en klassiker for pilotelever.',
    },
  },
  {
    id: 'q7',
    question: {
      en: 'Do airplanes prefer taking off into a headwind or a tailwind?',
      nb: 'Foretrekker fly å lette i motvind eller medvind?',
    },
    options: {
      en: ['Headwind (wind from the front)', 'Tailwind (wind from behind)', 'No difference', 'Only sideways wind'],
      nb: ['Motvind (vind forfra)', 'Medvind (vind bakfra)', 'Ingen forskjell', 'Kun sidevind'],
    },
    answerIndex: 0,
    explanation: {
      en: 'A headwind increases airflow over the wings, helping the plane lift off sooner.',
      nb: 'Motvind gir mer luftstrøm over vingene, slik at flyet letter på kortere bane.',
    },
  },
  {
    id: 'q8',
    question: {
      en: 'What is a METAR report in aviation?',
      nb: 'Hva er en METAR-rapport innen luftfart?',
    },
    options: {
      en: ['A meal menu', 'A real-time airport weather report', 'A passenger ticket', 'A baggage tag'],
      nb: ['En matmeny', 'En sanntids værrapport for flyplassen', 'En passasjerbillett', 'En bagasjelapp'],
    },
    answerIndex: 1,
    explanation: {
      en: 'Pilots check METARs before flying to know wind, visibility, clouds, and pressure.',
      nb: 'Piloter sjekker METAR før avgang for å vite vind, sikt, skyer og lufttrykk.',
    },
  },
  {
    id: 'q9',
    question: {
      en: 'Which school subjects are most useful for future pilots?',
      nb: 'Hvilke skolefag er mest nyttige for fremtidige piloter?',
    },
    options: {
      en: ['Art and Music only', 'Math, Physics, and English', 'History only', 'None of them'],
      nb: ['Kun kunst og musikk', 'Matematikk, fysikk og engelsk', 'Kun historie', 'Ingen av dem'],
    },
    answerIndex: 1,
    explanation: {
      en: 'Math, physics, and clear English give you a huge head start in flight school.',
      nb: 'Matematikk, fysikk og god engelsk gir deg et stort forsprang på flyskolen.',
    },
  },
  {
    id: 'q10',
    question: {
      en: 'What does the IATA airport code "OSL" stand for?',
      nb: 'Hvilken flyplass har flyplasskoden «OSL»?',
    },
    options: {
      en: ['Oslo Gardermoen Airport', 'Orlando Airport', 'Osaka Airport', 'Oslo Harbor'],
      nb: ['Oslo lufthavn, Gardermoen', 'Orlando lufthavn', 'Osaka lufthavn', 'Oslo havn'],
    },
    answerIndex: 0,
    explanation: {
      en: 'OSL is Norway’s main international airport, Oslo Airport Gardermoen.',
      nb: 'OSL er Norges hovedflyplass, Oslo lufthavn Gardermoen.',
    },
  },
];

export const birthdayVideos = [
  {
    id: 'takeoff',
    src: '/videos/birthday-takeoff.mp4',
    duration: '0:10',
    title: {
      en: 'Golden Takeoff',
      nb: 'Gylden avgang',
    },
    subtitle: {
      en: 'Happy Birthday, Future Captain! Today is your special day.',
      nb: 'Gratulerer med dagen, fremtidige kaptein! I dag er din dag.',
    },
    downloadName: 'Tarno-Birthday-Golden-Takeoff.mp4',
  },
  {
    id: 'dreams',
    src: '/videos/birthday-dreams.mp4',
    duration: '0:18',
    title: {
      en: 'May Your Dreams Take You Higher',
      nb: 'La drømmene fly høyere',
    },
    subtitle: {
      en: 'Keep dreaming, keep learning, keep flying!',
      nb: 'Fortsett å drømme, lære og fly!',
    },
    downloadName: 'Tarno-Birthday-Dreams-Higher.mp4',
  },
];
