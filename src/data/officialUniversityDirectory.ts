/**
 * Official University Portals & Verified Syllabus Directory
 * Covers universities across all 28 Indian States with authentic websites,
 * academic portals, syllabus links, and institution types.
 */

export interface OfficialUniversityData {
  name: string;
  officialWebsite: string;
  syllabusPageUrl: string;
  universityType: string;
}

export const OFFICIAL_UNIVERSITY_DIRECTORY: Record<string, OfficialUniversityData> = {
  // 1. Andhra Pradesh
  'andhra university': {
    name: 'Andhra University',
    officialWebsite: 'https://andhrauni.ac.in/',
    syllabusPageUrl: 'https://andhrauni.ac.in/student-corner/ug-and-pg-syllabus.html',
    universityType: 'State Public University'
  },
  'sri venkateswara university': {
    name: 'Sri Venkateswara University',
    officialWebsite: 'https://svuniversity.edu.in/',
    syllabusPageUrl: 'https://svuniversity.edu.in/academics/syllabus',
    universityType: 'State Public University'
  },
  'acharya nagarjuna university': {
    name: 'Acharya Nagarjuna University',
    officialWebsite: 'https://www.nagarjunauniversity.ac.in/',
    syllabusPageUrl: 'https://www.nagarjunauniversity.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'rayalaseema university': {
    name: 'Rayalaseema University',
    officialWebsite: 'https://ruk.ac.in/',
    syllabusPageUrl: 'https://ruk.ac.in/syllabus/',
    universityType: 'State Public University'
  },
  'yogi vemana university': {
    name: 'Yogi Vemana University',
    officialWebsite: 'https://yvu.edu.in/',
    syllabusPageUrl: 'https://yvu.edu.in/syllabus.php',
    universityType: 'State Public University'
  },
  'krishna university': {
    name: 'Krishna University',
    officialWebsite: 'https://kru.ac.in/',
    syllabusPageUrl: 'https://kru.ac.in/academics/syllabus/',
    universityType: 'State Public University'
  },
  'adikavi nannaya university': {
    name: 'Adikavi Nannaya University',
    officialWebsite: 'https://aknu.edu.in/',
    syllabusPageUrl: 'https://aknu.edu.in/Syllabus/UG.php',
    universityType: 'State Public University'
  },
  'vikrama simhapuri university': {
    name: 'Vikrama Simhapuri University',
    officialWebsite: 'https://simhapuriuniv.ac.in/',
    syllabusPageUrl: 'https://simhapuriuniv.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'dr. b.r. ambedkar university, srikakulam': {
    name: 'Dr. B.R. Ambedkar University, Srikakulam',
    officialWebsite: 'https://brau.edu.in/',
    syllabusPageUrl: 'https://brau.edu.in/academics/syllabus.php',
    universityType: 'State Public University'
  },
  'jawaharlal nehru technological university, kakinada (jntuk)': {
    name: 'Jawaharlal Nehru Technological University, Kakinada (JNTUK)',
    officialWebsite: 'https://www.jntuk.edu.in/',
    syllabusPageUrl: 'https://www.jntuk.edu.in/academics/syllabus/',
    universityType: 'State Technological University'
  },
  'jntu anantapur (jntua)': {
    name: 'JNTU Anantapur (JNTUA)',
    officialWebsite: 'https://www.jntua.ac.in/',
    syllabusPageUrl: 'https://www.jntua.ac.in/academics/syllabus/',
    universityType: 'State Technological University'
  },
  'sri krishnadevaraya university': {
    name: 'Sri Krishnadevaraya University',
    officialWebsite: 'https://skuniversity.ac.in/',
    syllabusPageUrl: 'https://skuniversity.ac.in/academics.html',
    universityType: 'State Public University'
  },

  // 2. Arunachal Pradesh
  'rajiv gandhi university': {
    name: 'Rajiv Gandhi University',
    officialWebsite: 'https://rgu.ac.in/',
    syllabusPageUrl: 'https://rgu.ac.in/academics/syllabus/',
    universityType: 'Central University'
  },
  'arunachal university of studies': {
    name: 'Arunachal University of Studies',
    officialWebsite: 'https://arunachaluniversity.ac.in/',
    syllabusPageUrl: 'https://arunachaluniversity.ac.in/academics/courses-offered/',
    universityType: 'State Private University'
  },
  'himalayan university': {
    name: 'Himalayan University',
    officialWebsite: 'https://himalayanuniversity.com/',
    syllabusPageUrl: 'https://himalayanuniversity.com/syllabus.php',
    universityType: 'State Private University'
  },
  'indira gandhi technological and medical sciences university': {
    name: 'Indira Gandhi Technological and Medical Sciences University',
    officialWebsite: 'https://igtmsu.ac.in/',
    syllabusPageUrl: 'https://igtmsu.ac.in/academics.php',
    universityType: 'State Private University'
  },
  'north eastern regional institute of science and technology (nerist)': {
    name: 'North Eastern Regional Institute of Science and Technology (NERIST)',
    officialWebsite: 'https://nerist.ac.in/',
    syllabusPageUrl: 'https://nerist.ac.in/academic-curriculum',
    universityType: 'Deemed University / Central Institute'
  },

  // 3. Assam
  'gauhati university': {
    name: 'Gauhati University',
    officialWebsite: 'https://gauhati.ac.in/',
    syllabusPageUrl: 'https://gauhati.ac.in/academic/syllabus',
    universityType: 'State Public University'
  },
  'dibrugarh university': {
    name: 'Dibrugarh University',
    officialWebsite: 'https://dibru.ac.in/',
    syllabusPageUrl: 'https://dibru.ac.in/syllabi/',
    universityType: 'State Public University'
  },
  'assam university': {
    name: 'Assam University',
    officialWebsite: 'http://www.aus.ac.in/',
    syllabusPageUrl: 'http://www.aus.ac.in/academics/curriculum/',
    universityType: 'Central University'
  },
  'bodoland university': {
    name: 'Bodoland University',
    officialWebsite: 'https://bodolanduniversity.ac.in/',
    syllabusPageUrl: 'https://bodolanduniversity.ac.in/syllabus/',
    universityType: 'State Public University'
  },
  'cotton university': {
    name: 'Cotton University',
    officialWebsite: 'https://cottonuniversity.ac.in/',
    syllabusPageUrl: 'https://cottonuniversity.ac.in/syllabus',
    universityType: 'State Public University'
  },
  'krishna kanta handiqui state open university': {
    name: 'Krishna Kanta Handiqui State Open University',
    officialWebsite: 'https://kkhsou.ac.in/',
    syllabusPageUrl: 'https://kkhsou.ac.in/web_services/syllabus',
    universityType: 'State Open University'
  },
  'kumar bhaskar varma sanskrit and ancient studies university': {
    name: 'Kumar Bhaskar Varma Sanskrit and Ancient Studies University',
    officialWebsite: 'https://kbvsasun.ac.in/',
    syllabusPageUrl: 'https://kbvsasun.ac.in/academics/',
    universityType: 'State Public University'
  },
  'rabindranath tagore university, assam': {
    name: 'Rabindranath Tagore University, Assam',
    officialWebsite: 'https://rtuassam.ac.in/',
    syllabusPageUrl: 'https://rtuassam.ac.in/syllabus/',
    universityType: 'State Public University'
  },
  'assam agricultural university': {
    name: 'Assam Agricultural University',
    officialWebsite: 'http://www.aau.ac.in/',
    syllabusPageUrl: 'http://www.aau.ac.in/academics',
    universityType: 'State Agricultural University'
  },
  'tezpur university': {
    name: 'Tezpur University',
    officialWebsite: 'http://www.tezu.ernet.in/',
    syllabusPageUrl: 'http://www.tezu.ernet.in/academic/syllabus.htm',
    universityType: 'Central University'
  },
  'national institute of technology, silchar': {
    name: 'National Institute of Technology, Silchar',
    officialWebsite: 'http://www.nits.ac.in/',
    syllabusPageUrl: 'http://www.nits.ac.in/academic/curriculum.php',
    universityType: 'Institute of National Importance'
  },

  // 4. Bihar
  'patna university': {
    name: 'Patna University',
    officialWebsite: 'https://pup.ac.in/',
    syllabusPageUrl: 'https://pup.ac.in/academics/syllabus/',
    universityType: 'State Public University'
  },
  'magadh university': {
    name: 'Magadh University',
    officialWebsite: 'https://magadhuniversity.ac.in/',
    syllabusPageUrl: 'https://magadhuniversity.ac.in/academics/syllabus/',
    universityType: 'State Public University'
  },
  'babasaheb bhimrao ambedkar bihar university': {
    name: 'Babasaheb Bhimrao Ambedkar Bihar University',
    officialWebsite: 'https://brabu.net/',
    syllabusPageUrl: 'https://brabu.net/syllabus.php',
    universityType: 'State Public University'
  },
  'lalit narayan mithila university': {
    name: 'Lalit Narayan Mithila University',
    officialWebsite: 'https://lnmu.ac.in/',
    syllabusPageUrl: 'https://lnmu.ac.in/academics/syllabus',
    universityType: 'State Public University'
  },
  'veer kunwar singh university': {
    name: 'Veer Kunwar Singh University',
    officialWebsite: 'https://vksu.ac.in/',
    syllabusPageUrl: 'https://vksu.ac.in/syllabus/',
    universityType: 'State Public University'
  },
  'bhagalpur university (tilka manjhi bhagalpur university)': {
    name: 'Bhagalpur University (Tilka Manjhi Bhagalpur University)',
    officialWebsite: 'https://tmbuniv.ac.in/',
    syllabusPageUrl: 'https://tmbuniv.ac.in/syllabus/',
    universityType: 'State Public University'
  },
  'kameshwar singh darbhanga sanskrit university': {
    name: 'Kameshwar Singh Darbhanga Sanskrit University',
    officialWebsite: 'http://ksdsu.edu.in/',
    syllabusPageUrl: 'http://ksdsu.edu.in/syllabus.php',
    universityType: 'State Sanskrit University'
  },
  'bhupendra narayan mandal university': {
    name: 'Bhupendra Narayan Mandal University',
    officialWebsite: 'https://bnmu.ac.in/',
    syllabusPageUrl: 'https://bnmu.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'munger university': {
    name: 'Munger University',
    officialWebsite: 'https://mungeruniversity.ac.in/',
    syllabusPageUrl: 'https://mungeruniversity.ac.in/syllabus/',
    universityType: 'State Public University'
  },
  'purnea university': {
    name: 'Purnea University',
    officialWebsite: 'https://purneauniversity.ac.in/',
    syllabusPageUrl: 'https://purneauniversity.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'patliputra university': {
    name: 'Patliputra University',
    officialWebsite: 'https://ppup.ac.in/',
    syllabusPageUrl: 'https://ppup.ac.in/academics/syllabus/',
    universityType: 'State Public University'
  },
  'j.p. university (jai prakash university)': {
    name: 'J.P. University (Jai Prakash University)',
    officialWebsite: 'https://jpv.ac.in/',
    syllabusPageUrl: 'https://jpv.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'aryabhatta knowledge university': {
    name: 'Aryabhatta Knowledge University',
    officialWebsite: 'https://akubihar.ac.in/',
    syllabusPageUrl: 'https://akubihar.ac.in/Syllabus.aspx',
    universityType: 'State Technological University'
  },
  'nalanda open university': {
    name: 'Nalanda Open University',
    officialWebsite: 'http://www.nalandaopenuniversity.com/',
    syllabusPageUrl: 'http://www.nalandaopenuniversity.com/programmes.php',
    universityType: 'State Open University'
  },

  // 5. Chhattisgarh
  'pt. ravishankar shukla university': {
    name: 'Pt. Ravishankar Shukla University',
    officialWebsite: 'https://www.prsu.ac.in/',
    syllabusPageUrl: 'https://www.prsu.ac.in/syllabus',
    universityType: 'State Public University'
  },
  'bilaspur university (atal bihari vajpayee vishwavidyalaya)': {
    name: 'Bilaspur University (Atal Bihari Vajpayee Vishwavidyalaya)',
    officialWebsite: 'https://bilaspuruniversity.ac.in/',
    syllabusPageUrl: 'https://bilaspuruniversity.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'guru ghasidas vishwavidyalaya': {
    name: 'Guru Ghasidas Vishwavidyalaya',
    officialWebsite: 'https://new.ggu.ac.in/',
    syllabusPageUrl: 'https://new.ggu.ac.in/syllabus',
    universityType: 'Central University'
  },
  'bastar university (shahid nandkumar patel vishwavidyalaya)': {
    name: 'Bastar University (Shahid Nandkumar Patel Vishwavidyalaya)',
    officialWebsite: 'https://snipv.ac.in/',
    syllabusPageUrl: 'https://snipv.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'sarguja university (sant gahira guru vishwavidyalaya)': {
    name: 'Sarguja University (Sant Gahira Guru Vishwavidyalaya)',
    officialWebsite: 'https://sggcg.in/',
    syllabusPageUrl: 'https://sggcg.in/syllabus.php',
    universityType: 'State Public University'
  },
  'hemchand yadav vishwavidyalaya': {
    name: 'Hemchand Yadav Vishwavidyalaya',
    officialWebsite: 'https://durguniversity.ac.in/',
    syllabusPageUrl: 'https://durguniversity.ac.in/syllabus',
    universityType: 'State Public University'
  },
  'indira kala sangit vishwavidyalaya': {
    name: 'Indira Kala Sangit Vishwavidyalaya',
    officialWebsite: 'https://iksv.ac.in/',
    syllabusPageUrl: 'https://iksv.ac.in/academics/syllabus/',
    universityType: 'State Fine Arts University'
  },
  'chhattisgarh swami vivekanand technical university (csvtu)': {
    name: 'Chhattisgarh Swami Vivekanand Technical University (CSVTU)',
    officialWebsite: 'https://csvtu.ac.in/',
    syllabusPageUrl: 'https://csvtu.ac.in/ew/syllabus/',
    universityType: 'State Technological University'
  },

  // 6. Goa
  'goa university': {
    name: 'Goa University',
    officialWebsite: 'https://www.unigoa.ac.in/',
    syllabusPageUrl: 'https://www.unigoa.ac.in/academic/syllabus.html',
    universityType: 'State Public University'
  },
  'birla institute of technology and science (bits pilani), goa campus': {
    name: 'Birla Institute of Technology and Science (BITS Pilani), Goa Campus',
    officialWebsite: 'https://www.bits-pilani.ac.in/goa/',
    syllabusPageUrl: 'https://www.bits-pilani.ac.in/goa/academics/curriculum',
    universityType: 'Institute of Eminence (Deemed University)'
  },
  'national institute of technology, goa': {
    name: 'National Institute of Technology, Goa',
    officialWebsite: 'http://www.nitgoa.ac.in/',
    syllabusPageUrl: 'http://www.nitgoa.ac.in/academics/curriculum',
    universityType: 'Institute of National Importance'
  },

  // 7. Gujarat
  'gujarat university': {
    name: 'Gujarat University',
    officialWebsite: 'https://www.gujaratuniversity.ac.in/',
    syllabusPageUrl: 'https://www.gujaratuniversity.ac.in/academics/syllabus',
    universityType: 'State Public University'
  },
  'saurashtra university': {
    name: 'Saurashtra University',
    officialWebsite: 'https://saurashtrauniversity.edu/',
    syllabusPageUrl: 'https://saurashtrauniversity.edu/syllabus',
    universityType: 'State Public University'
  },
  'maharaja sayajirao university of baroda (msu baroda)': {
    name: 'Maharaja Sayajirao University of Baroda (MSU Baroda)',
    officialWebsite: 'https://msubaroda.ac.in/',
    syllabusPageUrl: 'https://msubaroda.ac.in/academics/syllabi',
    universityType: 'State Public University'
  },
  'sardar patel university': {
    name: 'Sardar Patel University',
    officialWebsite: 'https://spuvvn.edu/',
    syllabusPageUrl: 'https://spuvvn.edu/students_corner/syllabus/',
    universityType: 'State Public University'
  },
  'veer narmad south gujarat university': {
    name: 'Veer Narmad South Gujarat University',
    officialWebsite: 'https://vnsgu.ac.in/',
    syllabusPageUrl: 'https://vnsgu.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'hemchandracharya north gujarat university': {
    name: 'Hemchandracharya North Gujarat University',
    officialWebsite: 'https://ngu.ac.in/',
    syllabusPageUrl: 'https://ngu.ac.in/syllabus.aspx',
    universityType: 'State Public University'
  },
  'gujarat technological university (gtu)': {
    name: 'Gujarat Technological University (GTU)',
    officialWebsite: 'https://gtu.ac.in/',
    syllabusPageUrl: 'https://gtu.ac.in/syllabus.aspx',
    universityType: 'State Technological University'
  },
  'dr. babasaheb ambedkar open university': {
    name: 'Dr. Babasaheb Ambedkar Open University',
    officialWebsite: 'https://baou.edu.in/',
    syllabusPageUrl: 'https://baou.edu.in/programmes',
    universityType: 'State Open University'
  },
  'central university of gujarat': {
    name: 'Central University of Gujarat',
    officialWebsite: 'https://cug.ac.in/',
    syllabusPageUrl: 'https://cug.ac.in/academics/syllabus',
    universityType: 'Central University'
  },
  'iit gandhinagar': {
    name: 'IIT Gandhinagar',
    officialWebsite: 'https://iitgn.ac.in/',
    syllabusPageUrl: 'https://iitgn.ac.in/academics/curriculum',
    universityType: 'Institute of National Importance'
  },

  // 8. Haryana
  'kurukshetra university': {
    name: 'Kurukshetra University',
    officialWebsite: 'https://www.kuk.ac.in/',
    syllabusPageUrl: 'https://www.kuk.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'maharshi dayanand university (mdu rohtak)': {
    name: 'Maharshi Dayanand University (MDU Rohtak)',
    officialWebsite: 'https://mdu.ac.in/',
    syllabusPageUrl: 'https://mdu.ac.in/Syllabus.aspx',
    universityType: 'State Public University'
  },
  'chaudhary devi lal university': {
    name: 'Chaudhary Devi Lal University',
    officialWebsite: 'https://cdlu.ac.in/',
    syllabusPageUrl: 'https://cdlu.ac.in/syllabus/',
    universityType: 'State Public University'
  },
  'guru jambheshwar university of science and technology': {
    name: 'Guru Jambheshwar University of Science and Technology',
    officialWebsite: 'https://gjust.ac.in/',
    syllabusPageUrl: 'https://gjust.ac.in/academics/syllabus.php',
    universityType: 'State Public University'
  },
  'deen bandhu chhotu ram university of science and technology': {
    name: 'Deen Bandhu Chhotu Ram University of Science and Technology',
    officialWebsite: 'https://dcrustm.ac.in/',
    syllabusPageUrl: 'https://dcrustm.ac.in/academics/scheme-and-syllabus/',
    universityType: 'State Technological University'
  },
  'indira gandhi university, meerpur': {
    name: 'Indira Gandhi University, Meerpur',
    officialWebsite: 'https://igu.ac.in/',
    syllabusPageUrl: 'https://igu.ac.in/syllabus/',
    universityType: 'State Public University'
  },
  'central university of haryana': {
    name: 'Central University of Haryana',
    officialWebsite: 'https://cuh.ac.in/',
    syllabusPageUrl: 'https://cuh.ac.in/syllabus.aspx',
    universityType: 'Central University'
  },
  'national dairy research institute (ndri)': {
    name: 'National Dairy Research Institute (NDRI)',
    officialWebsite: 'http://ndri.res.in/',
    syllabusPageUrl: 'http://ndri.res.in/academic-programs/',
    universityType: 'Deemed University'
  },

  // 9. Himachal Pradesh
  'himachal pradesh university (hpu shimla)': {
    name: 'Himachal Pradesh University (HPU Shimla)',
    officialWebsite: 'https://hpuniv.ac.in/',
    syllabusPageUrl: 'https://hpuniv.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'central university of himachal pradesh': {
    name: 'Central University of Himachal Pradesh',
    officialWebsite: 'https://cuhimachal.ac.in/',
    syllabusPageUrl: 'https://cuhimachal.ac.in/academics/syllabus',
    universityType: 'Central University'
  },
  'dr. yashwant singh parmar university of horticulture and forestry': {
    name: 'Dr. Yashwant Singh Parmar University of Horticulture and Forestry',
    officialWebsite: 'https://yspuniversity.ac.in/',
    syllabusPageUrl: 'https://yspuniversity.ac.in/academics/syllabus',
    universityType: 'State Agricultural University'
  },
  'jaypee university of information technology': {
    name: 'jaypee University of Information Technology',
    officialWebsite: 'https://juit.ac.in/',
    syllabusPageUrl: 'https://juit.ac.in/curriculum',
    universityType: 'State Private University'
  },
  'iit mandi': {
    name: 'IIT Mandi',
    officialWebsite: 'https://iitmandi.ac.in/',
    syllabusPageUrl: 'https://iitmandi.ac.in/academics/curriculum',
    universityType: 'Institute of National Importance'
  },

  // 10. Jharkhand
  'ranchi university': {
    name: 'Ranchi University',
    officialWebsite: 'https://ranchiuniversity.ac.in/',
    syllabusPageUrl: 'https://ranchiuniversity.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'vinoba bhave university': {
    name: 'Vinoba Bhave University',
    officialWebsite: 'https://vbu.ac.in/',
    syllabusPageUrl: 'https://vbu.ac.in/syllabus',
    universityType: 'State Public University'
  },
  'sido kanhu murmu university': {
    name: 'Sido Kanhu Murmu University',
    officialWebsite: 'https://skmu.ac.in/',
    syllabusPageUrl: 'https://skmu.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'nilamber pitamber university': {
    name: 'Nilamber Pitamber University',
    officialWebsite: 'https://npu.ac.in/',
    syllabusPageUrl: 'https://npu.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'kolhan university': {
    name: 'Kolhan University',
    officialWebsite: 'https://kolhanuniversity.ac.in/',
    syllabusPageUrl: 'https://kolhanuniversity.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'birsa agricultural university': {
    name: 'Birsa Agricultural University',
    officialWebsite: 'https://bauranchi.org/',
    syllabusPageUrl: 'https://bauranchi.org/academics/',
    universityType: 'State Agricultural University'
  },
  'central university of jharkhand': {
    name: 'Central University of Jharkhand',
    officialWebsite: 'https://cuj.ac.in/',
    syllabusPageUrl: 'https://cuj.ac.in/academics/syllabus',
    universityType: 'Central University'
  },
  'iit (ism) dhanbad': {
    name: 'IIT (ISM) Dhanbad',
    officialWebsite: 'https://iitism.ac.in/',
    syllabusPageUrl: 'https://iitism.ac.in/academics/course_structure',
    universityType: 'Institute of National Importance'
  },

  // 11. Karnataka
  'bangalore university': {
    name: 'Bangalore University',
    officialWebsite: 'https://bangaloreuniversity.karnataka.gov.in/',
    syllabusPageUrl: 'https://bangaloreuniversity.karnataka.gov.in/syllabus',
    universityType: 'State Public University'
  },
  'university of mysore': {
    name: 'University of Mysore',
    officialWebsite: 'https://uni-mysore.ac.in/',
    syllabusPageUrl: 'https://uni-mysore.ac.in/syllabus',
    universityType: 'State Public University'
  },
  'karnatak university, dharwad': {
    name: 'Karnatak University, Dharwad',
    officialWebsite: 'https://kud.ac.in/',
    syllabusPageUrl: 'https://kud.ac.in/syllabus.aspx',
    universityType: 'State Public University'
  },
  'mangalore university': {
    name: 'Mangalore University',
    officialWebsite: 'https://mangaloreuniversity.ac.in/',
    syllabusPageUrl: 'https://mangaloreuniversity.ac.in/syllabus',
    universityType: 'State Public University'
  },
  'gulbarga university': {
    name: 'Gulbarga University',
    officialWebsite: 'https://gug.ac.in/',
    syllabusPageUrl: 'https://gug.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'kuvempu university': {
    name: 'Kuvempu University',
    officialWebsite: 'https://kuvempu.ac.in/',
    syllabusPageUrl: 'https://kuvempu.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'visvesvaraya technological university (vtu)': {
    name: 'Visvesvaraya Technological University (VTU)',
    officialWebsite: 'https://vtu.ac.in/',
    syllabusPageUrl: 'https://vtu.ac.in/scheme-syllabus/',
    universityType: 'State Technological University'
  },
  'bengaluru north university': {
    name: 'Bengaluru North University',
    officialWebsite: 'https://bnu.ac.in/',
    syllabusPageUrl: 'https://bnu.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'bengaluru city university': {
    name: 'Bengaluru City University',
    officialWebsite: 'https://bcu.ac.in/',
    syllabusPageUrl: 'https://bcu.ac.in/syllabus/',
    universityType: 'State Public University'
  },
  'iisc bangalore': {
    name: 'IISc Bangalore',
    officialWebsite: 'https://iisc.ac.in/',
    syllabusPageUrl: 'https://iisc.ac.in/academics/curriculum/',
    universityType: 'Institute of Eminence'
  },

  // 12. Kerala
  'university of kerala': {
    name: 'University of Kerala',
    officialWebsite: 'https://www.keralauniversity.ac.in/',
    syllabusPageUrl: 'https://www.keralauniversity.ac.in/downloads/syllabus',
    universityType: 'State Public University'
  },
  'university of calicut': {
    name: 'University of Calicut',
    officialWebsite: 'https://uoc.ac.in/',
    syllabusPageUrl: 'https://uoc.ac.in/index.php/syllabus',
    universityType: 'State Public University'
  },
  'mahatma gandhi university, kottayam': {
    name: 'Mahatma Gandhi University, Kottayam',
    officialWebsite: 'https://mgu.ac.in/',
    syllabusPageUrl: 'https://mgu.ac.in/academics/syllabus/',
    universityType: 'State Public University'
  },
  'cochin university of science and technology (cusat)': {
    name: 'Cochin University of Science and Technology (CUSAT)',
    officialWebsite: 'https://cusat.ac.in/',
    syllabusPageUrl: 'https://cusat.ac.in/academics/syllabus',
    universityType: 'State Public University'
  },
  'kannur university': {
    name: 'Kannur University',
    officialWebsite: 'https://kannuruniversity.ac.in/',
    syllabusPageUrl: 'https://kannuruniversity.ac.in/academics/syllabus/',
    universityType: 'State Public University'
  },
  'kerala agricultural university': {
    name: 'Kerala Agricultural University',
    officialWebsite: 'https://kau.in/',
    syllabusPageUrl: 'https://kau.in/academics',
    universityType: 'State Agricultural University'
  },
  'apj abdul kalam technological university (ktu)': {
    name: 'APJ Abdul Kalam Technological University (KTU)',
    officialWebsite: 'https://ktu.edu.in/',
    syllabusPageUrl: 'https://ktu.edu.in/eu/acd/curriculum.htm',
    universityType: 'State Technological University'
  },
  'national institute of technology, calicut': {
    name: 'National Institute of Technology, Calicut',
    officialWebsite: 'http://www.nitc.ac.in/',
    syllabusPageUrl: 'http://www.nitc.ac.in/academics/curriculum',
    universityType: 'Institute of National Importance'
  },

  // 13. Madhya Pradesh
  'barkatullah university': {
    name: 'Barkatullah University',
    officialWebsite: 'http://www.bubhopal.ac.in/',
    syllabusPageUrl: 'http://www.bubhopal.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'devi ahilya vishwavidyalaya (davv indore)': {
    name: 'Devi Ahilya Vishwavidyalaya (DAVV Indore)',
    officialWebsite: 'https://www.dauniv.ac.in/',
    syllabusPageUrl: 'https://www.dauniv.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'jiwanji university': {
    name: 'Jiwanji University',
    officialWebsite: 'https://jiwaji.edu/',
    syllabusPageUrl: 'https://jiwaji.edu/syllabus.asp',
    universityType: 'State Public University'
  },
  'rani durgavati vishwavidyalaya': {
    name: 'Rani Durgavati Vishwavidyalaya',
    officialWebsite: 'http://www.rdunijbpin.org/',
    syllabusPageUrl: 'http://www.rdunijbpin.org/syllabus.php',
    universityType: 'State Public University'
  },
  'awadhesh pratap singh university': {
    name: 'Awadhesh Pratap Singh University',
    officialWebsite: 'https://apsurewa.ac.in/',
    syllabusPageUrl: 'https://apsurewa.ac.in/syllabus',
    universityType: 'State Public University'
  },
  'dr. harisingh gour university (sagar university)': {
    name: 'Dr. Harisingh Gour University (Sagar University)',
    officialWebsite: 'https://dhsgsu.edu.in/',
    syllabusPageUrl: 'https://dhsgsu.edu.in/syllabus',
    universityType: 'Central University'
  },
  'rajiv gandhi proudyogiki vishwavidyalaya (rgpv)': {
    name: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)',
    officialWebsite: 'https://rgpv.ac.in/',
    syllabusPageUrl: 'https://rgpv.ac.in/uni/frm_ViewScheme.aspx',
    universityType: 'State Technological University'
  },
  'iit indore': {
    name: 'IIT Indore',
    officialWebsite: 'https://iiti.ac.in/',
    syllabusPageUrl: 'https://iiti.ac.in/page/academic-curriculum',
    universityType: 'Institute of National Importance'
  },

  // 14. Maharashtra
  'university of mumbai': {
    name: 'University of Mumbai',
    officialWebsite: 'https://mu.ac.in/',
    syllabusPageUrl: 'https://mu.ac.in/syllabus',
    universityType: 'State Public University'
  },
  'savitribai phule pune university (sppu)': {
    name: 'Savitribai Phule Pune University (SPPU)',
    officialWebsite: 'http://www.unipune.ac.in/',
    syllabusPageUrl: 'http://www.unipune.ac.in/syllabi/',
    universityType: 'State Public University'
  },
  'rashtrasant tukadoji maharaj nagpur university (rtmnu)': {
    name: 'Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU)',
    officialWebsite: 'https://nagpuruniversity.ac.in/',
    syllabusPageUrl: 'https://nagpuruniversity.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'shivaji university, kolhapur': {
    name: 'Shivaji University, Kolhapur',
    officialWebsite: 'https://unishivaji.ac.in/',
    syllabusPageUrl: 'https://unishivaji.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'dr. babasaheb ambedkar marathwada university': {
    name: 'Dr. Babasaheb Ambedkar Marathwada University',
    officialWebsite: 'https://bamu.ac.in/',
    syllabusPageUrl: 'https://bamu.ac.in/syllabus.aspx',
    universityType: 'State Public University'
  },
  'sant gadge baba amravati university': {
    name: 'Sant Gadge Baba Amravati University',
    officialWebsite: 'https://sgbau.ac.in/',
    syllabusPageUrl: 'https://sgbau.ac.in/syllabus.aspx',
    universityType: 'State Public University'
  },
  'kavayitri bahinabai chaudhari north maharashtra university': {
    name: 'Kavayitri Bahinabai Chaudhari North Maharashtra University',
    officialWebsite: 'https://nmu.ac.in/',
    syllabusPageUrl: 'https://nmu.ac.in/academics/syllabus',
    universityType: 'State Public University'
  },
  'solapur university': {
    name: 'Solapur University',
    officialWebsite: 'https://su.digitaluniversity.ac/',
    syllabusPageUrl: 'https://su.digitaluniversity.ac/syllabus.aspx',
    universityType: 'State Public University'
  },
  'yashwantrao chavan maharashtra open university (ycmou)': {
    name: 'Yashwantrao Chavan Maharashtra Open University (YCMOU)',
    officialWebsite: 'https://ycmou.ac.in/',
    syllabusPageUrl: 'https://ycmou.ac.in/academics',
    universityType: 'State Open University'
  },
  'iit bombay': {
    name: 'IIT Bombay',
    officialWebsite: 'https://iitb.ac.in/',
    syllabusPageUrl: 'https://iitb.ac.in/academics/curriculum',
    universityType: 'Institute of Eminence'
  },

  // 15. Manipur
  'manipur university': {
    name: 'Manipur University',
    officialWebsite: 'https://www.manipuruniv.ac.in/',
    syllabusPageUrl: 'https://www.manipuruniv.ac.in/syllabus.php',
    universityType: 'Central University'
  },
  'central agricultural university': {
    name: 'Central Agricultural University',
    officialWebsite: 'https://cau.ac.in/',
    syllabusPageUrl: 'https://cau.ac.in/academics/',
    universityType: 'Central Agricultural University'
  },
  'national institute of technology, manipur': {
    name: 'National Institute of Technology, Manipur',
    officialWebsite: 'http://www.nitmanipur.ac.in/',
    syllabusPageUrl: 'http://www.nitmanipur.ac.in/academics',
    universityType: 'Institute of National Importance'
  },
  'manipur technical university': {
    name: 'Manipur Technical University',
    officialWebsite: 'https://mtu.ac.in/',
    syllabusPageUrl: 'https://mtu.ac.in/curriculum-syllabus/',
    universityType: 'State Technological University'
  },

  // 16. Meghalaya
  'north-eastern hill university (nehu)': {
    name: 'North-Eastern Hill University (NEHU)',
    officialWebsite: 'https://nehu.ac.in/',
    syllabusPageUrl: 'https://nehu.ac.in/syllabus.php',
    universityType: 'Central University'
  },
  'university of science and technology, meghalaya (ustm)': {
    name: 'University of Science and Technology, Meghalaya (USTM)',
    officialWebsite: 'https://ustm.ac.in/',
    syllabusPageUrl: 'https://ustm.ac.in/course-curriculum/',
    universityType: 'State Private University'
  },
  'national institute of technology, meghalaya': {
    name: 'National Institute of Technology, Meghalaya',
    officialWebsite: 'https://nitm.ac.in/',
    syllabusPageUrl: 'https://nitm.ac.in/academics/syllabus',
    universityType: 'Institute of National Importance'
  },
  'martin luther christian university': {
    name: 'Martin Luther Christian University',
    officialWebsite: 'https://mlcuniv.in/',
    syllabusPageUrl: 'https://mlcuniv.in/academics/',
    universityType: 'State Private University'
  },

  // 17. Mizoram
  'mizoram university': {
    name: 'Mizoram University',
    officialWebsite: 'https://mzu.edu.in/',
    syllabusPageUrl: 'https://mzu.edu.in/syllabus/',
    universityType: 'Central University'
  },
  'icfai university mizoram': {
    name: 'ICFAI University Mizoram',
    officialWebsite: 'https://mizoram.icfaiuniversity.in/',
    syllabusPageUrl: 'https://mizoram.icfaiuniversity.in/programs.html',
    universityType: 'State Private University'
  },
  'national institute of technology, mizoram': {
    name: 'National Institute of Technology, Mizoram',
    officialWebsite: 'https://nitmz.ac.in/',
    syllabusPageUrl: 'https://nitmz.ac.in/academics/curriculum',
    universityType: 'Institute of National Importance'
  },

  // 18. Nagaland
  'nagaland university': {
    name: 'Nagaland University',
    officialWebsite: 'https://nagalanduniversity.ac.in/',
    syllabusPageUrl: 'https://nagalanduniversity.ac.in/syllabus.php',
    universityType: 'Central University'
  },
  'global open university nagaland': {
    name: 'Global Open University Nagaland',
    officialWebsite: 'https://nagaland.net.in/',
    syllabusPageUrl: 'https://nagaland.net.in/programmes.html',
    universityType: 'State Open University'
  },
  'national institute of technology, nagaland': {
    name: 'National Institute of Technology, Nagaland',
    officialWebsite: 'https://nitnagaland.ac.in/',
    syllabusPageUrl: 'https://nitnagaland.ac.in/academics/syllabus',
    universityType: 'Institute of National Importance'
  },

  // 19. Odisha
  'utkal university': {
    name: 'Utkal University',
    officialWebsite: 'https://utkaluniversity.ac.in/',
    syllabusPageUrl: 'https://utkaluniversity.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'berhampur university': {
    name: 'Berhampur University',
    officialWebsite: 'https://bamu.nic.in/',
    syllabusPageUrl: 'https://bamu.nic.in/syllabus.php',
    universityType: 'State Public University'
  },
  'sambalpur university': {
    name: 'Sambalpur University',
    officialWebsite: 'https://suniv.ac.in/',
    syllabusPageUrl: 'https://suniv.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'fakir mohan university': {
    name: 'Fakir Mohan University',
    officialWebsite: 'https://fmuniversity.nic.in/',
    syllabusPageUrl: 'https://fmuniversity.nic.in/syllabus.php',
    universityType: 'State Public University'
  },
  'north orissa university (sri ram chandra bhanj deo university)': {
    name: 'North Orissa University (Sri Ram Chandra Bhanj Deo University)',
    officialWebsite: 'https://nou.nic.in/',
    syllabusPageUrl: 'https://nou.nic.in/syllabus.php',
    universityType: 'State Public University'
  },
  'ravenshaw university': {
    name: 'Ravenshaw University',
    officialWebsite: 'https://ravenshawuniversity.ac.in/',
    syllabusPageUrl: 'https://ravenshawuniversity.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'gangadhar meher university': {
    name: 'Gangadhar Meher University',
    officialWebsite: 'https://gmuniversity.ac.in/',
    syllabusPageUrl: 'https://gmuniversity.ac.in/academics/syllabus',
    universityType: 'State Public University'
  },
  'biju patnaik university of technology (bput)': {
    name: 'Biju Patnaik University of Technology (BPUT)',
    officialWebsite: 'https://bput.ac.in/',
    syllabusPageUrl: 'https://bput.ac.in/syllabus.php',
    universityType: 'State Technological University'
  },
  'veer surendra sai university of technology (vssut)': {
    name: 'Veer Surendra Sai University of Technology (VSSUT)',
    officialWebsite: 'https://vssut.ac.in/',
    syllabusPageUrl: 'https://vssut.ac.in/academic-curriculum.php',
    universityType: 'State Technological University'
  },
  'national institute of technology, rourkela': {
    name: 'National Institute of Technology, Rourkela',
    officialWebsite: 'https://nitrkl.ac.in/',
    syllabusPageUrl: 'https://nitrkl.ac.in/academics/curriculum',
    universityType: 'Institute of National Importance'
  },
  'iit bhubaneswar': {
    name: 'IIT Bhubaneswar',
    officialWebsite: 'https://iitbbs.ac.in/',
    syllabusPageUrl: 'https://iitbbs.ac.in/academic-curriculum',
    universityType: 'Institute of National Importance'
  },

  // 20. Punjab
  'panjab university (pu chandigarh)': {
    name: 'Panjab University (PU Chandigarh)',
    officialWebsite: 'https://puchd.ac.in/',
    syllabusPageUrl: 'https://puchd.ac.in/syllabus.php',
    universityType: 'Inter-State / Central University'
  },
  'punjabi university, patiala': {
    name: 'Punjabi University, Patiala',
    officialWebsite: 'http://punjabiuniversity.ac.in/',
    syllabusPageUrl: 'http://punjabiuniversity.ac.in/syllabi.aspx',
    universityType: 'State Public University'
  },
  'guru nanak dev university (gndu amritsar)': {
    name: 'Guru Nanak Dev University (GNDU Amritsar)',
    officialWebsite: 'https://gndu.ac.in/',
    syllabusPageUrl: 'https://gndu.ac.in/syllabus.asp',
    universityType: 'State Public University'
  },
  'punjab agricultural university (pau)': {
    name: 'Punjab Agricultural University (PAU)',
    officialWebsite: 'https://pau.edu/',
    syllabusPageUrl: 'https://pau.edu/academics',
    universityType: 'State Agricultural University'
  },
  'i.k. gujral punjab technical university (ikg ptu)': {
    name: 'I.K. Gujral Punjab Technical University (IKG PTU)',
    officialWebsite: 'https://ptu.ac.in/',
    syllabusPageUrl: 'https://ptu.ac.in/syllabus/',
    universityType: 'State Technological University'
  },
  'thapar institute of engineering and technology': {
    name: 'Thapar Institute of Engineering and Technology',
    officialWebsite: 'https://thapar.edu/',
    syllabusPageUrl: 'https://thapar.edu/academics/curriculum',
    universityType: 'Deemed University'
  },
  'iit ropar': {
    name: 'IIT Ropar',
    officialWebsite: 'https://iitrpr.ac.in/',
    syllabusPageUrl: 'https://iitrpr.ac.in/academics/curriculum',
    universityType: 'Institute of National Importance'
  },

  // 21. Rajasthan
  'university of rajasthan (uniraj jaipur)': {
    name: 'University of Rajasthan (UniRaj Jaipur)',
    officialWebsite: 'https://uniraj.ac.in/',
    syllabusPageUrl: 'https://uniraj.ac.in/student/syllabus.php',
    universityType: 'State Public University'
  },
  'mohanlal sukhadia university': {
    name: 'Mohanlal Sukhadia University',
    officialWebsite: 'https://mlsu.ac.in/',
    syllabusPageUrl: 'https://mlsu.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'maharaja surajmal brij university': {
    name: 'Maharaja Surajmal Brij University',
    officialWebsite: 'https://msbrijuniversity.ac.in/',
    syllabusPageUrl: 'https://msbrijuniversity.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'jai narain vyas university': {
    name: 'Jai Narain Vyas University',
    officialWebsite: 'https://jnvu.edu.in/',
    syllabusPageUrl: 'https://jnvu.edu.in/syllabus/',
    universityType: 'State Public University'
  },
  'maharshi dayanand saraswati university': {
    name: 'Maharshi Dayanand Saraswati University',
    officialWebsite: 'https://mdsuajmer.ac.in/',
    syllabusPageUrl: 'https://mdsuajmer.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'kota university': {
    name: 'Kota University',
    officialWebsite: 'https://uok.ac.in/',
    syllabusPageUrl: 'https://uok.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'rajasthan technical university (rtu kota)': {
    name: 'Rajasthan Technical University (RTU Kota)',
    officialWebsite: 'https://rtu.ac.in/',
    syllabusPageUrl: 'https://rtu.ac.in/syllabus/',
    universityType: 'State Technological University'
  },
  'vardhman mahaveer open university (vmou)': {
    name: 'Vardhman Mahaveer Open University (VMOU)',
    officialWebsite: 'https://vmou.ac.in/',
    syllabusPageUrl: 'https://vmou.ac.in/programmes',
    universityType: 'State Open University'
  },
  'bits pilani': {
    name: 'BITS Pilani',
    officialWebsite: 'https://bits-pilani.ac.in/',
    syllabusPageUrl: 'https://bits-pilani.ac.in/academics/curriculum',
    universityType: 'Institute of Eminence'
  },

  // 22. Sikkim
  'sikkim university': {
    name: 'Sikkim University',
    officialWebsite: 'https://cus.ac.in/',
    syllabusPageUrl: 'https://cus.ac.in/syllabus.php',
    universityType: 'Central University'
  },
  'sikkim manipal university': {
    name: 'Sikkim Manipal University',
    officialWebsite: 'https://smu.edu.in/',
    syllabusPageUrl: 'https://smu.edu.in/academics/curriculum',
    universityType: 'State Private University'
  },
  'national institute of technology, sikkim': {
    name: 'National Institute of Technology, Sikkim',
    officialWebsite: 'http://nitsikkim.ac.in/',
    syllabusPageUrl: 'http://nitsikkim.ac.in/academics/curriculum',
    universityType: 'Institute of National Importance'
  },

  // 23. Tamil Nadu
  'university of madras': {
    name: 'University of Madras',
    officialWebsite: 'https://www.unom.ac.in/',
    syllabusPageUrl: 'https://www.unom.ac.in/index.php?route=academics/syllabus',
    universityType: 'State Public University'
  },
  'anna university': {
    name: 'Anna University',
    officialWebsite: 'https://annauniv.edu/',
    syllabusPageUrl: 'https://annauniv.edu/curriculum.php',
    universityType: 'State Technological University'
  },
  'madurai kamaraj university': {
    name: 'Madurai Kamaraj University',
    officialWebsite: 'https://mkuniversity.ac.in/',
    syllabusPageUrl: 'https://mkuniversity.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'bharathiar university': {
    name: 'Bharathiar University',
    officialWebsite: 'https://b-u.ac.in/',
    syllabusPageUrl: 'https://b-u.ac.in/syllabus',
    universityType: 'State Public University'
  },
  'bharathidasan university': {
    name: 'Bharathidasan University',
    officialWebsite: 'https://bdu.ac.in/',
    syllabusPageUrl: 'https://bdu.ac.in/academics/syllabi/',
    universityType: 'State Public University'
  },
  'manonmaniam sundaranar university': {
    name: 'Manonmaniam Sundaranar University',
    officialWebsite: 'https://msuniv.ac.in/',
    syllabusPageUrl: 'https://msuniv.ac.in/academics/syllabus',
    universityType: 'State Public University'
  },
  'alagappa university': {
    name: 'Alagappa University',
    officialWebsite: 'https://alagappauniversity.ac.in/',
    syllabusPageUrl: 'https://alagappauniversity.ac.in/academics/syllabus',
    universityType: 'State Public University'
  },
  'tamil nadu open university (tnou)': {
    name: 'Tamil Nadu Open University (TNOU)',
    officialWebsite: 'https://tnou.ac.in/',
    syllabusPageUrl: 'https://tnou.ac.in/curriculum/',
    universityType: 'State Open University'
  },
  'iit madras': {
    name: 'IIT Madras',
    officialWebsite: 'https://iitm.ac.in/',
    syllabusPageUrl: 'https://iitm.ac.in/academics/curriculum',
    universityType: 'Institute of Eminence'
  },
  'national institute of technology, tiruchirappalli (nit trichy)': {
    name: 'National Institute of Technology, Tiruchirappalli (NIT Trichy)',
    officialWebsite: 'https://nitt.edu/',
    syllabusPageUrl: 'https://nitt.edu/home/academics/curriculum/',
    universityType: 'Institute of National Importance'
  },

  // 24. Telangana
  'osmania university': {
    name: 'Osmania University',
    officialWebsite: 'https://www.osmania.ac.in/',
    syllabusPageUrl: 'https://www.osmania.ac.in/syllabus-ug.php',
    universityType: 'State Public University'
  },
  'kakatiya university': {
    name: 'Kakatiya University',
    officialWebsite: 'https://kakatiya.ac.in/',
    syllabusPageUrl: 'https://kakatiya.ac.in/syllabus',
    universityType: 'State Public University'
  },
  'jntu hyderabad (jntuh)': {
    name: 'JNTU Hyderabad (JNTUH)',
    officialWebsite: 'https://jntuh.ac.in/',
    syllabusPageUrl: 'https://jntuh.ac.in/academics/syllabus',
    universityType: 'State Technological University'
  },
  'telangana university': {
    name: 'Telangana University',
    officialWebsite: 'https://telanganauniversity.ac.in/',
    syllabusPageUrl: 'https://telanganauniversity.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'mahatma gandhi university, nalgonda': {
    name: 'Mahatma Gandhi University, Nalgonda',
    officialWebsite: 'https://mguniversity.ac.in/',
    syllabusPageUrl: 'https://mguniversity.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'palamuru university': {
    name: 'Palamuru University',
    officialWebsite: 'https://palamuruuniversity.ac.in/',
    syllabusPageUrl: 'https://palamuruuniversity.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'satavahana university': {
    name: 'Satavahana University',
    officialWebsite: 'https://satavahana.ac.in/',
    syllabusPageUrl: 'https://satavahana.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'dr. b.r. ambedkar open university (braou)': {
    name: 'Dr. B.R. Ambedkar Open University (BRAOU)',
    officialWebsite: 'https://braou.ac.in/',
    syllabusPageUrl: 'https://braou.ac.in/programmes-offered/',
    universityType: 'State Open University'
  },
  'iit hyderabad': {
    name: 'IIT Hyderabad',
    officialWebsite: 'https://iith.ac.in/',
    syllabusPageUrl: 'https://iith.ac.in/academics/curriculum',
    universityType: 'Institute of National Importance'
  },

  // 25. Tripura
  'tripura university': {
    name: 'Tripura University',
    officialWebsite: 'https://tripurauniv.ac.in/',
    syllabusPageUrl: 'https://tripurauniv.ac.in/academics/syllabus.php',
    universityType: 'Central University'
  },
  'icfai university tripura': {
    name: 'ICFAI University Tripura',
    officialWebsite: 'https://iutripura.edu.in/',
    syllabusPageUrl: 'https://iutripura.edu.in/programmes.html',
    universityType: 'State Private University'
  },
  'national institute of technology, tripura': {
    name: 'National Institute of Technology, Tripura',
    officialWebsite: 'https://nita.ac.in/',
    syllabusPageUrl: 'https://nita.ac.in/academics/curriculum',
    universityType: 'Institute of National Importance'
  },
  'maharaja bir bikram university': {
    name: 'Maharaja Bir Bikram University',
    officialWebsite: 'https://mbbuniversity.ac.in/',
    syllabusPageUrl: 'https://mbbuniversity.ac.in/syllabus.php',
    universityType: 'State Public University'
  },

  // 26. Uttar Pradesh
  'university of lucknow': {
    name: 'University of Lucknow',
    officialWebsite: 'https://lkouniv.ac.in/',
    syllabusPageUrl: 'https://lkouniv.ac.in/en/page/syllabus',
    universityType: 'State Public University'
  },
  'banaras hindu university (bhu)': {
    name: 'Banaras Hindu University (BHU)',
    officialWebsite: 'https://bhu.ac.in/',
    syllabusPageUrl: 'https://bhu.ac.in/syllabus/',
    universityType: 'Central University'
  },
  'aligarh muslim university (amu)': {
    name: 'Aligarh Muslim University (AMU)',
    officialWebsite: 'https://amu.ac.in/',
    syllabusPageUrl: 'https://amu.ac.in/academics/courses-and-syllabus',
    universityType: 'Central University'
  },
  'deen dayal upadhyaya gorakhpur university': {
    name: 'Deen Dayal Upadhyaya Gorakhpur University',
    officialWebsite: 'https://ddugu.ac.in/',
    syllabusPageUrl: 'https://ddugu.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'dr. bhimrao ambedkar university, agra': {
    name: 'Dr. Bhimrao Ambedkar University, Agra',
    officialWebsite: 'https://dbrau.ac.in/',
    syllabusPageUrl: 'https://dbrau.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'dr. ram manohar lohia avadh university': {
    name: 'Dr. Ram Manohar Lohia Avadh University',
    officialWebsite: 'https://rmlau.ac.in/',
    syllabusPageUrl: 'https://rmlau.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'chhatrapati shahu ji maharaj university (csjmu kanpur)': {
    name: 'Chhatrapati Shahu Ji Maharaj University (CSJMU Kanpur)',
    officialWebsite: 'https://csjmu.ac.in/',
    syllabusPageUrl: 'https://csjmu.ac.in/academics/syllabus/',
    universityType: 'State Public University'
  },
  'mahatma gandhi kashi vidyapith': {
    name: 'Mahatma Gandhi Kashi Vidyapith',
    officialWebsite: 'https://mgkvp.ac.in/',
    syllabusPageUrl: 'https://mgkvp.ac.in/syllabus.aspx',
    universityType: 'State Public University'
  },
  'veer bahadur singh purvanchal university': {
    name: 'Veer Bahadur Singh Purvanchal University',
    officialWebsite: 'https://vbspu.ac.in/',
    syllabusPageUrl: 'https://vbspu.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'ccs university meerut (chaudhary charan singh university)': {
    name: 'CCS University Meerut (Chaudhary Charan Singh University)',
    officialWebsite: 'https://ccsuniversity.ac.in/',
    syllabusPageUrl: 'https://ccsuniversity.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'bundelkhand university': {
    name: 'Bundelkhand University',
    officialWebsite: 'https://bujhansi.ac.in/',
    syllabusPageUrl: 'https://bujhansi.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'dr. a.p.j. abdul kalam technical university (aktu)': {
    name: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
    officialWebsite: 'https://aktu.ac.in/',
    syllabusPageUrl: 'https://aktu.ac.in/syllabus.html',
    universityType: 'State Technological University'
  },
  'uttar pradesh rajarshi tandon open university (uprtou)': {
    name: 'Uttar Pradesh Rajarshi Tandon Open University (UPRTOU)',
    officialWebsite: 'https://uprtou.ac.in/',
    syllabusPageUrl: 'https://uprtou.ac.in/syllabus.php',
    universityType: 'State Open University'
  },
  'iit kanpur': {
    name: 'IIT Kanpur',
    officialWebsite: 'https://iitk.ac.in/',
    syllabusPageUrl: 'https://iitk.ac.in/doaa/curriculum',
    universityType: 'Institute of Eminence'
  },

  // 27. Uttarakhand
  'kumaun university': {
    name: 'Kumaun University',
    officialWebsite: 'https://www.kunainital.ac.in/',
    syllabusPageUrl: 'https://www.kunainital.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'hnb garhwal university (hemvati nandan bahuguna garhwal university)': {
    name: 'HNB Garhwal University (Hemvati Nandan Bahuguna Garhwal University)',
    officialWebsite: 'https://www.hnbgu.ac.in/',
    syllabusPageUrl: 'https://www.hnbgu.ac.in/syllabus',
    universityType: 'Central University'
  },
  'gurukul kangri vishwavidyalaya': {
    name: 'Gurukul Kangri Vishwavidyalaya',
    officialWebsite: 'https://gkv.ac.in/',
    syllabusPageUrl: 'https://gkv.ac.in/academics/syllabus/',
    universityType: 'Deemed University'
  },
  'uttarakhand open university': {
    name: 'Uttarakhand Open University',
    officialWebsite: 'https://uou.ac.in/',
    syllabusPageUrl: 'https://uou.ac.in/programmes',
    universityType: 'State Open University'
  },
  'uttarakhand technical university (utu)': {
    name: 'Uttarakhand Technical University (UTU)',
    officialWebsite: 'https://uktech.ac.in/',
    syllabusPageUrl: 'https://uktech.ac.in/syllabus/',
    universityType: 'State Technological University'
  },
  'iit roorkee': {
    name: 'IIT Roorkee',
    officialWebsite: 'https://iitr.ac.in/',
    syllabusPageUrl: 'https://iitr.ac.in/academics/curriculum',
    universityType: 'Institute of National Importance'
  },

  // 28. West Bengal
  'west bengal state university': {
    name: 'West Bengal State University',
    officialWebsite: 'https://wbsu.ac.in/',
    syllabusPageUrl: 'https://wbsu.ac.in/web/ug-syllabus/',
    universityType: 'State Public University'
  },
  'university of calcutta': {
    name: 'University of Calcutta',
    officialWebsite: 'https://www.caluniv.ac.in/',
    syllabusPageUrl: 'https://www.caluniv.ac.in/news/syllabus.html',
    universityType: 'State Public University'
  },
  'university of burdwan': {
    name: 'University of Burdwan',
    officialWebsite: 'https://www.buruniv.ac.in/',
    syllabusPageUrl: 'https://www.buruniv.ac.in/Syllabus/Syllabus_UG.html',
    universityType: 'State Public University'
  },
  'jadavpur university': {
    name: 'Jadavpur University',
    officialWebsite: 'http://www.jaduniv.edu.in/',
    syllabusPageUrl: 'http://www.jaduniv.edu.in/syllabus.php',
    universityType: 'State Public University'
  },
  'university of kalyani': {
    name: 'University of Kalyani',
    officialWebsite: 'https://klyuniv.ac.in/',
    syllabusPageUrl: 'https://klyuniv.ac.in/syllabus.php',
    universityType: 'State Public University'
  },
  'visva-bharati university': {
    name: 'Visva-Bharati University',
    officialWebsite: 'http://www.visvabharati.ac.in/',
    syllabusPageUrl: 'http://www.visvabharati.ac.in/Syllabus.html',
    universityType: 'Central University'
  },
  'north bengal university': {
    name: 'North Bengal University',
    officialWebsite: 'https://nbu.ac.in/',
    syllabusPageUrl: 'https://nbu.ac.in/academics/syllabus.php',
    universityType: 'State Public University'
  },
  'vidyasagar university': {
    name: 'Vidyasagar University',
    officialWebsite: 'https://vidyasagar.ac.in/',
    syllabusPageUrl: 'https://vidyasagar.ac.in/Academics/Syllabus.aspx',
    universityType: 'State Public University'
  },
  'netaji subhas open university': {
    name: 'Netaji Subhas Open University',
    officialWebsite: 'https://wbnsou.ac.in/',
    syllabusPageUrl: 'https://wbnsou.ac.in/academics/syllabus.shtml',
    universityType: 'State Open University'
  },
  'maulana abul kalam azad university of technology (makaut)': {
    name: 'Maulana Abul Kalam Azad University of Technology (MAKAUT)',
    officialWebsite: 'https://makautwb.ac.in/',
    syllabusPageUrl: 'https://makautwb.ac.in/page.php?id=186',
    universityType: 'State Technological University'
  },
  'iit kharagpur': {
    name: 'IIT Kharagpur',
    officialWebsite: 'https://iitkgp.ac.in/',
    syllabusPageUrl: 'https://iitkgp.ac.in/curriculum',
    universityType: 'Institute of Eminence'
  }
};

/**
 * Normalizes a university search string into a lookup key
 */
function normalizeKey(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[,\.()]/g, '');
}

/**
 * Retrieves official university portal and syllabus information.
 * Uses exact match, normalized match, or partial fuzzy search.
 */
export function lookupOfficialUniversity(
  universityName: string | undefined | null,
  stateName?: string
): OfficialUniversityData | null {
  if (!universityName || !universityName.trim()) return null;
  const rawKey = universityName.trim().toLowerCase();

  // 1. Exact match
  if (OFFICIAL_UNIVERSITY_DIRECTORY[rawKey]) {
    return OFFICIAL_UNIVERSITY_DIRECTORY[rawKey];
  }

  // 2. Normalized key match
  const normKey = normalizeKey(universityName);
  for (const [key, val] of Object.entries(OFFICIAL_UNIVERSITY_DIRECTORY)) {
    if (normalizeKey(key) === normKey) {
      return val;
    }
  }

  // 3. Substring match
  for (const [key, val] of Object.entries(OFFICIAL_UNIVERSITY_DIRECTORY)) {
    if (key.includes(rawKey) || rawKey.includes(key)) {
      return val;
    }
  }

  // 4. Word-token overlap match
  const rawWords = rawKey.split(/\s+/).filter((w) => w.length > 3);
  let bestMatch: OfficialUniversityData | null = null;
  let bestScore = 0;
  for (const [key, val] of Object.entries(OFFICIAL_UNIVERSITY_DIRECTORY)) {
    let score = 0;
    for (const w of rawWords) {
      if (key.includes(w)) score++;
    }
    if (score > bestScore && score >= 2) {
      bestScore = score;
      bestMatch = val;
    }
  }

  return bestMatch;
}
