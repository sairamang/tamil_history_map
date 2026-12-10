import * as THREE from 'three';
import './style.css';

const MIN_YEAR = -9999;
const MAX_YEAR = 2026;
const eventPoints = [
  {
    start: MIN_YEAR,
    date: 'c. 10,000 BCE',
    title: 'Deep<br /><em>prehistory</em>',
    description: 'The region’s human story reaches far beyond written records. At this point on the timeline, communities lived through changing post-glacial landscapes; evidence is archaeological and uneven.',
    place: 'Tirunelveli',
    detail: 'Microlithic find area · not evidence of a contemporary city',
    sites: ['tirunelveli'],
  },
  {
    start: -5999,
    date: 'c. 6000–3000 BCE',
    title: 'Small tools,<br /><em>changing lives</em>',
    description: 'Microlithic stone tools are found across the region. Their makers were mobile communities whose lifeways varied with local environments.',
    place: 'Tirunelveli',
    detail: 'Microlithic period · dates vary by site',
    sites: ['tirunelveli'],
  },
  {
    start: -2999,
    date: 'c. 3000–2500 BCE',
    title: 'A long<br /><em>transition</em>',
    description: 'Archaeological records show a gradual shift from microlithic tool traditions toward Neolithic lifeways. In Tamil Nadu, Neolithic communities date to around 2500 BCE.',
    place: 'Palar Valley',
    detail: 'Stone Age transitions · dates vary by site',
    sites: ['palar'],
  },
  {
    start: -1799,
    date: 'c. 1800 BCE onward',
    title: 'Iron Age<br /><em>landscapes</em>',
    description: 'Burial monuments, including urn burials, mark Iron Age communities in parts of Tamil Nadu. Their dates and practices differ between sites.',
    place: 'Adichanallur',
    detail: 'Iron Age · megalithic burial traditions',
    sites: ['adichanallur', 'kodumanal'],
  },
  {
    start: -299,
    date: 'c. 300 BCE–300 CE',
    title: 'Chera, Chola<br />and <em>Pandya</em>',
    description: 'Ashoka’s 3rd-century BCE inscriptions name the Cheras, Cholas and Pandyas. Early Tamil poetry evokes their courts, everyday life and seaborne trade; the Sangam corpus chronology remains debated.',
    place: 'Karur',
    detail: 'Sangam-era literature · chronology debated',
    sites: ['karur', 'madurai', 'korkai', 'puhar', 'urayur'],
  },
  {
    start: 301,
    date: '4th–6th centuries',
    title: 'A period of<br /><em>transition</em>',
    description: 'The evidence for political change is fragmentary. Later sources describe Kalabhra rule, but its chronology and character remain debated as Pandya and Pallava power re-emerged.',
    place: 'Kanchipuram',
    detail: 'Post-Sangam centuries · sources are limited',
    sites: ['kanchipuram', 'madurai'],
  },
  {
    start: 600,
    date: '7th–9th centuries',
    title: 'Pallava and<br /><em>Pandya realms</em>',
    description: 'Pallava power centred on Kanchipuram in the north, while Pandyas ruled from the south and Chera-related powers shaped the western region. Temple building and devotional Tamil poetry reshaped the cultural landscape.',
    place: 'Madurai',
    detail: 'Pallava north · Pandya south',
    sites: ['kanchipuram', 'mamallapuram', 'madurai', 'karur'],
  },
  {
    start: 850,
    date: '9th century onward',
    title: 'The Cholas<br /><em>rise again</em>',
    description: 'The Chola line re-emerged as a major power in the 9th century, eventually displacing Pallava influence and expanding from the Kaveri region.',
    place: 'Thanjavur',
    detail: 'Early medieval Chola heartland',
    sites: ['urayur', 'thanjavur', 'nagapattinam'],
  },
  {
    start: 985,
    date: 'c. 985 CE',
    title: 'Rajaraja’s Chola<br /><em>realm</em>',
    description: 'By 1000, the Cholas were already a major power. Under Rajaraja I (r. c. 985–1014), the Kaveri heartland supported an expanding realm, with temple building and campaigns across southern India.',
    place: 'Thanjavur',
    detail: 'Kaveri delta · Chola heartland',
    sites: ['thanjavur', 'gangaikonda', 'nagapattinam', 'madurai', 'kanchipuram'],
  },
  {
    start: 1010,
    date: 'c. 1010 CE',
    title: 'Brihadisvara<br />at <em>Thanjavur</em>',
    description: 'Rajaraja I’s Brihadisvara Temple was built between 1003 and 1010. Its monumental tower and inscriptions record both royal devotion and the resources of the Chola state.',
    place: 'Thanjavur',
    detail: 'Brihadisvara Temple · consecrated c. 1010',
    sites: ['thanjavur', 'gangaikonda', 'nagapattinam', 'madurai', 'kanchipuram'],
  },
  {
    start: 1025,
    date: 'c. 1025 CE',
    title: 'A new capital<br />rises <em>east</em>',
    description: 'After a northern campaign reaching the Ganges around 1022, Rajendra I established Gangaikonda Cholapuram as a new Chola capital around 1025. It remained an important royal centre for centuries.',
    place: 'Gangaikonda Cholapuram',
    detail: 'New Chola capital · founded c. 1025',
    sites: ['gangaikonda', 'thanjavur', 'nagapattinam', 'madurai', 'kanchipuram'],
  },
  {
    start: 1071,
    date: 'late 11th–12th centuries',
    title: 'A Chola order<br />in <em>change</em>',
    description: 'Chola power continued under successors including Kulottunga I (r. 1070–1122), while alliances and regional influence shifted. Temple patronage and coastal trade remained central to life in the Kaveri region.',
    place: 'Nagapattinam',
    detail: 'Coastal port · Bay of Bengal',
    sites: ['nagapattinam', 'thanjavur', 'gangaikonda', 'madurai', 'kanchipuram'],
  },
  {
    start: 1201,
    date: 'early 13th century',
    title: 'The Pandyas<br />return to <em>power</em>',
    description: 'As Chola authority weakened, Pandya rulers based at Madurai reasserted power. This was a gradual, contested shift through the 13th century—not a single change of rulers.',
    place: 'Madurai',
    detail: 'Pandya centre · southern Tamilakam',
    sites: ['madurai', 'thanjavur', 'nagapattinam', 'gangaikonda', 'gingee'],
  },
  {
    start: 1251,
    date: 'mid-to-late 13th century',
    title: 'A southern<br /><em>ascendancy</em>',
    description: 'Under rulers including Jatavarman Sundara Pandya I (r. c. 1251–1268), Pandya power reached a high point across the south. Chola rule is conventionally dated to its end around 1279, amid continuing regional rivalries.',
    place: 'Madurai',
    detail: 'Pandya capital · peak of 13th-century power',
    sites: ['madurai', 'thanjavur', 'nagapattinam', 'gangaikonda', 'gingee'],
  },
  {
    start: 1301,
    date: '1311–c. 1335',
    title: 'Madurai in<br /><em>transition</em>',
    description: 'A Delhi Sultanate campaign reached the far south in 1311 amid Pandya succession struggles. Around 1335, Jalal al-Din Ahsan Khan declared the Sultanate of Ma’bar independent at Madurai; accounts differ on its exact founding date.',
    place: 'Madurai',
    detail: 'Sultanate of Ma’bar · founded c. 1335',
    sites: ['madurai', 'thanjavur', 'nagapattinam', 'gangaikonda', 'gingee'],
  },
  {
    start: 1371,
    date: '1370s onward',
    title: 'Vijayanagara<br /><em>moves south</em>',
    description: 'Kumara Kampana’s campaigns brought the Madurai Sultanate to an end in the late 1370s. The exact date of Madurai’s capture is debated, but Vijayanagara authority expanded into the Tamil country while local institutions continued under a new political order.',
    place: 'Madurai',
    detail: 'Vijayanagara campaigns · late 14th century',
    sites: ['madurai', 'thanjavur', 'nagapattinam', 'gangaikonda', 'gingee'],
  },
  {
    start: 1529,
    date: '16th century',
    title: 'Nayaka courts<br /><em>take shape</em>',
    description: 'As Vijayanagara authority changed, Nayaka rulers established powerful regional courts, including at Madurai. Their patronage left a lasting mark on temples, cities and the arts.',
    place: 'Madurai',
    detail: 'Madurai Nayaka period · dates are approximate',
    sites: ['madurai', 'thanjavur', 'gingee', 'chennai'],
  },
  {
    start: 1640,
    date: '17th–18th centuries',
    title: 'Coastal powers<br /><em>shift</em>',
    description: 'European trading companies built coastal footholds, including Fort St. George at Madras from 1640. Company influence grew through trade, diplomacy and conflict with regional powers.',
    place: 'Chennai',
    detail: 'Madras · founded as a Company settlement in 1639–40',
    sites: ['chennai', 'arcot', 'thanjavur'],
  },
  {
    start: 1767,
    date: '1767–1799',
    title: 'Mysore and<br /><em>the Company</em>',
    description: 'Four Anglo-Mysore wars drew the East India Company and Mysore into conflict across the south. Coimbatore, Dindigul and the western approaches changed hands or became campaign routes; control shifted repeatedly.',
    place: 'Coimbatore',
    detail: 'Anglo-Mysore Wars · campaigns and shifting control',
    sites: ['coimbatore', 'dindigul', 'salem', 'krishnagiri', 'chennai'],
  },
  {
    start: 1801,
    date: '19th century',
    title: 'Company rule<br /><em>expands</em>',
    description: 'The East India Company extended its administration across much of the Tamil region. Colonial rule transformed land revenue, transport, education and the growth of towns.',
    place: 'Tamil Nadu',
    detail: 'Madras Presidency · colonial administration',
    sites: ['chennai', 'arcot', 'coimbatore', 'madurai'],
  },
  {
    start: 1858,
    date: '1858–1915',
    title: 'A new public<br /><em>world</em>',
    description: 'After power passed to the British Crown in 1858, railways, print and new institutions reshaped public life in the Madras Presidency, alongside continuing colonial inequality.',
    place: 'Chennai',
    detail: 'Madras Presidency · under the British Crown',
    sites: ['chennai', 'madurai', 'coimbatore'],
  },
  {
    start: 1916,
    date: '1916',
    title: 'The Justice<br /><em>Party</em>',
    description: 'The South Indian Liberal Federation, widely known as the Justice Party, was founded in Madras. It became an important force in non-Brahmin political representation and the later Dravidian movement.',
    place: 'Chennai',
    detail: 'Madras · political organizing',
    sites: ['chennai'],
  },
  {
    start: 1925,
    date: '1925 onward',
    title: 'Self-Respect<br /><em>and reform</em>',
    description: 'E. V. Ramasamy launched the Self-Respect Movement, challenging caste hierarchy and social orthodoxy. Tamil language politics and anti-caste movements grew into influential public forces.',
    place: 'Tamil Nadu',
    detail: 'Self-Respect Movement · social reform',
    sites: ['chennai'],
  },
  {
    start: 1947,
    date: '1947–1951',
    title: 'Independence<br /><em>and a new state</em>',
    description: 'India became independent in 1947. The Tamil-speaking region formed part of Madras State, whose boundaries and political institutions changed in the years that followed.',
    place: 'Chennai',
    detail: 'Madras State · independent India',
    sites: ['chennai'],
  },
  {
    start: 1956,
    date: '1956',
    title: 'Borders redrawn<br /><em>by language</em>',
    description: 'The States Reorganisation Act reshaped state boundaries along linguistic lines. The Tamil-speaking core of Madras State took a form closer to today’s Tamil Nadu.',
    place: 'Tamil Nadu',
    detail: 'States Reorganisation · 1956',
    sites: ['chennai'],
  },
  {
    start: 1969,
    date: '1969',
    title: 'Tamil Nadu<br /><em>takes its name</em>',
    description: 'Madras State was officially renamed Tamil Nadu on 14 January 1969. The name means “Tamil country,” linking the modern state to a much older regional and linguistic identity.',
    place: 'Tamil Nadu',
    detail: 'State renamed · 14 January 1969',
    sites: ['chennai', 'madurai', 'coimbatore', 'thanjavur'],
  },
  {
    start: 2000,
    date: '2000',
    title: 'A new<br /><em>millennium</em>',
    description: 'At the turn of the 21st century, Tamil Nadu was a state of the Republic of India, with Chennai as its capital and Tamil as its official language.',
    place: 'Chennai',
    detail: 'Tamil Nadu · turn of the 21st century',
    sites: ['chennai', 'madurai', 'coimbatore', 'thanjavur'],
  },
];
const electionEvents = [
  {
    start: 1952,
    date: '1952 · First Assembly election',
    title: 'A new era<br /><em>of voting</em>',
    description: 'The first post-independence Madras State election used universal adult franchise. Its 375-seat state included territories beyond today’s Tamil Nadu. Congress won the most seats; the CPI and independents each won 62. The DMK did not contest as a party, while a Justice Party remnant won one seat.',
    place: 'Chennai',
    detail: 'Madras State · first election under universal adult franchise',
    sites: ['chennai'],
    election: {
      seats: 375,
      results: [
        { party: 'Congress (INC)', seats: 152, vote: '34.88%' },
        { party: 'Communist Party of India', seats: 62, vote: '13.18%' },
        { party: 'Independents', seats: 62, vote: '23.75%' },
        { party: 'Kisan Mazdoor Praja Party', seats: 35, vote: '9.00%' },
        { party: 'Justice Party', seats: 1, vote: '0.41%' },
      ],
      note: 'Madras State boundaries were larger than today’s Tamil Nadu; DMK-backed candidates ran under other labels.',
      source: 'https://en.wikipedia.org/wiki/1952_Madras_State_Legislative_Assembly_election',
    },
  },
  {
    start: 1957,
    date: '1957 · Assembly election',
    title: 'Congress<br /><em>holds power</em>',
    description: 'Congress retained the Madras State government. The DMK contested through candidates labelled as independents, whose wins are grouped in the independent total.',
    place: 'Chennai',
    detail: 'Madras State Assembly · 205 seats',
    sites: ['chennai'],
    election: {
      seats: 205,
      results: [
        { party: 'Congress (INC)', seats: 151, vote: '45.34%' },
        { party: 'Independents (incl. DMK candidates)', seats: 48, vote: '44.62%' },
        { party: 'Communist Party of India', seats: 4, vote: '7.40%' },
      ],
    },
  },
  {
    start: 1962,
    date: '1962 · Assembly election',
    title: 'The opposition<br /><em>gathers strength</em>',
    description: 'Congress remained the largest party, while the DMK became the principal opposition with 50 seats. The election preceded the major political change of 1967.',
    place: 'Chennai',
    detail: 'Madras State Assembly · 206 seats',
    sites: ['chennai', 'madurai'],
    election: {
      seats: 206,
      results: [
        { party: 'Congress (INC)', seats: 139, vote: '46.14%' },
        { party: 'DMK', seats: 50, vote: '27.10%' },
        { party: 'Swatantra Party', seats: 6, vote: '7.82%' },
      ],
    },
  },
  {
    start: 1967,
    date: '1967 · Assembly election',
    title: 'A political<br /><em>turning point</em>',
    description: 'The DMK defeated Congress and formed the government, beginning a new era in state politics and the growing influence of Dravidian parties.',
    place: 'Chennai',
    detail: 'Madras State Assembly · 234 seats',
    sites: ['chennai', 'madurai', 'coimbatore', 'thanjavur'],
    election: {
      seats: 234,
      results: [
        { party: 'DMK', seats: 137, vote: '40.69%' },
        { party: 'Congress (INC)', seats: 51, vote: '41.10%' },
        { party: 'Swatantra Party', seats: 20, vote: '5.30%' },
      ],
    },
  },
  {
    start: 1971,
    date: '1971 · Assembly election',
    title: 'The DMK<br /><em>returns</em>',
    description: 'The DMK won a second consecutive term. Congress had split into factions, and the Congress (Organisation) became the second-largest party.',
    place: 'Chennai',
    detail: 'Tamil Nadu Assembly · 234 seats',
    sites: ['chennai', 'madurai'],
    election: {
      seats: 234,
      results: [
        { party: 'DMK', seats: 184, vote: '48.58%' },
        { party: 'Congress (Organisation)', seats: 15, vote: '34.99%' },
        { party: 'Communist Party of India', seats: 8, vote: '2.32%' },
      ],
    },
  },
  {
    start: 1977,
    date: '1977 · Assembly election',
    title: 'AIADMK<br /><em>takes office</em>',
    description: 'The AIADMK, founded by M. G. Ramachandran, won its first Assembly election and formed the government. The DMK and Congress were the next largest parties.',
    place: 'Chennai',
    detail: 'Tamil Nadu Assembly · 234 seats',
    sites: ['chennai', 'madurai'],
    election: {
      seats: 234,
      results: [
        { party: 'AIADMK', seats: 130, vote: '30.36%' },
        { party: 'DMK', seats: 48, vote: '24.89%' },
        { party: 'Congress (INC)', seats: 27, vote: '17.50%' },
      ],
    },
  },
  {
    start: 1980,
    date: '1980 · Assembly election',
    title: 'AIADMK<br /><em>continues</em>',
    description: 'The AIADMK retained power. The DMK and Congress (Indira) followed among the largest parties.',
    place: 'Chennai',
    detail: 'Tamil Nadu Assembly · 234 seats',
    sites: ['chennai', 'madurai'],
    election: {
      seats: 234,
      results: [
        { party: 'AIADMK', seats: 129, vote: '38.75%' },
        { party: 'DMK', seats: 37, vote: '22.10%' },
        { party: 'Congress (Indira)', seats: 31, vote: '20.92%' },
      ],
    },
  },
  {
    start: 1984,
    date: '1984 · Assembly election',
    title: 'A third AIADMK<br /><em>term</em>',
    description: 'The AIADMK won another term. Congress secured 61 seats and the DMK 24.',
    place: 'Chennai',
    detail: 'Tamil Nadu Assembly · 234 seats',
    sites: ['chennai', 'madurai'],
    election: {
      seats: 234,
      results: [
        { party: 'AIADMK', seats: 132, vote: '37.03%' },
        { party: 'Congress (INC)', seats: 61, vote: '16.28%' },
        { party: 'DMK', seats: 24, vote: '29.34%' },
      ],
    },
  },
  {
    start: 1989,
    date: '1989 · Assembly election',
    title: 'The DMK<br /><em>returns to power</em>',
    description: 'The DMK formed the government. The AIADMK had split into factions after M. G. Ramachandran’s death; the leading AIADMK faction and Congress were the next largest parties.',
    place: 'Chennai',
    detail: 'Tamil Nadu Assembly · 234 seats',
    sites: ['chennai', 'madurai'],
    election: {
      seats: 234,
      results: [
        { party: 'DMK', seats: 150, vote: '33.18%' },
        { party: 'AIADMK', seats: 29, vote: '21.77%' },
        { party: 'Congress (INC)', seats: 26, vote: '19.83%' },
      ],
    },
  },
  {
    start: 1991,
    date: '1991 · Assembly election',
    title: 'AIADMK<br /><em>returns</em>',
    description: 'The AIADMK won a landslide victory. Congress won 60 seats, while the DMK was reduced to two.',
    place: 'Chennai',
    detail: 'Tamil Nadu Assembly · 234 seats',
    sites: ['chennai', 'madurai'],
    election: {
      seats: 234,
      results: [
        { party: 'AIADMK', seats: 164, vote: '44.39%' },
        { party: 'Congress (INC)', seats: 60, vote: '15.19%' },
        { party: 'DMK', seats: 2, vote: '22.46%' },
      ],
    },
  },
  {
    start: 1996,
    date: '1996 · Assembly election',
    title: 'The DMK<br /><em>sweeps the state</em>',
    description: 'The DMK won a decisive majority. The newly formed Tamil Maanila Congress became the second-largest party, with the CPI also represented.',
    place: 'Chennai',
    detail: 'Tamil Nadu Assembly · 234 seats',
    sites: ['chennai', 'madurai'],
    election: {
      seats: 234,
      results: [
        { party: 'DMK', seats: 173, vote: '42.07%' },
        { party: 'Tamil Maanila Congress', seats: 39, vote: '9.30%' },
        { party: 'Communist Party of India', seats: 8, vote: '2.12%' },
      ],
    },
  },
  {
    start: 2001,
    date: '2001 · Assembly election',
    title: 'AIADMK<br /><em>forms government</em>',
    description: 'The AIADMK won the election, with the DMK and Tamil Maanila Congress among the next largest parties.',
    place: 'Chennai',
    detail: 'Tamil Nadu Assembly · 234 seats',
    sites: ['chennai', 'madurai'],
    election: {
      seats: 234,
      results: [
        { party: 'AIADMK', seats: 132, vote: '31.44%' },
        { party: 'DMK', seats: 31, vote: '30.92%' },
        { party: 'Tamil Maanila Congress', seats: 23, vote: '6.73%' },
      ],
    },
  },
  {
    start: 2006,
    date: '2006 · Assembly election',
    title: 'A coalition<br /><em>government</em>',
    description: 'The DMK became the largest party, but fell short of a majority and formed a government with alliance support. AIADMK and Congress were also among the largest parties.',
    place: 'Chennai',
    detail: 'Tamil Nadu Assembly · 234 seats',
    sites: ['chennai', 'madurai'],
    election: {
      seats: 234,
      results: [
        { party: 'DMK', seats: 96, vote: '26.46%' },
        { party: 'AIADMK', seats: 61, vote: '32.64%' },
        { party: 'Congress (INC)', seats: 34, vote: '8.38%' },
      ],
    },
  },
  {
    start: 2011,
    date: '2011 · Assembly election',
    title: 'AIADMK<br /><em>returns to power</em>',
    description: 'The AIADMK-led alliance won a large majority. The DMDK became the second-largest party, ahead of the DMK.',
    place: 'Chennai',
    detail: 'Tamil Nadu Assembly · 234 seats',
    sites: ['chennai', 'madurai'],
    election: {
      seats: 234,
      results: [
        { party: 'AIADMK', seats: 150, vote: '38.40%' },
        { party: 'DMDK', seats: 29, vote: '7.88%' },
        { party: 'DMK', seats: 23, vote: '22.39%' },
      ],
    },
  },
  {
    start: 2016,
    date: '2016 · Assembly election',
    title: 'AIADMK<br /><em>holds its majority</em>',
    description: 'The AIADMK won consecutive terms for the first time in decades. The DMK and Congress followed among the largest parties.',
    place: 'Chennai',
    detail: 'Tamil Nadu Assembly · 234 seats',
    sites: ['chennai', 'madurai'],
    election: {
      seats: 234,
      results: [
        { party: 'AIADMK', seats: 136, vote: '41.06%' },
        { party: 'DMK', seats: 89, vote: '31.86%' },
        { party: 'Congress (INC)', seats: 8, vote: '6.42%' },
      ],
    },
  },
  {
    start: 2021,
    date: '2021 · Assembly election',
    title: 'The DMK<br /><em>returns</em>',
    description: 'The DMK won the election, ending a decade of AIADMK government. AIADMK won 66 seats and Congress 18.',
    place: 'Chennai',
    detail: 'Tamil Nadu Assembly · 234 seats',
    sites: ['chennai', 'madurai'],
    election: {
      seats: 234,
      results: [
        { party: 'DMK', seats: 133, vote: '37.70%' },
        { party: 'AIADMK', seats: 66, vote: '33.29%' },
        { party: 'Congress (INC)', seats: 18, vote: '4.27%' },
      ],
    },
  },
  {
    start: 2026,
    date: '2026 · Assembly election',
    title: 'A new party<br /><em>leads the house</em>',
    description: 'Tamilaga Vettri Kazhagam (TVK) became the largest party in its first election, winning 108 seats—short of the 118 needed for a majority. DMK won 59 and AIADMK 47.',
    place: 'Chennai',
    detail: 'Tamil Nadu Assembly · 234 seats',
    sites: ['chennai', 'madurai'],
    election: {
      seats: 234,
      results: [
        { party: 'Tamilaga Vettri Kazhagam', seats: 108, vote: '34.92%' },
        { party: 'DMK', seats: 59, vote: '24.19%' },
        { party: 'AIADMK', seats: 47, vote: '21.21%' },
      ],
      note: 'Party seat totals; alliance totals differ.',
      source: 'https://en.wikipedia.org/wiki/2026_Tamil_Nadu_Legislative_Assembly_election',
    },
  },
];
const events = [...eventPoints, ...electionEvents]
  .sort((a, b) => a.start - b.start)
  .map((event, index, timeline) => ({
  ...event,
  end: timeline[index + 1] ? timeline[index + 1].start - 1 : MAX_YEAR,
}));

const sites = [
  { id: 'tirunelveli', name: 'Tirunelveli', lon: 77.7567, lat: 8.7139, color: '#22c55e', detail: 'Microlith finds · regional archaeological record' },
  { id: 'palar', name: 'Palar Valley', lon: 79.2, lat: 12.6, color: '#c084fc', detail: 'Neolithic finds near the Palar River' },
  { id: 'adichanallur', name: 'Adichanallur', lon: 77.82, lat: 8.63, color: '#f43f5e', detail: 'Iron Age burial site · dates vary by context' },
  { id: 'kodumanal', name: 'Kodumanal', lon: 77.47, lat: 11.03, color: '#84cc16', detail: 'Iron Age settlement and burial site' },
  { id: 'karur', name: 'Karur', lon: 78.0766, lat: 10.96, color: '#facc15', detail: 'Early historic centre · Chera association debated' },
  { id: 'korkai', name: 'Korkai', lon: 78.05, lat: 8.65, color: '#3b82f6', detail: 'Pandya port in early Tamil sources' },
  { id: 'puhar', name: 'Puhar (Kaveripattinam)', lon: 79.85, lat: 11.14, color: '#ec4899', detail: 'Chola port · ancient shoreline and site locations vary', labelOffset: [0.18, 0.23] },
  { id: 'urayur', name: 'Uraiyur', lon: 78.68, lat: 10.82, color: '#14b8a6', detail: 'Early Chola centre near modern Tiruchirappalli', labelOffset: [-0.3, -0.18] },
  { id: 'kanchipuram', name: 'Kanchipuram', lon: 79.7036, lat: 12.8185, color: '#fb7185', detail: 'Pallava capital and major religious centre', labelOffset: [-0.45, 0.18] },
  { id: 'mamallapuram', name: 'Mamallapuram', lon: 80.19, lat: 12.62, color: '#6366f1', detail: 'Pallava port and monument complex', labelOffset: [0.3, -0.12] },
  { id: 'thanjavur', name: 'Thanjavur', lon: 79.1378, lat: 10.7867, color: '#f97316', detail: 'Chola capital and Kaveri delta centre' },
  { id: 'gangaikonda', name: 'Gangaikonda Cholapuram', lon: 79.452, lat: 11.203, color: '#a855f7', detail: 'Rajendra I’s Chola capital', labelOffset: [0.3, 0.2] },
  { id: 'nagapattinam', name: 'Nagapattinam', lon: 79.844, lat: 10.767, color: '#06b6d4', detail: 'Bay of Bengal port', labelOffset: [-0.38, -0.2] },
  { id: 'madurai', name: 'Madurai', lon: 78.1198, lat: 9.9252, color: '#ef4444', detail: 'Pandya capital and long-standing urban centre' },
  { id: 'gingee', name: 'Gingee', lon: 79.42, lat: 12.25, color: '#8b5cf6', detail: 'Fort and regional centre in northern Tamil country' },
  { id: 'chennai', name: 'Chennai', lon: 80.2707, lat: 13.0827, color: '#38bdf8', detail: 'Madras · East India Company settlement from 1639–40', labelOffset: [0.3, 0.18] },
  { id: 'arcot', name: 'Arcot', lon: 79.32, lat: 12.91, color: '#a3e635', detail: 'Carnatic political centre' },
  { id: 'coimbatore', name: 'Coimbatore', lon: 76.96, lat: 11.0168, color: '#34d399', detail: 'Kongu region · Anglo-Mysore campaign area' },
  { id: 'dindigul', name: 'Dindigul', lon: 77.96, lat: 10.3673, color: '#f472b6', detail: 'Fortified town contested in 18th-century campaigns' },
  { id: 'salem', name: 'Salem', lon: 78.146, lat: 11.6643, color: '#60a5fa', detail: 'Kongu and Mysore–Company frontier region' },
  { id: 'krishnagiri', name: 'Krishnagiri', lon: 78.22, lat: 12.52, color: '#fb923c', detail: 'Northern frontier and campaign corridor' },
];

const previousEraButton = document.querySelector('#previous-era');
const nextEraButton = document.querySelector('#next-era');
const mapElement = document.querySelector('#map');
const markerMeshes = new Map();
let activeEvent = null;
let activeEventIndex = 0;
let activeSiteId = null;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#101b20');
const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
camera.position.set(0, 0.5, 10.2);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;
mapElement.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffe6c6, 2.2));
const keyLight = new THREE.DirectionalLight(0xffdba8, 3.2);
keyLight.position.set(-3, 5, 8);
scene.add(keyLight);
const rimLight = new THREE.PointLight(0x49b8aa, 15, 11);
rimLight.position.set(4, -2, 4);
scene.add(rimLight);

const mapGroup = new THREE.Group();
scene.add(mapGroup);

const historicalDistrictMeshes = new Map();
const northWestDistricts = [
  'Chengalpattu', 'Chennai', 'Coimbatore', 'Dharmapuri', 'Erode', 'Kallakurichi',
  'Kanchipuram', 'Krishnagiri', 'Namakkal', 'Ranipet', 'Salem', 'The Nilgiris',
  'Tiruppur', 'Tirupathur', 'Thiruvallur', 'Tiruvannamalai', 'Vellore', 'Villupuram',
];
const kaveriDistricts = [
  'Ariyalur', 'Cuddalore', 'Karur', 'Mayiladuthurai', 'Nagapattinam', 'Perambalur',
  'Pudukkottai', 'Thanjavur', 'Thiruvarur', 'Tiruchirappalli',
];
const southernDistricts = [
  'Dindigul', 'Kanniyakumari', 'Madurai', 'Ramanathapuram', 'Sivaganga', 'Theni',
  'Tenkasi', 'Tirunelveli', 'Thoothukudi', 'Virudhunagar',
];
const cholaColor = '#d97706';
const pandyaColor = '#0d9488';
const cheraColor = '#16a34a';
const pallavaColor = '#2563eb';
const mabarColor = '#7c3aed';
const vijayanagaraColor = '#c0265a';
const archaeologicalColor = '#cbd5e1';
const maduraiNayakColor = '#f97316';
const thanjavurNayakColor = '#eab308';
const gingeeNayakColor = '#22c55e';
const marathaColor = '#a855f7';
const mysoreColor = '#dc2626';
const britishColor = '#1e3a8a';
const pudukkottaiColor = '#e879f9';
const contestedColor = '#64748b';
const northernCholaArea = northWestDistricts.concat(kaveriDistricts);
const southernPandyaArea = southernDistricts;
const transitionPandyaArea = southernDistricts.concat(['Pudukkottai', 'Thanjavur', 'Thiruvarur']);
const centralPandyaArea = southernDistricts.concat(kaveriDistricts);
const northernDistricts = [
  'Chengalpattu', 'Chennai', 'Dharmapuri', 'Kallakurichi', 'Kanchipuram',
  'Krishnagiri', 'Ranipet', 'Thiruvallur', 'Tirupathur', 'Tiruvannamalai',
  'Vellore', 'Villupuram',
];
const konguDistricts = ['Coimbatore', 'Erode', 'Karur', 'Namakkal', 'The Nilgiris', 'Tiruppur'];
const earlyCheraArea = konguDistricts;
const earlyCholaArea = [
  'Ariyalur', 'Cuddalore', 'Mayiladuthurai', 'Nagapattinam', 'Perambalur',
  'Pudukkottai', 'Thanjavur', 'Thiruvarur', 'Tiruchirappalli',
];
const pallavaArea = northernDistricts;
const allTamilDistricts = [...new Set(northWestDistricts.concat(kaveriDistricts, southernDistricts))];
const companyArea = allTamilDistricts.filter((district) => district !== 'Pudukkottai');
const historyStages = [
  {
    start: MIN_YEAR,
    end: -6000,
    zones: [
      { label: 'Microlithic find area · Tirunelveli', color: archaeologicalColor, districts: ['Tirunelveli'] },
    ],
    note: 'Find areas only; these are not political borders or evidence of contemporary cities.',
  },
  {
    start: -5999,
    end: -3000,
    zones: [
      { label: 'Microlithic finds · archaeological sites', color: archaeologicalColor, districts: ['Thiruvallur', 'Tirunelveli'] },
    ],
    note: 'Archaeological find areas only; dates and distributions vary by site.',
  },
  {
    start: -2999,
    end: -1800,
    zones: [
      { label: 'Neolithic finds · Palar valley', color: archaeologicalColor, districts: ['Kanchipuram', 'Ranipet', 'Vellore'] },
    ],
    note: 'Archaeological find areas only; not a Neolithic political territory.',
  },
  {
    start: -1799,
    end: -300,
    zones: [
      { label: 'Iron Age / megalithic site areas', color: archaeologicalColor, districts: ['Coimbatore', 'Erode', 'Kanchipuram', 'Tirunelveli', 'Tiruppur', 'Thoothukudi', 'Villupuram'] },
    ],
    note: 'Burial and settlement sites are shown as find areas, not borders.',
  },
  {
    start: -299,
    end: 300,
    zones: [
      { label: 'Chera sphere · western region', color: cheraColor, districts: earlyCheraArea },
      { label: 'Chola sphere · Kaveri region', color: cholaColor, districts: earlyCholaArea },
      { label: 'Pandya sphere · south', color: pandyaColor, districts: southernPandyaArea },
    ],
    note: 'Approximate spheres within today’s state; historical realms extended beyond this map.',
  },
  {
    start: 600,
    end: 849,
    zones: [
      { label: 'Pallava realm · north', color: pallavaColor, districts: pallavaArea },
      { label: 'Chera / Kongu region · west', color: cheraColor, districts: earlyCheraArea },
      { label: 'Pandya realm · south', color: pandyaColor, districts: southernPandyaArea },
    ],
    note: 'Regional spheres are schematic; historic borders were not modern district lines.',
  },
  {
    start: 850,
    end: 999,
    zones: [
      { label: 'Pallava realm · north', color: pallavaColor, districts: pallavaArea },
      { label: 'Chola resurgence · Kaveri', color: cholaColor, districts: earlyCholaArea },
      { label: 'Chera / Kongu region · west', color: cheraColor, districts: earlyCheraArea },
      { label: 'Pandya realm · south', color: pandyaColor, districts: southernPandyaArea },
    ],
    note: 'Approximate regional spheres during a period of shifting alliances.',
  },
  {
    start: 1000,
    end: 1199,
    zones: [
      { label: 'Chola realm · core and northern reach', color: cholaColor, districts: northernCholaArea },
      { label: 'Pandya heartland · subordinate/contested', color: pandyaColor, districts: southernPandyaArea },
    ],
    note: 'Approximate influence within today’s district map.',
  },
  {
    start: 1200,
    end: 1250,
    zones: [
      { label: 'Chola realm · north and central', color: cholaColor, districts: northWestDistricts.concat(['Ariyalur', 'Karur', 'Perambalur', 'Tiruchirappalli', 'Cuddalore', 'Mayiladuthurai', 'Nagapattinam']) },
      { label: 'Pandya resurgence · south and delta', color: pandyaColor, districts: transitionPandyaArea },
    ],
    note: 'The Chola–Pandya transition was gradual and contested.',
  },
  {
    start: 1251,
    end: 1278,
    zones: [
      { label: 'Pandya expansion · south and Kaveri region', color: pandyaColor, districts: centralPandyaArea },
      { label: 'Chola remnant / contested north', color: cholaColor, districts: northWestDistricts },
    ],
    note: 'Schematic reach; the Chola line ends c. 1279.',
  },
  {
    start: 1279,
    end: 1300,
    zones: [
      { label: 'Pandya ascendancy', color: pandyaColor, districts: northWestDistricts.concat(kaveriDistricts, southernDistricts) },
    ],
    note: 'Pandya power reached its 13th-century high point.',
  },
  {
    start: 1301,
    end: 1334,
    zones: [
      { label: 'Contested Pandya successor states', color: contestedColor, districts: northernCholaArea.concat(southernDistricts) },
    ],
    note: 'Succession conflicts; borders are especially uncertain.',
  },
  {
    start: 1335,
    end: 1377,
    zones: [
      { label: 'Ma’bar / Madurai Sultanate · approximate sphere', color: mabarColor, districts: centralPandyaArea },
      { label: 'Other regional powers', color: contestedColor, districts: northWestDistricts },
    ],
    note: 'Extent and dates vary across historical accounts.',
  },
  {
    start: 1378,
    end: 1500,
    zones: [
      { label: 'Vijayanagara authority · broad regional reach', color: vijayanagaraColor, districts: northernCholaArea.concat(southernDistricts) },
    ],
    note: 'A broad sphere of authority, not a surveyed border.',
  },
  {
    start: 1501,
    end: 1528,
    zones: [
      { label: 'Vijayanagara authority · broad regional reach', color: vijayanagaraColor, districts: allTamilDistricts },
    ],
    note: 'A broad sphere of authority, not a surveyed border.',
  },
  {
    start: 1529,
    end: 1649,
    zones: [
      { label: 'Gingee Nayaka sphere · north', color: gingeeNayakColor, districts: northernDistricts },
      { label: 'Thanjavur Nayaka sphere · Kaveri', color: thanjavurNayakColor, districts: kaveriDistricts },
      { label: 'Madurai Nayaka sphere · south', color: maduraiNayakColor, districts: southernDistricts },
    ],
    note: 'Nayaka spheres are approximate; their territories changed over time.',
  },
  {
    start: 1650,
    end: 1766,
    zones: [
      { label: 'Thanjavur Maratha kingdom · delta', color: marathaColor, districts: kaveriDistricts },
      { label: 'Regional successor states · uncertain reach', color: contestedColor, districts: northernDistricts.concat(southernDistricts) },
    ],
    note: 'Power was divided among successor states; these are not precise boundaries.',
  },
  {
    start: 1767,
    end: 1800,
    zones: [
      { label: 'Mysore sphere / campaign region', color: mysoreColor, districts: ['Coimbatore', 'Dindigul', 'Erode', 'Salem'] },
      { label: 'East India Company · Madras environs', color: britishColor, districts: ['Chengalpattu', 'Chennai', 'Kanchipuram', 'Thiruvallur'] },
      { label: 'Mysore–Company frontier / campaigns', color: contestedColor, districts: ['Dharmapuri', 'Krishnagiri', 'Ranipet', 'Tirupathur', 'Tiruvannamalai', 'Vellore'] },
    ],
    note: 'Anglo-Mysore campaign areas; control shifted repeatedly, not fixed borders.',
  },
  {
    start: 1801,
    end: 1947,
    zones: [
      { label: 'Madras Presidency · British administration', color: britishColor, districts: companyArea },
      { label: 'Pudukkottai · princely state', color: pudukkottaiColor, districts: ['Pudukkottai'] },
    ],
    note: 'The Madras Presidency extended well beyond this map; Pudukkottai retained princely status.',
  },
];

function getDistrictRings(geometry) {
  if (geometry.type === 'Polygon') return geometry.coordinates;
  if (geometry.type === 'MultiPolygon') return geometry.coordinates.flat();
  throw new Error(`Unsupported district geometry: ${geometry.type}`);
}

const districtMeshes = [];
let districtBoundaryMesh;
let selectedDistrictName = null;
let hoveredDistrictName = null;

async function initializeDistrictMap() {
  const districtResponse = await fetch(`${import.meta.env.BASE_URL}data/tamil-nadu-districts.geojson`);
  if (!districtResponse.ok) {
    throw new Error(`Could not load Tamil Nadu district boundaries (${districtResponse.status}).`);
  }
  const districtCollection = await districtResponse.json();
  const districtFeatures = districtCollection.features;
  if (!Array.isArray(districtFeatures) || districtFeatures.length !== 38) {
    throw new Error(`Expected 38 Tamil Nadu districts; received ${districtFeatures?.length ?? 0}.`);
  }

  const districtCoordinates = districtFeatures.flatMap((feature) => getDistrictRings(feature.geometry).flat());
  const bounds = districtCoordinates.reduce((value, [longitude, latitude]) => ({
    minLongitude: Math.min(value.minLongitude, longitude),
    maxLongitude: Math.max(value.maxLongitude, longitude),
    minLatitude: Math.min(value.minLatitude, latitude),
    maxLatitude: Math.max(value.maxLatitude, latitude),
  }), { minLongitude: Infinity, maxLongitude: -Infinity, minLatitude: Infinity, maxLatitude: -Infinity });
  const centerLongitude = (bounds.minLongitude + bounds.maxLongitude) / 2;
  const centerLatitude = (bounds.minLatitude + bounds.maxLatitude) / 2;
  const mapScale = 0.86;
  const longitudeScale = Math.cos(THREE.MathUtils.degToRad(centerLatitude));
  const projectCoordinate = ([longitude, latitude]) => new THREE.Vector2(
    (longitude - centerLongitude) * mapScale * longitudeScale,
    (latitude - centerLatitude) * mapScale,
  );
  const districtColors = ['#d3b982', '#b9bd8f', '#d9a77d', '#a9beb1', '#ccb1a7', '#b2b9cb', '#d0c28d', '#b9a789'];
  const boundaryPositions = [];

  function addDistrictBoundary(ring) {
    const points = ring.map((coordinate) => projectCoordinate(coordinate));
    const halfWidth = 0.007;
    for (let index = 0; index < points.length; index += 1) {
      const start = points[index];
      const end = points[(index + 1) % points.length];
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const length = Math.hypot(dx, dy);
      if (length < 0.000001) continue;
      const nx = (-dy / length) * halfWidth;
      const ny = (dx / length) * halfWidth;
      const z = 0.025;
      boundaryPositions.push(
        start.x + nx, start.y + ny, z,
        start.x - nx, start.y - ny, z,
        end.x + nx, end.y + ny, z,
        end.x + nx, end.y + ny, z,
        start.x - nx, start.y - ny, z,
        end.x - nx, end.y - ny, z,
      );
    }
  }

  function makeDistrictShape(rings) {
    const shape = new THREE.Shape();
    rings[0].forEach((coordinate, index) => {
      const point = projectCoordinate(coordinate);
      if (index === 0) shape.moveTo(point.x, point.y);
      else shape.lineTo(point.x, point.y);
    });
    shape.closePath();
    shape.holes = rings.slice(1).map((ring) => {
      const hole = new THREE.Path();
      ring.forEach((coordinate, index) => {
        const point = projectCoordinate(coordinate);
        if (index === 0) hole.moveTo(point.x, point.y);
        else hole.lineTo(point.x, point.y);
      });
      hole.closePath();
      return hole;
    });
    return shape;
  }

  for (const [index, feature] of districtFeatures.entries()) {
    const ringsByPolygon = feature.geometry.type === 'Polygon'
      ? [feature.geometry.coordinates]
      : feature.geometry.coordinates;
    const shapes = ringsByPolygon.map(makeDistrictShape);
    const district = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shapes, { depth: 0.14, bevelEnabled: false }),
      new THREE.MeshStandardMaterial({ color: districtColors[index % districtColors.length], roughness: 0.92, side: THREE.DoubleSide }),
    );
    district.position.z = -0.15;
    district.userData.districtName = feature.properties.district;
    district.userData.baseColor = districtColors[index % districtColors.length];
    mapGroup.add(district);
    districtMeshes.push(district);

    const historicalDistrict = new THREE.Mesh(
      district.geometry,
      new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.82, depthWrite: false, side: THREE.DoubleSide }),
    );
    historicalDistrict.position.z = -0.125;
    historicalDistrict.visible = false;
    historicalDistrict.renderOrder = 1;
    historicalDistrict.userData.districtName = feature.properties.district;
    mapGroup.add(historicalDistrict);
    historicalDistrictMeshes.set(feature.properties.district, historicalDistrict);

    for (const ring of getDistrictRings(feature.geometry)) {
      addDistrictBoundary(ring);
    }
  }

  const boundaryGeometry = new THREE.BufferGeometry();
  boundaryGeometry.setAttribute('position', new THREE.Float32BufferAttribute(boundaryPositions, 3));
  boundaryGeometry.computeVertexNormals();
  districtBoundaryMesh = new THREE.Mesh(
    boundaryGeometry,
    new THREE.MeshBasicMaterial({ color: '#263c35', side: THREE.DoubleSide }),
  );
  districtBoundaryMesh.renderOrder = 3;
  mapGroup.add(districtBoundaryMesh);

  for (const site of sites) {
    const point = projectCoordinate([site.lon, site.lat]);
    site.x = point.x;
    site.y = point.y;
  }

  const markerMaterial = new THREE.MeshStandardMaterial({ color: '#f1ba6d', emissive: '#9f5525', emissiveIntensity: 0.45, roughness: 0.38 });
  const markerGeometry = new THREE.SphereGeometry(0.075, 18, 14);
  for (const site of sites) {
    const pin = new THREE.Mesh(markerGeometry, markerMaterial.clone());
    pin.position.set(site.x, site.y, 0.18);
    pin.userData.siteId = site.id;
    pin.userData.baseScale = 1;
    pin.material.color.set(site.color);
    mapGroup.add(pin);
    markerMeshes.set(site.id, pin);

    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.095, 0.12, 32),
      new THREE.MeshBasicMaterial({ color: site.color, transparent: true, opacity: 0.6, side: THREE.DoubleSide }),
    );
    halo.position.set(site.x, site.y, 0.17);
    halo.userData.siteId = site.id;
    halo.userData.isHalo = true;
    mapGroup.add(halo);
    markerMeshes.set(`${site.id}-halo`, halo);

    const label = makeLabel(site.name);
    const [labelOffsetX, labelOffsetY] = site.labelOffset ?? [0.14, 0.12];
    label.position.set(site.x + labelOffsetX, site.y + labelOffsetY, 0.2);
    label.userData.siteId = site.id;
    mapGroup.add(label);
  }

  setEra(0);
  animate();
}

function makeLabel(text) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const width = Math.ceil(text.length * 8 + 20);
  canvas.width = width;
  canvas.height = 36;
  context.font = '600 13px Arial, sans-serif';
  context.fillStyle = 'rgba(18, 29, 31, 0.78)';
  context.beginPath();
  context.roundRect(0, 2, width, 32, 8);
  context.fill();
  context.fillStyle = '#f2e6cf';
  context.fillText(text, 10, 23);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false }));
  sprite.scale.set(width / 170, 0.22, 1);
  sprite.userData.baseScale = sprite.scale.clone();
  return sprite;
}

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let hoveredSiteId = null;
let isDragging = false;
let previousPointer = { x: 0, y: 0 };
const defaultCamera = new THREE.Vector3(0, 0.5, 10.2);
const defaultRotation = 0;

function resize() {
  const { width, height } = mapElement.getBoundingClientRect();
  if (!width || !height) return;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(mapElement);
resize();

function setEra(index) {
  if (index < 0 || index >= events.length) return;
  activeEventIndex = index;
  activeEvent = events[index];
  activeSiteId = sites.find((site) => site.name === activeEvent.place)?.id ?? null;
  renderStory();

  const year = activeEvent.start;
  const isBCE = year <= 0;
  const displayedYear = isBCE ? 1 - year : year;
  document.querySelector('#current-year').textContent = displayedYear.toLocaleString('en-US');
  document.querySelector('#year-suffix').textContent = isBCE ? 'BCE' : 'CE';
  document.querySelector('#timeline-position').textContent = `ERA ${index + 1} / ${events.length}`;
  previousEraButton.disabled = index === 0;
  nextEraButton.disabled = index === events.length - 1;
  updateHistoricalTerritories(year);
  document.querySelector('#event-count').textContent = activeEvent.sites.length;
  for (const site of sites) {
    const active = activeEvent.sites.includes(site.id);
    const pin = markerMeshes.get(site.id);
    const halo = markerMeshes.get(`${site.id}-halo`);
    pin.visible = active;
    halo.visible = active;
    mapGroup.children.filter((child) => child.isSprite && child.userData.siteId === site.id).forEach((label) => {
      label.visible = active;
    });
  }
}

function updateHistoricalTerritories(year) {
  const stage = historyStages.find((item) => year >= item.start && year <= item.end);
  const zones = stage?.zones ?? [];
  const districtZones = new Map();
  for (const zone of zones) {
    for (const districtName of zone.districts) districtZones.set(districtName, zone);
  }
  for (const [districtName, mesh] of historicalDistrictMeshes) {
    const zone = districtZones.get(districtName);
    mesh.visible = Boolean(zone);
    if (zone) mesh.material.color.set(zone.color);
  }

  const legend = document.querySelector('#history-legend-items');
  legend.replaceChildren();
  for (const zone of zones) {
    const item = document.createElement('span');
    item.className = 'history-legend-item';
    const swatch = document.createElement('i');
    swatch.style.backgroundColor = zone.color;
    const label = document.createElement('span');
    label.textContent = zone.label;
    item.append(swatch, label);
    legend.append(item);
  }
  document.querySelector('#history-period-note').textContent = stage?.note
    ?? 'No confident territorial overlay for this period; see the archaeological and city markers.';

  const cityLegend = document.querySelector('#city-legend-items');
  cityLegend.replaceChildren();
  const cityHeading = document.querySelector('#city-legend-heading');
  cityHeading.hidden = activeEvent.sites.length === 0;
  for (const siteId of activeEvent.sites) {
    const site = sites.find((item) => item.id === siteId);
    if (!site) throw new Error(`Unknown historical place in timeline: ${siteId}`);
    const item = document.createElement('span');
    item.className = 'city-legend-item';
    const swatch = document.createElement('i');
    swatch.style.backgroundColor = site.color;
    const label = document.createElement('span');
    label.textContent = site.name;
    item.append(swatch, label);
    cityLegend.append(item);
  }
}

function renderStory() {
  document.querySelector('#story-date').textContent = activeEvent.date;
  document.querySelector('#story-title').innerHTML = activeEvent.title;
  document.querySelector('#story-description').textContent = activeEvent.description;
  renderElectionResults(activeEvent.election);
  document.querySelector('#story-place-name').textContent = activeEvent.place;
  document.querySelector('#story-place-detail').textContent = activeEvent.detail;
  const focusButton = document.querySelector('#focus-place');
  focusButton.hidden = !activeSiteId;
  if (activeSiteId) focusButton.setAttribute('aria-label', `Focus map on ${activeEvent.place}`);
}

function renderElectionResults(election) {
  const section = document.querySelector('#election-results');
  section.hidden = !election;
  if (!election) return;

  document.querySelector('#election-seat-total').textContent = `${election.seats} seats`;
  document.querySelector('#election-note').textContent = election.note
    ?? 'Other parties and candidates are grouped; alliance totals are not shown.';

  const rows = document.querySelector('#election-result-rows');
  rows.replaceChildren();
  const results = [...election.results];
  const remainingSeats = election.seats - results.reduce((total, result) => total + result.seats, 0);
  if (remainingSeats > 0) results.push({ party: 'Other parties / candidates', seats: remainingSeats, vote: '—' });
  for (const result of results) {
    const row = document.createElement('div');
    row.className = 'election-result-row';
    const party = document.createElement('span');
    party.textContent = result.party;
    const seats = document.createElement('b');
    seats.textContent = result.seats;
    const vote = document.createElement('small');
    vote.textContent = result.vote;
    row.append(party, seats, vote);
    rows.append(row);
  }

  const source = document.querySelector('#election-source');
  source.href = election.source ?? 'https://en.wikipedia.org/wiki/Elections_in_Tamil_Nadu';
  source.textContent = 'Election summary source ↗';
}

previousEraButton.addEventListener('click', () => setEra(activeEventIndex - 1));
nextEraButton.addEventListener('click', () => setEra(activeEventIndex + 1));

document.querySelector('#focus-place').addEventListener('click', () => {
  const site = sites.find((item) => item.id === activeSiteId);
  if (!site) return;
  mapGroup.position.x = -site.x * 0.34;
  mapGroup.position.y = -site.y * 0.28;
  const toast = document.querySelector('#toast');
  toast.textContent = `Centered on ${site.name}`;
  toast.classList.add('visible');
  window.setTimeout(() => toast.classList.remove('visible'), 1800);
});

const districtToggle = document.querySelector('#district-toggle');
districtToggle.addEventListener('click', () => {
  const visible = districtToggle.getAttribute('aria-pressed') !== 'true';
  districtToggle.setAttribute('aria-pressed', String(visible));
  districtToggle.setAttribute('aria-label', `${visible ? 'Hide' : 'Show'} district boundaries`);
  if (districtBoundaryMesh) districtBoundaryMesh.visible = visible;
});

const districtTooltip = document.querySelector('#district-tooltip');
const districtTooltipName = document.querySelector('#district-tooltip-name');
function showDistrictTooltip(name, event) {
  const bounds = mapElement.getBoundingClientRect();
  districtTooltipName.textContent = name;
  districtTooltip.classList.toggle('selected', name === selectedDistrictName);
  districtTooltip.classList.add('visible');
  districtTooltip.style.left = `${Math.min(event.clientX - bounds.left + 12, bounds.width - districtTooltip.offsetWidth - 12)}px`;
  districtTooltip.style.top = `${Math.min(event.clientY - bounds.top + 12, bounds.height - districtTooltip.offsetHeight - 12)}px`;
}

function hideDistrictTooltip() {
  districtTooltip.classList.remove('visible');
}

function selectDistrict(name, event) {
  selectedDistrictName = name;
  districtMeshes.forEach((district) => {
    const selected = district.userData.districtName === name;
    district.material.emissive.set(selected ? '#256b58' : '#000000');
    district.material.emissiveIntensity = selected ? 0.38 : 0;
  });
  showDistrictTooltip(name, event);
}

document.querySelector('#zoom-in').addEventListener('click', () => { camera.position.z = Math.max(6.6, camera.position.z - 0.8); });
document.querySelector('#zoom-out').addEventListener('click', () => { camera.position.z = Math.min(13, camera.position.z + 0.8); });
document.querySelector('#reset-view').addEventListener('click', () => {
  camera.position.copy(defaultCamera);
  mapGroup.rotation.z = defaultRotation;
  mapGroup.position.set(0, 0, 0);
});

const dialog = document.querySelector('#about-dialog');
document.querySelector('#about-button').addEventListener('click', () => dialog.showModal());

renderer.domElement.addEventListener('pointerdown', (event) => {
  isDragging = true;
  previousPointer = { x: event.clientX, y: event.clientY };
  renderer.domElement.setPointerCapture(event.pointerId);
});
renderer.domElement.addEventListener('pointermove', (event) => {
  if (isDragging) {
    const dx = event.clientX - previousPointer.x;
    const dy = event.clientY - previousPointer.y;
    mapGroup.rotation.z += dx * 0.003;
    mapGroup.position.y = THREE.MathUtils.clamp(mapGroup.position.y - dy * 0.006, -0.7, 0.7);
    previousPointer = { x: event.clientX, y: event.clientY };
    return;
  }
  const bounds = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
  pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObjects([...markerMeshes.values()], false).find((intersection) => intersection.object.visible);
  hoveredSiteId = hit?.object.userData.siteId ?? null;
  if (hoveredSiteId) {
    hoveredDistrictName = null;
    hideDistrictTooltip();
  } else {
    const districtHit = raycaster.intersectObjects(districtMeshes, false)[0];
    hoveredDistrictName = districtHit?.object.userData.districtName ?? null;
    if (hoveredDistrictName) showDistrictTooltip(hoveredDistrictName, event);
    else hideDistrictTooltip();
  }
  renderer.domElement.style.cursor = hoveredSiteId || hoveredDistrictName ? 'pointer' : 'grab';
});
renderer.domElement.addEventListener('pointerup', (event) => {
  isDragging = false;
  if (renderer.domElement.hasPointerCapture(event.pointerId)) renderer.domElement.releasePointerCapture(event.pointerId);
});
renderer.domElement.addEventListener('pointercancel', () => { isDragging = false; });
renderer.domElement.addEventListener('pointerleave', () => {
  hoveredSiteId = null;
  hoveredDistrictName = null;
  hideDistrictTooltip();
});
renderer.domElement.addEventListener('click', (event) => {
  const bounds = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
  pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObjects([...markerMeshes.values()], false).find((intersection) => intersection.object.visible);
  if (hit) {
    activeSiteId = hit.object.userData.siteId;
    const site = sites.find((item) => item.id === activeSiteId);
    document.querySelector('#story-place-name').textContent = site.name;
    document.querySelector('#story-place-detail').textContent = activeEvent.place === site.name ? activeEvent.detail : site.detail;
    document.querySelector('#focus-place').setAttribute('aria-label', `Focus map on ${site.name}`);
    return;
  }
  const districtHit = raycaster.intersectObjects(districtMeshes, false)[0];
  if (districtHit) selectDistrict(districtHit.object.userData.districtName, event);
});
renderer.domElement.addEventListener('wheel', (event) => {
  camera.position.z = THREE.MathUtils.clamp(camera.position.z + Math.sign(event.deltaY) * 0.3, 6.6, 13);
}, { passive: true });

function animate() {
  requestAnimationFrame(animate);
  const time = performance.now() * 0.001;
  for (const site of sites) {
    const pin = markerMeshes.get(site.id);
    const halo = markerMeshes.get(`${site.id}-halo`);
    if (!pin.visible) continue;
    const selected = site.id === activeSiteId || site.id === hoveredSiteId;
    const pulse = selected ? 1 + Math.sin(time * 2.4) * 0.1 : 1;
    pin.scale.setScalar(selected ? 1.25 * pulse : 0.9);
    halo.scale.setScalar(selected ? 1.25 * pulse : 0.92);
    halo.material.opacity = selected ? 0.85 : 0.38;
  }
  renderer.render(scene, camera);
}

initializeDistrictMap().catch((error) => {
  const toast = document.querySelector('#toast');
  toast.textContent = error instanceof Error ? error.message : 'Unable to load district boundaries.';
  toast.classList.add('visible');
  console.error(error);
});
