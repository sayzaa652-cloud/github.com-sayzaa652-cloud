export interface DegreeUniversityReference {
  name: string;
  officialWebsite?: string;
  syllabusPageUrl?: string;
  syllabusVerified: boolean;
  syllabusStatusLabel: string;
  universityType?: string;
}

export interface DegreeStateMetadata {
  state: string;
  regionalLanguage:
    | 'Telugu'
    | 'Hindi'
    | 'Assamese'
    | 'Konkani'
    | 'Gujarati'
    | 'Kannada'
    | 'Malayalam'
    | 'Marathi'
    | 'Odia'
    | 'Punjabi'
    | 'Tamil'
    | 'Bengali';
  secondaryLanguage?: string;
  ugFrameworkNote: string;
  universityReferences: DegreeUniversityReference[];
}

export interface StateUniversities {
  state: string;
  universities: string[];
}

const UNVERIFIED_SYLLABUS_LABEL = 'Official university website – syllabus page not verified';

export const DEGREE_STATES_28_METADATA: DegreeStateMetadata[] = [
  {
    state: 'Andhra Pradesh',
    regionalLanguage: 'Telugu',
    ugFrameworkNote: 'Consolidated UG curriculum aligned with APSCHE / UGC NEP-2020 Honours & Major-Minor structure across AP state universities.',
    universityReferences: [
      {
        name: 'Andhra University',
        officialWebsite: 'https://www.andhrauniversity.edu.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Sri Venkateswara University',
        officialWebsite: 'https://svuniversity.edu.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Acharya Nagarjuna University',
        officialWebsite: 'https://www.nagarjunauniversity.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Rayalaseema University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Yogi Vemana University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Krishna University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Adikavi Nannaya University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Vikrama Simhapuri University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Dr. B.R. Ambedkar University, Srikakulam', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Jawaharlal Nehru Technological University, Kakinada (JNTUK)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'JNTU Anantapur (JNTUA)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Sri Krishnadevaraya University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Arunachal Pradesh',
    regionalLanguage: 'Hindi',
    ugFrameworkNote: 'Consolidated UG CBCS/NEP-2020 framework supporting university degree programs in Arunachal Pradesh.',
    universityReferences: [
      {
        name: 'Rajiv Gandhi University',
        officialWebsite: 'https://rgu.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'Central University'
      },
      { name: 'Arunachal University of Studies', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Himalayan University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Indira Gandhi Technological and Medical Sciences University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'North Eastern Regional Institute of Science and Technology (NERIST)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Assam',
    regionalLanguage: 'Assamese',
    ugFrameworkNote: 'Consolidated UG FYUGP / CBCS foundation subjects tailored for Assam affiliating universities.',
    universityReferences: [
      {
        name: 'Gauhati University',
        officialWebsite: 'https://gauhati.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Dibrugarh University',
        officialWebsite: 'https://dibru.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Assam University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Bodoland University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Cotton University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Krishna Kanta Handiqui State Open University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Kumar Bhaskar Varma Sanskrit and Ancient Studies University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Rabindranath Tagore University, Assam', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Assam Agricultural University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Tezpur University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'National Institute of Technology, Silchar', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Bihar',
    regionalLanguage: 'Hindi',
    ugFrameworkNote: 'Consolidated 4-Year / 3-Year UG CBCS core & elective concepts aligned with Bihar state university standards.',
    universityReferences: [
      {
        name: 'Patna University',
        officialWebsite: 'https://pup.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Magadh University',
        officialWebsite: 'https://magadhuniversity.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Babasaheb Bhimrao Ambedkar Bihar University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Lalit Narayan Mithila University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Veer Kunwar Singh University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Bhagalpur University (Tilka Manjhi Bhagalpur University)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Kameshwar Singh Darbhanga Sanskrit University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Bhupendra Narayan Mandal University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Munger University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Purnea University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Patliputra University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'J.P. University (Jai Prakash University)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Aryabhatta Knowledge University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Nalanda Open University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Chhattisgarh',
    regionalLanguage: 'Hindi',
    ugFrameworkNote: 'Consolidated UG curriculum supporting Chhattisgarh state & central universities.',
    universityReferences: [
      {
        name: 'Pt. Ravishankar Shukla University',
        officialWebsite: 'https://www.prsu.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Guru Ghasidas Vishwavidyalaya', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Bastar University (Shahid Nandkumar Patel Vishwavidyalaya)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Sarguja University (Sant Gahira Guru Vishwavidyalaya)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Hemchand Yadav Vishwavidyalaya', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Indira Kala Sangit Vishwavidyalaya', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Hidayatullah National Law University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Chhattisgarh Swami Vivekanand Technical University (CSVTU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Goa',
    regionalLanguage: 'Konkani',
    secondaryLanguage: 'Marathi',
    ugFrameworkNote: 'Consolidated NEP-2020 / CBCS UG curriculum tailored for Goa affiliating and autonomous degree institutions.',
    universityReferences: [
      {
        name: 'Goa University',
        officialWebsite: 'https://www.unigoa.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Birla Institute of Technology and Science (BITS Pilani), Goa Campus', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'National Institute of Technology, Goa', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Gujarat',
    regionalLanguage: 'Gujarati',
    ugFrameworkNote: 'Consolidated UG CBCS / NEP-2020 common core and specialization curriculum across Gujarat universities.',
    universityReferences: [
      {
        name: 'Gujarat University',
        officialWebsite: 'https://www.gujaratuniversity.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Saurashtra University',
        officialWebsite: 'https://saurashtrauniversity.edu/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Maharaja Sayajirao University of Baroda (MSU Baroda)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Sardar Patel University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Veer Narmad South Gujarat University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Hemchandracharya North Gujarat University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Gujarat Technological University (GTU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Dr. Babasaheb Ambedkar Open University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Central University of Gujarat', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'IIT Gandhinagar', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Haryana',
    regionalLanguage: 'Hindi',
    ugFrameworkNote: 'Consolidated UG curriculum supporting Haryana state public and technical universities.',
    universityReferences: [
      {
        name: 'Maharshi Dayanand University (MDU Rohtak)',
        officialWebsite: 'https://mdu.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Kurukshetra University',
        officialWebsite: 'https://kuk.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Chaudhary Devi Lal University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Guru Jambheshwar University of Science and Technology', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Deen Bandhu Chhotu Ram University of Science and Technology', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Indira Gandhi University, Meerpur', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Central University of Haryana', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'National Dairy Research Institute (NDRI)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Himachal Pradesh',
    regionalLanguage: 'Hindi',
    ugFrameworkNote: 'Consolidated UG CBCS / NEP-2020 learning notes mapped for Himachal Pradesh universities.',
    universityReferences: [
      {
        name: 'Himachal Pradesh University (HPU Shimla)',
        officialWebsite: 'https://hpuniv.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Central University of Himachal Pradesh', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Dr. Yashwant Singh Parmar University of Horticulture and Forestry', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Chaudhary Sarwan Kumar Himachal Pradesh Krishi Vishvavidyalaya', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'National Institute of Technology, Hamirpur', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Jaypee University of Information Technology', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Jharkhand',
    regionalLanguage: 'Hindi',
    ugFrameworkNote: 'Consolidated FYUGP / CBCS undergraduate curriculum supporting Jharkhand universities.',
    universityReferences: [
      {
        name: 'Ranchi University',
        officialWebsite: 'https://ranchiuniversity.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Vinoba Bhave University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Sido Kanhu Murmu University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Nilamber-Pitamber University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Kolhan University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Dr. Shyama Prasad Mukherjee University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Jharkhand Rai University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Central University of Jharkhand', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'BIT Mesra', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Karnataka',
    regionalLanguage: 'Kannada',
    ugFrameworkNote: 'Consolidated UG SEP / NEP-2020 core curriculum supporting Karnataka state, technical, and women universities.',
    universityReferences: [
      {
        name: 'Bengaluru City University',
        officialWebsite: 'https://bcu.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Karnatak University, Dharwad',
        officialWebsite: 'https://www.kud.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: "Karnataka State Akkamahadevi Women's University",
        officialWebsite: 'https://www.kswu.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Bangalore University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'University of Mysore', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Mangalore University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Kuvempu University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Gulbarga University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Rani Channamma University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Tumkur University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Davangere University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Vijayanagara Sri Krishnadevaraya University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Visvesvaraya Technological University (VTU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Karnataka State Open University (KSOU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'National Institute of Technology Karnataka (NITK Surathkal)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Indian Institute of Science (IISc Bengaluru)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Kerala',
    regionalLanguage: 'Malayalam',
    ugFrameworkNote: 'Consolidated FYUGP / CBCS degree concepts aligned with Kerala state & technological universities.',
    universityReferences: [
      {
        name: 'University of Kerala',
        officialWebsite: 'https://www.keralauniversity.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'University of Calicut',
        officialWebsite: 'https://uoc.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Mahatma Gandhi University, Kottayam', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Kannur University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Cochin University of Science and Technology (CUSAT)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Kerala Agricultural University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'APJ Abdul Kalam Technological University (KTU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Sree Sankaracharya University of Sanskrit', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Open University Kerala (Sree Narayana Guru Open University)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'National Institute of Technology, Calicut', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Indian Institute of Management Kozhikode (IIMK)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Madhya Pradesh',
    regionalLanguage: 'Hindi',
    ugFrameworkNote: 'Consolidated NEP-2020 MP Higher Education core & specialization learning modules.',
    universityReferences: [
      {
        name: 'Barkatullah University',
        officialWebsite: 'https://www.bubhopal.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Devi Ahilya Vishwavidyalaya (DAVV Indore)',
        officialWebsite: 'https://www.dauniv.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Rani Durgavati Vishwavidyalaya', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Dr. Hari Singh Gour University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Jiwaji University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Awadhesh Pratap Singh University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Vikram University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Mahatma Gandhi Chitrakoot Gramoday Vishwavidyalaya', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Madhya Pradesh Bhoj Open University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Indian Institute of Technology Indore (IIT Indore)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Maharashtra',
    regionalLanguage: 'Marathi',
    ugFrameworkNote: 'Consolidated NEP-2020 / CBCS UG curriculum supporting Maharashtra state & autonomous universities.',
    universityReferences: [
      {
        name: 'Savitribai Phule Pune University (SPPU)',
        officialWebsite: 'https://www.unipune.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'University of Mumbai',
        officialWebsite: 'https://mu.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Rashtrasant Tukadoji Maharaj Nagpur University',
        officialWebsite: 'https://nagpuruniversity.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Shivaji University, Kolhapur', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Dr. Babasaheb Ambedkar Marathwada University (BAMU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Sant Gadge Baba Amravati University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'North Maharashtra University (KBC NMU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Swami Ramanand Teerth Marathwada University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Yashwantrao Chavan Maharashtra Open University (YCMOU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: "SNDT Women's University", syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Institute of Chemical Technology (ICT Mumbai)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'IIT Bombay', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Manipur',
    regionalLanguage: 'Hindi',
    ugFrameworkNote: 'Consolidated UGC CBCS/NEP-2020 degree foundation modules for Manipur universities.',
    universityReferences: [
      {
        name: 'Manipur University',
        officialWebsite: 'https://www.manipuruniv.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'Central University'
      },
      { name: 'Central Agricultural University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'National Institute of Technology, Manipur', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Manipur Technical University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Meghalaya',
    regionalLanguage: 'Hindi',
    ugFrameworkNote: 'Consolidated UGC CBCS/FYUGP foundation modules for Meghalaya degree students.',
    universityReferences: [
      {
        name: 'North-Eastern Hill University (NEHU)',
        officialWebsite: 'https://www.nehu.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'Central University'
      },
      { name: 'University of Science and Technology, Meghalaya (USTM)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Martin Luther Christian University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'National Institute of Technology, Meghalaya', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Mizoram',
    regionalLanguage: 'Hindi',
    ugFrameworkNote: 'Consolidated UGC CBCS/NEP-2020 undergraduate concepts for Mizoram institutions.',
    universityReferences: [
      {
        name: 'Mizoram University',
        officialWebsite: 'https://mzu.edu.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'Central University'
      },
      { name: 'ICFAI University Mizoram', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'National Institute of Technology, Mizoram', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Nagaland',
    regionalLanguage: 'Hindi',
    ugFrameworkNote: 'Consolidated UGC CBCS/FYUGP undergraduate concepts for Nagaland institutions.',
    universityReferences: [
      {
        name: 'Nagaland University',
        officialWebsite: 'https://nagalanduniversity.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'Central University'
      },
      { name: 'Global Open University Nagaland', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'National Institute of Technology, Nagaland', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Odisha',
    regionalLanguage: 'Odia',
    ugFrameworkNote: 'Consolidated Model UG / NEP-2020 curriculum supporting Odisha Higher Education universities.',
    universityReferences: [
      {
        name: 'Utkal University',
        officialWebsite: 'https://utkaluniversity.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Berhampur University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Sambalpur University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Fakir Mohan University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'North Orissa University (Sri Ram Chandra Bhanj Deo University)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Ravenshaw University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Gangadhar Meher University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Biju Patnaik University of Technology (BPUT)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Veer Surendra Sai University of Technology (VSSUT)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'National Institute of Technology, Rourkela', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'IIT Bhubaneswar', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Punjab',
    regionalLanguage: 'Punjabi',
    ugFrameworkNote: 'Consolidated UG semester curriculum aligned with Punjab state and central universities.',
    universityReferences: [
      {
        name: 'Panjab University, Chandigarh',
        officialWebsite: 'https://puchd.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'Public University'
      },
      { name: 'Punjabi University, Patiala', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Guru Nanak Dev University (GNDU Amritsar)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Punjab Agricultural University (PAU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'I.K. Gujral Punjab Technical University (IKG PTU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Rajiv Gandhi National University of Law', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Thapar Institute of Engineering and Technology', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'IIT Ropar', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Rajasthan',
    regionalLanguage: 'Hindi',
    ugFrameworkNote: 'Consolidated UG NEP-2020 / semester curriculum supporting Rajasthan state and technical universities.',
    universityReferences: [
      {
        name: 'University of Rajasthan',
        officialWebsite: 'https://www.uniraj.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Mohanlal Sukhadia University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Maharaja Surajmal Brij University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Jai Narain Vyas University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Maharshi Dayanand Saraswati University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Kota University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Bikaner Technical University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Rajasthan Technical University (RTU Kota)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Vardhman Mahaveer Open University (VMOU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'IIT Jodhpur', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'BITS Pilani', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Sikkim',
    regionalLanguage: 'Hindi',
    ugFrameworkNote: 'Consolidated UGC CBCS/NEP-2020 undergraduate core modules for Sikkim institutions.',
    universityReferences: [
      {
        name: 'Sikkim University',
        officialWebsite: 'https://cus.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'Central University'
      },
      { name: 'Sikkim Manipal University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'National Institute of Technology, Sikkim', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'ICFAI University Sikkim', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Tamil Nadu',
    regionalLanguage: 'Tamil',
    ugFrameworkNote: 'Consolidated TANSCHE / CBCS UG curriculum supporting Tamil Nadu Arts, Science, Management, and Engineering universities.',
    universityReferences: [
      {
        name: 'University of Madras',
        officialWebsite: 'https://www.unom.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Bharathiar University',
        officialWebsite: 'https://b-u.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Periyar University',
        officialWebsite: 'https://periyaruniversity.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Anna University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Madurai Kamaraj University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Bharathidasan University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Manonmaniam Sundaranar University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Alagappa University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: "Mother Teresa Women's University", syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Tamil Nadu Agricultural University (TNAU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Tamil Nadu Open University (TNOU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'IIT Madras', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'National Institute of Technology, Tiruchirappalli (NIT Trichy)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Telangana',
    regionalLanguage: 'Telugu',
    ugFrameworkNote: 'Preserved Telangana CBCS / TGCHE Common Core UG framework supporting Osmania, Kakatiya, Satavahana, Palamuru, Telangana University, MGU Nalgonda, JNTUH, and BRAOU.',
    universityReferences: [
      {
        name: 'Osmania University',
        officialWebsite: 'https://www.osmania.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Kakatiya University',
        officialWebsite: 'https://www.kakatiya.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Jawaharlal Nehru Technological University, Hyderabad (JNTUH)',
        officialWebsite: 'https://jntuh.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Technological University'
      },
      {
        name: 'Mahatma Gandhi University, Nalgonda',
        officialWebsite: 'https://mguniversity.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Telangana University',
        officialWebsite: 'https://www.telanganauniversity.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Satavahana University',
        officialWebsite: 'https://www.satavahana.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Palamuru University',
        officialWebsite: 'https://www.palamuruuniversity.com/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Dr. B. R. Ambedkar Open University',
        officialWebsite: 'https://www.braou.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Open University'
      },
      { name: 'P. V. Narasimha Rao Telangana Veterinary University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Professor Jayashankar Telangana State Agricultural University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Nalsar University of Law', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'IIT Hyderabad', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Tripura',
    regionalLanguage: 'Bengali',
    ugFrameworkNote: 'Consolidated UGC NEP-2020 / CBCS curriculum supporting Tripura University and state degree colleges.',
    universityReferences: [
      {
        name: 'Tripura University',
        officialWebsite: 'https://tripurauniversity.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'Central University'
      },
      { name: 'ICFAI University Tripura', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'National Institute of Technology, Tripura', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Maharaja Bir Bikram University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Uttar Pradesh',
    regionalLanguage: 'Hindi',
    ugFrameworkNote: 'Consolidated NEP-2020 UP Common Minimum Syllabus & university-level UG specialization topics.',
    universityReferences: [
      {
        name: 'University of Lucknow',
        officialWebsite: 'https://www.lkouniv.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'Allahabad University (University of Allahabad)',
        officialWebsite: 'https://www.allduniv.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'Central University'
      },
      { name: 'Banaras Hindu University (BHU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Aligarh Muslim University (AMU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Deen Dayal Upadhyaya Gorakhpur University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Dr. Bhimrao Ambedkar University, Agra', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Dr. Ram Manohar Lohia Avadh University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Chhatrapati Shahu Ji Maharaj University (CSJMU Kanpur)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Mahatma Gandhi Kashi Vidyapith', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Veer Bahadur Singh Purvanchal University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'CCS University Meerut (Chaudhary Charan Singh University)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Bundelkhand University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Uttar Pradesh Rajarshi Tandon Open University (UPRTOU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'IIT Kanpur', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'IIM Lucknow', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'Uttarakhand',
    regionalLanguage: 'Hindi',
    ugFrameworkNote: 'Consolidated NEP-2020 Uttarakhand Common UG Syllabus supporting state and central universities.',
    universityReferences: [
      {
        name: 'Kumaun University',
        officialWebsite: 'https://www.kunainital.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'HNB Garhwal University (Hemvati Nandan Bahuguna Garhwal University)',
        officialWebsite: 'https://www.hnbgu.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'Central University'
      },
      { name: 'Gurukul Kangri Vishwavidyalaya', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Uttarakhand Open University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Uttarakhand Technical University (UTU)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'IIT Roorkee', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Govind Ballabh Pant University of Agriculture and Technology', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  },
  {
    state: 'West Bengal',
    regionalLanguage: 'Bengali',
    ugFrameworkNote: 'Consolidated CCF / NEP-2020 & CBCS undergraduate modules supporting West Bengal universities.',
    universityReferences: [
      {
        name: 'University of Calcutta',
        officialWebsite: 'https://www.caluniv.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      {
        name: 'University of Burdwan',
        officialWebsite: 'https://www.buruniv.ac.in/',
        syllabusVerified: false,
        syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL,
        universityType: 'State Public University'
      },
      { name: 'Jadavpur University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'University of Kalyani', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Visva-Bharati University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'North Bengal University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Vidyasagar University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Netaji Subhas Open University', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'Maulana Abul Kalam Azad University of Technology (MAKAUT)', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'IIT Kharagpur', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL },
      { name: 'IIM Calcutta', syllabusVerified: false, syllabusStatusLabel: UNVERIFIED_SYLLABUS_LABEL }
    ]
  }
];

export const STATE_WISE_DEGREE_UNIVERSITIES: StateUniversities[] = DEGREE_STATES_28_METADATA.map((item) => ({
  state: item.state,
  universities: [
    ...item.universityReferences.map((u) => u.name),
    'Other University (Manual Entry)'
  ]
}));

export const ALL_DEGREE_STATES = DEGREE_STATES_28_METADATA.map((s) => s.state);

export function getDegreeStateMetadata(stateName: string): DegreeStateMetadata {
  const lower = stateName.toLowerCase().trim();
  return (
    DEGREE_STATES_28_METADATA.find((s) => s.state.toLowerCase() === lower) ||
    DEGREE_STATES_28_METADATA.find((s) => s.state === 'Telangana')!
  );
}
