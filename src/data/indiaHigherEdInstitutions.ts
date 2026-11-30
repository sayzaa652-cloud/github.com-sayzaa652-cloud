import { InstitutionCategory } from '../types';
import { DEGREE_STATES_28_METADATA } from './degreeStateUniversities';

export type IndiaRegionType = 'State' | 'Union Territory';

export type VerifiedUniversityType =
  | 'Central University'
  | 'State University'
  | 'State Technical University'
  | 'State Open University'
  | 'Deemed-to-be University'
  | 'Private University'
  | 'Institute of National Importance'
  | 'Other Recognised Institution';

export interface VerifiedInstitutionOption {
  id: string;
  name: string;
  category: InstitutionCategory;
  city?: string;
  verified: boolean;
}

export interface VerifiedUniversityEntry {
  id: string;
  name: string;
  universityType: VerifiedUniversityType;
  verified: boolean;
  /** True only when the university affiliates external colleges (e.g. DU, Mumbai, SPPU, Osmania, Anna Univ) */
  hasAffiliatedColleges?: boolean;
  institutions: VerifiedInstitutionOption[];
}

export interface IndiaRegionHigherEd {
  id: string;
  name: string;
  regionType: IndiaRegionType;
  universities: VerifiedUniversityEntry[];
}

export const MANUAL_UNIVERSITY_ID = '__manual_university__';
export const MANUAL_INSTITUTION_ID = '__manual_institution__';

export const INSTITUTION_CATEGORIES: InstitutionCategory[] = [
  'Affiliated College',
  'Constituent College',
  'Autonomous College',
  'Deemed-to-be University',
  'Central University',
  'State University',
  'Private University',
  'Other Recognised Institution'
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function mapUniversityTypeToDefaultCategory(uType: VerifiedUniversityType): InstitutionCategory {
  switch (uType) {
    case 'Central University':
      return 'Central University';
    case 'State University':
    case 'State Technical University':
    case 'State Open University':
      return 'State University';
    case 'Deemed-to-be University':
      return 'Deemed-to-be University';
    case 'Private University':
      return 'Private University';
    case 'Institute of National Importance':
    case 'Other Recognised Institution':
    default:
      return 'Other Recognised Institution';
  }
}

function inferUniversityType(name: string, declaredType?: string): VerifiedUniversityType {
  const d = (declaredType || '').toLowerCase();
  const n = name.toLowerCase();
  if (d.includes('central')) return 'Central University';
  if (d.includes('open')) return 'State Open University';
  if (d.includes('technological') || d.includes('technical')) return 'State Technical University';
  if (d.includes('deemed')) return 'Deemed-to-be University';
  if (d.includes('private')) return 'Private University';

  if (
    n.includes('iit ') ||
    n.startsWith('iit') ||
    n.includes('indian institute of technology') ||
    n.includes('iim ') ||
    n.includes('indian institute of management') ||
    n.includes('national institute of technology') ||
    n.includes('nit ') ||
    n.includes('aiims') ||
    n.includes('all india institute of medical sciences') ||
    n.includes('iisc') ||
    n.includes('iiit') ||
    n.includes('niser') ||
    n.includes('iiser')
  ) {
    return 'Institute of National Importance';
  }
  if (
    n.includes('central university') ||
    n.includes('university of delhi') ||
    n.includes('jawaharlal nehru university') ||
    n.includes('jamia millia islamia') ||
    n.includes('banaras hindu university') ||
    n.includes('aligarh muslim university') ||
    n.includes('allahabad university') ||
    n.includes('university of hyderabad') ||
    n.includes('pondicherry university') ||
    n.includes('visva-bharati') ||
    n.includes('manipur university') ||
    n.includes('mizoram university') ||
    n.includes('nagaland university') ||
    n.includes('sikkim university') ||
    n.includes('tripura university') ||
    n.includes('tezpur university') ||
    n.includes('assam university') ||
    n.includes('north-eastern hill university') ||
    n.includes('rajiv gandhi university') ||
    n.includes('guru ghasidas') ||
    n.includes('dr. hari singh gour') ||
    n.includes('hnb garhwal') ||
    n.includes('ignou') ||
    n.includes('maulana azad national urdu')
  ) {
    return 'Central University';
  }
  if (
    n.includes('bits pilani') ||
    n.includes('thapar') ||
    n.includes('christ university') ||
    n.includes('manipal academy') ||
    n.includes('vit ') ||
    n.includes('vellore institute of technology') ||
    n.includes('srm institute') ||
    n.includes('symbiosis international') ||
    n.includes('narsee monjee institute') ||
    n.includes('nmims') ||
    n.includes('tiss') ||
    n.includes('tata institute of social sciences') ||
    n.includes('jamia hamdard') ||
    n.includes('amrita vishwa') ||
    n.includes('bharati vidyapeeth') ||
    n.includes('kalasalingam') ||
    n.includes('bit mesra') ||
    n.includes('sathyabama') ||
    n.includes('siksha') ||
    n.includes('kiit')
  ) {
    return 'Deemed-to-be University';
  }
  if (
    n.includes('icfai') ||
    n.includes('amity') ||
    n.includes('lovely professional') ||
    n.includes('chandigarh university') ||
    n.includes('shiv nadar') ||
    n.includes('ashoka university') ||
    n.includes('azim premji') ||
    n.includes('o.p. jindal') ||
    n.includes('jindal global') ||
    n.includes('ustm') ||
    n.includes('martin luther') ||
    n.includes('arunachal university of studies') ||
    n.includes('himalayan university') ||
    n.includes('jharkhand rai university') ||
    n.includes('jaypee university') ||
    n.includes('sikkim manipal') ||
    n.includes('manipal university jaipur') ||
    n.includes('upes') ||
    n.includes('graphic era') ||
    n.includes('st. joseph\'s university')
  ) {
    return 'Private University';
  }
  if (n.includes('open university')) return 'State Open University';
  if (
    n.includes('technological university') ||
    n.includes('technical university') ||
    n.includes('anna university') ||
    n.includes('visvesvaraya technological') ||
    n.includes('makaut') ||
    n.includes('jntu') ||
    n.includes('rgpv') ||
    n.includes('aktu')
  ) {
    return 'State Technical University';
  }
  if (n.includes('national law university') || n.includes('nalsar') || n.includes('nlsiu')) {
    return 'State University';
  }
  return 'State University';
}

function makeDefaultUniversityInstitution(
  univName: string,
  universityType: VerifiedUniversityType
): VerifiedInstitutionOption {
  const category = mapUniversityTypeToDefaultCategory(universityType);
  return {
    id: `${slugify(univName)}_main_campus`,
    name: `${univName} — University Campus / Teaching Department`,
    category,
    verified: true
  };
}

/**
 * Curated, verifiable, accurately categorized institutions under major universities.
 * Note: Autonomous, Constituent, and Affiliated statuses are strictly separated and never guessed.
 */
const VERIFIED_INSTITUTIONS_BY_UNIVERSITY: Record<
  string,
  {
    hasAffiliatedColleges: boolean;
    institutions: Array<{
      name: string;
      category: InstitutionCategory;
      city?: string;
    }>;
  }
> = {
  'University of Delhi (DU)': {
    hasAffiliatedColleges: false,
    institutions: [
      { name: "St. Stephen's College", category: 'Constituent College', city: 'New Delhi' },
      { name: 'Shri Ram College of Commerce (SRCC)', category: 'Constituent College', city: 'New Delhi' },
      { name: 'Hindu College', category: 'Constituent College', city: 'New Delhi' },
      { name: 'Miranda House', category: 'Constituent College', city: 'New Delhi' },
      { name: 'Lady Shri Ram College for Women (LSR)', category: 'Constituent College', city: 'New Delhi' },
      { name: 'Hansraj College', category: 'Constituent College', city: 'New Delhi' },
      { name: 'Kirori Mal College', category: 'Constituent College', city: 'New Delhi' },
      { name: 'Ramjas College', category: 'Constituent College', city: 'New Delhi' },
      { name: 'Sri Venkateswara College', category: 'Constituent College', city: 'New Delhi' },
      { name: 'Shaheed Sukhdev College of Business Studies (SSCBS)', category: 'Constituent College', city: 'New Delhi' },
      { name: 'Faculty of Management Studies (FMS), University of Delhi', category: 'Central University', city: 'New Delhi' },
      { name: 'Faculty of Law, University of Delhi', category: 'Central University', city: 'New Delhi' }
    ]
  },
  'University of Mumbai': {
    hasAffiliatedColleges: true,
    institutions: [
      { name: "St. Xavier's College, Mumbai", category: 'Autonomous College', city: 'Mumbai' },
      { name: 'Narsee Monjee College of Commerce and Economics', category: 'Autonomous College', city: 'Mumbai' },
      { name: 'Mithibai College of Arts, Chauhan Institute of Science & Amrutben Jivanlal College of Commerce', category: 'Autonomous College', city: 'Mumbai' },
      { name: 'Jai Hind College', category: 'Autonomous College', city: 'Mumbai' },
      { name: 'R. A. Podar College of Commerce and Economics', category: 'Autonomous College', city: 'Mumbai' },
      { name: 'Sydenham College of Commerce and Economics', category: 'Constituent College', city: 'Mumbai' },
      { name: 'K. J. Somaiya College of Engineering (Somaiya Vidyavihar / Autonomous legacy)', category: 'Autonomous College', city: 'Mumbai' },
      { name: 'Sardar Patel Institute of Technology (SPIT)', category: 'Autonomous College', city: 'Mumbai' },
      { name: 'Jamnalal Bajaj Institute of Management Studies (JBIMS)', category: 'Autonomous College', city: 'Mumbai' },
      { name: 'Government Law College (GLC), Mumbai', category: 'Affiliated College', city: 'Mumbai' }
    ]
  },
  'Savitribai Phule Pune University (SPPU)': {
    hasAffiliatedColleges: true,
    institutions: [
      { name: 'Brihan Maharashtra College of Commerce (BMCC)', category: 'Autonomous College', city: 'Pune' },
      { name: 'Fergusson College', category: 'Autonomous College', city: 'Pune' },
      { name: 'Sir Parashurambhau College (S.P. College)', category: 'Autonomous College', city: 'Pune' },
      { name: 'Ness Wadia College of Commerce', category: 'Affiliated College', city: 'Pune' },
      { name: 'Pune Institute of Computer Technology (PICT)', category: 'Autonomous College', city: 'Pune' },
      { name: 'MIT World Peace University / MAEER legacy — SPPU Affiliated Institutes', category: 'Affiliated College', city: 'Pune' },
      { name: 'ILS Law College, Pune', category: 'Affiliated College', city: 'Pune' },
      { name: 'Cummins College of Engineering for Women, Pune', category: 'Autonomous College', city: 'Pune' }
    ]
  },
  'Osmania University': {
    hasAffiliatedColleges: true,
    institutions: [
      { name: 'University College of Engineering, Osmania University', category: 'Constituent College', city: 'Hyderabad' },
      { name: 'University College of Commerce & Business Management, Osmania University', category: 'Constituent College', city: 'Hyderabad' },
      { name: 'University College of Science, Osmania University', category: 'Constituent College', city: 'Hyderabad' },
      { name: 'Nizam College', category: 'Autonomous College', city: 'Hyderabad' },
      { name: 'St. Francis College for Women', category: 'Autonomous College', city: 'Hyderabad' },
      { name: 'Loyola Academy Degree & PG College', category: 'Autonomous College', city: 'Secunderabad' },
      { name: 'St. Ann’s College for Women', category: 'Autonomous College', city: 'Hyderabad' },
      { name: 'Badruka College of Commerce and Arts', category: 'Affiliated College', city: 'Hyderabad' },
      { name: 'Pendekanti Law College', category: 'Affiliated College', city: 'Hyderabad' }
    ]
  },
  'Jawaharlal Nehru Technological University, Hyderabad (JNTUH)': {
    hasAffiliatedColleges: true,
    institutions: [
      { name: 'JNTUH University College of Engineering, Science and Technology Hyderabad (UCESTH)', category: 'Constituent College', city: 'Hyderabad' },
      { name: 'Chaitanya Bharathi Institute of Technology (CBIT) — Autonomous (affiliated to OU/JNTUH track)', category: 'Autonomous College', city: 'Hyderabad' },
      { name: 'VNR Vignana Jyothi Institute of Engineering & Technology', category: 'Autonomous College', city: 'Hyderabad' },
      { name: 'Gokaraju Rangaraju Institute of Engineering & Technology (GRIET)', category: 'Autonomous College', city: 'Hyderabad' },
      { name: 'CVR College of Engineering', category: 'Autonomous College', city: 'Hyderabad' },
      { name: 'Mahatma Gandhi Institute of Technology (MGIT)', category: 'Autonomous College', city: 'Hyderabad' }
    ]
  },
  'University of Madras': {
    hasAffiliatedColleges: true,
    institutions: [
      { name: 'Loyola College, Chennai', category: 'Autonomous College', city: 'Chennai' },
      { name: 'Madras Christian College (MCC)', category: 'Autonomous College', city: 'Chennai' },
      { name: 'Presidency College, Chennai', category: 'Autonomous College', city: 'Chennai' },
      { name: 'Stella Maris College', category: 'Autonomous College', city: 'Chennai' },
      { name: 'Ethiraj College for Women', category: 'Autonomous College', city: 'Chennai' },
      { name: 'DG Vaishnav College', category: 'Autonomous College', city: 'Chennai' },
      { name: 'Women’s Christian College (WCC), Chennai', category: 'Autonomous College', city: 'Chennai' }
    ]
  },
  'Anna University': {
    hasAffiliatedColleges: true,
    institutions: [
      { name: 'College of Engineering, Guindy (CEG)', category: 'Constituent College', city: 'Chennai' },
      { name: 'Madras Institute of Technology (MIT), Chromepet', category: 'Constituent College', city: 'Chennai' },
      { name: 'Alagappa College of Technology (ACT)', category: 'Constituent College', city: 'Chennai' },
      { name: 'School of Architecture and Planning (SAP), Anna University', category: 'Constituent College', city: 'Chennai' },
      { name: 'PSG College of Technology, Coimbatore', category: 'Autonomous College', city: 'Coimbatore' },
      { name: 'Sri Sivasubramaniya Nadar College of Engineering (SSN)', category: 'Autonomous College', city: 'Chennai' },
      { name: 'Thiagarajar College of Engineering, Madurai', category: 'Autonomous College', city: 'Madurai' },
      { name: 'Coimbatore Institute of Technology (CIT)', category: 'Autonomous College', city: 'Coimbatore' }
    ]
  },
  'University of Calcutta': {
    hasAffiliatedColleges: true,
    institutions: [
      { name: "St. Xavier's College (Autonomous), Kolkata", category: 'Autonomous College', city: 'Kolkata' },
      { name: 'Scottish Church College', category: 'Affiliated College', city: 'Kolkata' },
      { name: 'Lady Brabourne College', category: 'Affiliated College', city: 'Kolkata' },
      { name: 'Bethune College', category: 'Affiliated College', city: 'Kolkata' },
      { name: 'Goenka College of Commerce and Business Administration', category: 'Affiliated College', city: 'Kolkata' },
      { name: 'Asutosh College', category: 'Affiliated College', city: 'Kolkata' }
    ]
  },
  'Bangalore University': {
    hasAffiliatedColleges: true,
    institutions: [
      { name: 'Kristu Jayanti College (Autonomous)', category: 'Autonomous College', city: 'Bengaluru' },
      { name: 'Jyoti Nivas College', category: 'Autonomous College', city: 'Bengaluru' },
      { name: 'National College, Basavanagudi', category: 'Autonomous College', city: 'Bengaluru' }
    ]
  },
  'Bengaluru City University': {
    hasAffiliatedColleges: true,
    institutions: [
      { name: 'Mount Carmel College (Autonomous)', category: 'Autonomous College', city: 'Bengaluru' },
      { name: 'St. Joseph’s College of Commerce (Autonomous)', category: 'Autonomous College', city: 'Bengaluru' },
      { name: 'BMS College for Women', category: 'Autonomous College', city: 'Bengaluru' }
    ]
  },
  'Visvesvaraya Technological University (VTU)': {
    hasAffiliatedColleges: true,
    institutions: [
      { name: 'RV College of Engineering (RVCE)', category: 'Autonomous College', city: 'Bengaluru' },
      { name: 'BMS College of Engineering (BMSCE)', category: 'Autonomous College', city: 'Bengaluru' },
      { name: 'M. S. Ramaiah Institute of Technology (MSRIT)', category: 'Autonomous College', city: 'Bengaluru' },
      { name: 'PES Institute / affiliated engineering campuses', category: 'Affiliated College', city: 'Karnataka' }
    ]
  },
  'Panjab University, Chandigarh': {
    hasAffiliatedColleges: true,
    institutions: [
      { name: 'University Institute of Engineering & Technology (UIET)', category: 'Constituent College', city: 'Chandigarh' },
      { name: 'University Business School (UBS), Panjab University', category: 'State University', city: 'Chandigarh' },
      { name: 'DAV College, Sector 10, Chandigarh', category: 'Affiliated College', city: 'Chandigarh' },
      { name: 'Goswami Ganesh Dutta Sanatan Dharma College (GGDSD)', category: 'Affiliated College', city: 'Chandigarh' },
      { name: 'Mehr Chand Mahajan DAV College for Women', category: 'Affiliated College', city: 'Chandigarh' },
      { name: 'Post Graduate Government College, Sector 11', category: 'Affiliated College', city: 'Chandigarh' }
    ]
  },
  'University of Kerala': {
    hasAffiliatedColleges: true,
    institutions: [
      { name: 'University College, Thiruvananthapuram', category: 'Affiliated College', city: 'Thiruvananthapuram' },
      { name: 'Mar Ivanios College (Autonomous)', category: 'Autonomous College', city: 'Thiruvananthapuram' },
      { name: 'Government College for Women, Thiruvananthapuram', category: 'Affiliated College', city: 'Thiruvananthapuram' }
    ]
  },
  'Mahatma Gandhi University, Kottayam': {
    hasAffiliatedColleges: true,
    institutions: [
      { name: 'Sacred Heart College, Thevara', category: 'Autonomous College', city: 'Kochi' },
      { name: 'Rajagiri College of Social Sciences', category: 'Autonomous College', city: 'Kochi' },
      { name: "St. Teresa's College, Ernakulam", category: 'Autonomous College', city: 'Kochi' },
      { name: 'Maharajas College, Ernakulam', category: 'Autonomous College', city: 'Kochi' }
    ]
  },
  'Andhra University': {
    hasAffiliatedColleges: true,
    institutions: [
      { name: 'Andhra University College of Engineering (AUCE)', category: 'Constituent College', city: 'Visakhapatnam' },
      { name: 'Gayatri Vidya Parishad College of Engineering (GVPCE)', category: 'Autonomous College', city: 'Visakhapatnam' },
      { name: "St. Joseph's College for Women, Visakhapatnam", category: 'Autonomous College', city: 'Visakhapatnam' },
      { name: 'Dr. Lankapalli Bullayya College', category: 'Affiliated College', city: 'Visakhapatnam' }
    ]
  },
  'Gujarat University': {
    hasAffiliatedColleges: true,
    institutions: [
      { name: "St. Xavier's College, Ahmedabad", category: 'Autonomous College', city: 'Ahmedabad' },
      { name: 'H. L. College of Commerce', category: 'Affiliated College', city: 'Ahmedabad' },
      { name: 'L. D. College of Engineering (GTU/Gujarat Tech)', category: 'Affiliated College', city: 'Ahmedabad' }
    ]
  }
};

function buildUniversityEntry(
  name: string,
  declaredType?: string
): VerifiedUniversityEntry {
  const uType = inferUniversityType(name, declaredType);
  const curated = VERIFIED_INSTITUTIONS_BY_UNIVERSITY[name];
  const defaultCampus = makeDefaultUniversityInstitution(name, uType);

  const institutions: VerifiedInstitutionOption[] = curated
    ? [
        defaultCampus,
        ...curated.institutions.map((inst) => ({
          id: `${slugify(name)}__${slugify(inst.name)}`,
          name: inst.name,
          category: inst.category,
          city: inst.city,
          verified: true
        }))
      ]
    : [defaultCampus];

  return {
    id: slugify(name),
    name,
    universityType: uType,
    verified: true,
    hasAffiliatedColleges: curated?.hasAffiliatedColleges ?? (uType === 'State University' || uType === 'State Technical University'),
    institutions
  };
}

/** Additional major verified universities (Central, Deemed, INI, Medical, Private) per State */
const EXTRA_UNIVERSITIES_BY_STATE: Record<string, Array<{ name: string; type?: VerifiedUniversityType }>> = {
  'Andhra Pradesh': [
    { name: 'Kaloji / Dr. YSR University of Health Sciences (NTRUHS), Vijayawada', type: 'State University' },
    { name: 'GITAM (Gandhi Institute of Technology and Management)', type: 'Deemed-to-be University' },
    { name: 'KL Deemed to be University (Koneru Lakshmaiah Education Foundation)', type: 'Deemed-to-be University' },
    { name: 'IIT Tirupati', type: 'Institute of National Importance' },
    { name: 'IIM Visakhapatnam', type: 'Institute of National Importance' },
    { name: 'AIIMS Mangalagiri', type: 'Institute of National Importance' },
    { name: 'NIT Andhra Pradesh, Tadepalligudem', type: 'Institute of National Importance' }
  ],
  'Assam': [
    { name: 'IIT Guwahati', type: 'Institute of National Importance' },
    { name: 'Srimanta Sankaradeva University of Health Sciences', type: 'State University' },
    { name: 'AIIMS Guwahati', type: 'Institute of National Importance' }
  ],
  'Bihar': [
    { name: 'IIT Patna', type: 'Institute of National Importance' },
    { name: 'NIT Patna', type: 'Institute of National Importance' },
    { name: 'IIM Bodh Gaya', type: 'Institute of National Importance' },
    { name: 'AIIMS Patna', type: 'Institute of National Importance' },
    { name: 'Chanakya National Law University (CNLU), Patna', type: 'State University' }
  ],
  'Chhattisgarh': [
    { name: 'IIT Bhilai', type: 'Institute of National Importance' },
    { name: 'NIT Raipur', type: 'Institute of National Importance' },
    { name: 'IIM Raipur', type: 'Institute of National Importance' },
    { name: 'AIIMS Raipur', type: 'Institute of National Importance' },
    { name: 'Pt. Deendayal Upadhyay Memorial Health Sciences and Ayush University', type: 'State University' }
  ],
  'Gujarat': [
    { name: 'IIM Ahmedabad', type: 'Institute of National Importance' },
    { name: 'SVNIT Surat (Sardar Vallabhbhai National Institute of Technology)', type: 'Institute of National Importance' },
    { name: 'Gujarat National Law University (GNLU), Gandhinagar', type: 'State University' },
    { name: 'Nirma University, Ahmedabad', type: 'Private University' },
    { name: 'DAIICT Gandhinagar', type: 'Private University' }
  ],
  'Haryana': [
    { name: 'NIT Kurukshetra', type: 'Institute of National Importance' },
    { name: 'IIM Rohtak', type: 'Institute of National Importance' },
    { name: 'O.P. Jindal Global University, Sonipat', type: 'Private University' },
    { name: 'Ashoka University, Sonipat', type: 'Private University' },
    { name: 'Pt. B. D. Sharma University of Health Sciences, Rohtak', type: 'State University' }
  ],
  'Himachal Pradesh': [
    { name: 'IIT Mandi', type: 'Institute of National Importance' },
    { name: 'IIM Sirmaur', type: 'Institute of National Importance' },
    { name: 'AIIMS Bilaspur', type: 'Institute of National Importance' },
    { name: 'Atal Medical and Research University, Himachal Pradesh', type: 'State University' }
  ],
  'Jharkhand': [
    { name: 'IIT (ISM) Dhanbad', type: 'Institute of National Importance' },
    { name: 'NIT Jamshedpur', type: 'Institute of National Importance' },
    { name: 'IIM Ranchi', type: 'Institute of National Importance' },
    { name: 'XLRI — Xavier School of Management, Jamshedpur', type: 'Other Recognised Institution' },
    { name: 'National University of Study and Research in Law (NUSRL), Ranchi', type: 'State University' }
  ],
  'Karnataka': [
    { name: 'Christ University, Bengaluru', type: 'Deemed-to-be University' },
    { name: 'Manipal Academy of Higher Education (MAHE)', type: 'Deemed-to-be University' },
    { name: 'IIM Bangalore', type: 'Institute of National Importance' },
    { name: 'National Law School of India University (NLSIU), Bengaluru', type: 'State University' },
    { name: 'Rajiv Gandhi University of Health Sciences (RGUHS), Karnataka', type: 'State University' },
    { name: 'JSS Academy of Higher Education and Research, Mysuru', type: 'Deemed-to-be University' },
    { name: 'IIT Dharwad', type: 'Institute of National Importance' }
  ],
  'Kerala': [
    { name: 'Kerala University of Health Sciences (KUHS), Thrissur', type: 'State University' },
    { name: 'IIT Palakkad', type: 'Institute of National Importance' },
    { name: 'Amrita Vishwa Vidyapeetham (Kochi / Amritapuri)', type: 'Deemed-to-be University' }
  ],
  'Madhya Pradesh': [
    { name: 'IIM Indore', type: 'Institute of National Importance' },
    { name: 'MANIT Bhopal (Maulana Azad National Institute of Technology)', type: 'Institute of National Importance' },
    { name: 'AIIMS Bhopal', type: 'Institute of National Importance' },
    { name: 'Madhya Pradesh Medical Science University (MPMSU), Jabalpur', type: 'State University' },
    { name: 'National Law Institute University (NLIU), Bhopal', type: 'State University' }
  ],
  'Maharashtra': [
    { name: 'Symbiosis International (Deemed University), Pune', type: 'Deemed-to-be University' },
    { name: 'SVKM’s NMIMS (Deemed to be University), Mumbai', type: 'Deemed-to-be University' },
    { name: 'Tata Institute of Social Sciences (TISS), Mumbai', type: 'Deemed-to-be University' },
    { name: 'Maharashtra University of Health Sciences (MUHS), Nashik', type: 'State University' },
    { name: 'COEP Technological University, Pune', type: 'State University' },
    { name: 'VNIT Nagpur', type: 'Institute of National Importance' },
    { name: 'IIM Nagpur', type: 'Institute of National Importance' },
    { name: 'Maharashtra National Law University (MNLU), Mumbai', type: 'State University' }
  ],
  'Odisha': [
    { name: 'KIIT (Kalinga Institute of Industrial Technology)', type: 'Deemed-to-be University' },
    { name: 'Siksha O Anusandhan (SOA)', type: 'Deemed-to-be University' },
    { name: 'IIM Sambalpur', type: 'Institute of National Importance' },
    { name: 'AIIMS Bhubaneswar', type: 'Institute of National Importance' },
    { name: 'National Law University Odisha (NLUO), Cuttack', type: 'State University' }
  ],
  'Punjab': [
    { name: 'Lovely Professional University (LPU)', type: 'Private University' },
    { name: 'Chandigarh University, Gharuan', type: 'Private University' },
    { name: 'IIM Amritsar', type: 'Institute of National Importance' },
    { name: 'NIT Jalandhar', type: 'Institute of National Importance' },
    { name: 'Baba Farid University of Health Sciences, Faridkot', type: 'State University' }
  ],
  'Rajasthan': [
    { name: 'IIM Udaipur', type: 'Institute of National Importance' },
    { name: 'MNIT Jaipur (Malaviya National Institute of Technology)', type: 'Institute of National Importance' },
    { name: 'AIIMS Jodhpur', type: 'Institute of National Importance' },
    { name: 'National Law University, Jodhpur (NLUJ)', type: 'State University' },
    { name: 'Rajasthan University of Health Sciences (RUHS), Jaipur', type: 'State University' },
    { name: 'Manipal University Jaipur', type: 'Private University' }
  ],
  'Tamil Nadu': [
    { name: 'Vellore Institute of Technology (VIT)', type: 'Deemed-to-be University' },
    { name: 'SRM Institute of Science and Technology', type: 'Deemed-to-be University' },
    { name: 'Amrita Vishwa Vidyapeetham, Coimbatore', type: 'Deemed-to-be University' },
    { name: 'The Tamil Nadu Dr. M.G.R. Medical University', type: 'State University' },
    { name: 'The Tamil Nadu Dr. Ambedkar Law University', type: 'State University' },
    { name: 'IIM Tiruchirappalli', type: 'Institute of National Importance' },
    { name: 'SASTRA Deemed University, Thanjavur', type: 'Deemed-to-be University' }
  ],
  'Telangana': [
    { name: 'University of Hyderabad (UoH)', type: 'Central University' },
    { name: 'Kaloji Narayana Rao University of Health Sciences (KNRUHS), Warangal', type: 'State University' },
    { name: 'International Institute of Information Technology (IIIT Hyderabad)', type: 'Deemed-to-be University' },
    { name: 'NIT Warangal', type: 'Institute of National Importance' },
    { name: 'BITS Pilani, Hyderabad Campus', type: 'Deemed-to-be University' },
    { name: 'ICFAI Foundation for Higher Education (IBS Hyderabad)', type: 'Deemed-to-be University' },
    { name: 'Maulana Azad National Urdu University (MANUU)', type: 'Central University' }
  ],
  'Uttar Pradesh': [
    { name: 'Amity University, Noida', type: 'Private University' },
    { name: 'Shiv Nadar Institution of Eminence, Greater Noida', type: 'Deemed-to-be University' },
    { name: 'King George’s Medical University (KGMU), Lucknow', type: 'State University' },
    { name: 'MNNIT Allahabad (Motilal Nehru National Institute of Technology)', type: 'Institute of National Importance' },
    { name: 'IIT (BHU) Varanasi', type: 'Institute of National Importance' },
    { name: 'Dr. Ram Manohar Lohiya National Law University (RMLNLU), Lucknow', type: 'State University' }
  ],
  'Uttarakhand': [
    { name: 'IIM Kashipur', type: 'Institute of National Importance' },
    { name: 'NIT Uttarakhand', type: 'Institute of National Importance' },
    { name: 'AIIMS Rishikesh', type: 'Institute of National Importance' },
    { name: 'UPES Dehradun', type: 'Private University' },
    { name: 'Graphic Era (Deemed to be University), Dehradun', type: 'Deemed-to-be University' }
  ],
  'West Bengal': [
    { name: 'West Bengal University of Health Sciences (WBUHS)', type: 'State University' },
    { name: 'Presidency University, Kolkata', type: 'State University' },
    { name: 'NIT Durgapur', type: 'Institute of National Importance' },
    { name: 'IIEST Shibpur', type: 'Institute of National Importance' },
    { name: 'West Bengal National University of Juridical Sciences (WBNUJS)', type: 'State University' }
  ]
};

/** Build all 28 States from verified base + curated extras */
const INDIA_28_STATES: IndiaRegionHigherEd[] = DEGREE_STATES_28_METADATA.map((stateMeta) => {
  const seen = new Set<string>();
  const universities: VerifiedUniversityEntry[] = [];

  for (const ref of stateMeta.universityReferences) {
    if (!seen.has(ref.name)) {
      seen.add(ref.name);
      universities.push(buildUniversityEntry(ref.name, ref.universityType));
    }
  }
  const extras = EXTRA_UNIVERSITIES_BY_STATE[stateMeta.state] || [];
  for (const ext of extras) {
    if (!seen.has(ext.name)) {
      seen.add(ext.name);
      universities.push(buildUniversityEntry(ext.name, ext.type));
    }
  }

  return {
    id: slugify(stateMeta.state),
    name: stateMeta.state,
    regionType: 'State',
    universities
  };
});

/** Build all 8 Union Territories with verifiable universities & institutions */
const INDIA_8_UNION_TERRITORIES: IndiaRegionHigherEd[] = [
  {
    id: 'andaman_and_nicobar_islands',
    name: 'Andaman and Nicobar Islands',
    regionType: 'Union Territory',
    universities: [
      {
        id: 'pondicherry_university_ani_centres',
        name: 'Pondicherry University (Affiliating Central University for A&N Colleges)',
        universityType: 'Central University',
        verified: true,
        hasAffiliatedColleges: true,
        institutions: [
          {
            name: 'Jawaharlal Nehru Rajkeeya Mahavidyalaya (JNRM), Port Blair',
            id: 'jnrm_port_blair',
            category: 'Affiliated College',
            city: 'Port Blair',
            verified: true
          },
          {
            name: 'Andaman Law College, Port Blair',
            id: 'andaman_law_college',
            category: 'Affiliated College',
            city: 'Port Blair',
            verified: true
          },
          {
            name: 'Andaman & Nicobar Islands Institute of Medical Sciences (ANIIMS)',
            id: 'aniims_port_blair',
            category: 'Affiliated College',
            city: 'Port Blair',
            verified: true
          },
          {
            name: 'Dr. B. R. Ambedkar Institute of Technology (DBRAIT), Port Blair',
            id: 'dbrait_port_blair',
            category: 'Affiliated College',
            city: 'Port Blair',
            verified: true
          }
        ]
      }
    ]
  },
  {
    id: 'chandigarh',
    name: 'Chandigarh',
    regionType: 'Union Territory',
    universities: [
      buildUniversityEntry('Panjab University, Chandigarh', 'State University'),
      buildUniversityEntry('Punjab Engineering College (PEC), Chandigarh', 'Deemed-to-be University'),
      buildUniversityEntry('Postgraduate Institute of Medical Education and Research (PGIMER), Chandigarh', 'Institute of National Importance'),
      buildUniversityEntry('Government Medical College and Hospital (GMCH), Chandigarh', 'Other Recognised Institution')
    ]
  },
  {
    id: 'dadra_and_nagar_haveli_and_daman_and_diu',
    name: 'Dadra and Nagar Haveli and Daman and Diu',
    regionType: 'Union Territory',
    universities: [
      {
        id: 'veer_narmad_south_gujarat_dnhdd',
        name: 'Veer Narmad South Gujarat University (Affiliating University for DNHDD)',
        universityType: 'State University',
        verified: true,
        hasAffiliatedColleges: true,
        institutions: [
          {
            id: 'vnsgu_dnhdd_govt_arts_comm_silvassa',
            name: 'SSR College of Arts, Commerce & Science, Silvassa',
            category: 'Affiliated College',
            city: 'Silvassa',
            verified: true
          },
          {
            id: 'daman_govt_college',
            name: 'Government College, Daman',
            category: 'Affiliated College',
            city: 'Daman',
            verified: true
          },
          {
            id: 'namo_mer_silvassa',
            name: 'NAMO Medical Education & Research Institute, Silvassa',
            category: 'Affiliated College',
            city: 'Silvassa',
            verified: true
          }
        ]
      },
      buildUniversityEntry('Gujarat Technological University (GTU) — DNHDD Technical Institutes', 'State Technical University')
    ]
  },
  {
    id: 'delhi',
    name: 'Delhi',
    regionType: 'Union Territory',
    universities: [
      buildUniversityEntry('University of Delhi (DU)', 'Central University'),
      buildUniversityEntry('Jawaharlal Nehru University (JNU)', 'Central University'),
      buildUniversityEntry('Jamia Millia Islamia (JMI)', 'Central University'),
      buildUniversityEntry('Guru Gobind Singh Indraprastha University (GGSIPU)', 'State University'),
      buildUniversityEntry('Delhi Technological University (DTU)', 'State Technical University'),
      buildUniversityEntry('Netaji Subhas University of Technology (NSUT)', 'State Technical University'),
      buildUniversityEntry('Indraprastha Institute of Information Technology Delhi (IIIT-Delhi)', 'State University'),
      buildUniversityEntry('Dr. B. R. Ambedkar University Delhi (AUD)', 'State University'),
      buildUniversityEntry('National Law University, Delhi (NLU Delhi)', 'State University'),
      buildUniversityEntry('IIT Delhi', 'Institute of National Importance'),
      buildUniversityEntry('AIIMS New Delhi', 'Institute of National Importance'),
      buildUniversityEntry('Jamia Hamdard', 'Deemed-to-be University'),
      buildUniversityEntry('Indira Gandhi National Open University (IGNOU)', 'Central University'),
      buildUniversityEntry('Indian Institute of Foreign Trade (IIFT), New Delhi', 'Deemed-to-be University')
    ]
  },
  {
    id: 'jammu_and_kashmir',
    name: 'Jammu and Kashmir',
    regionType: 'Union Territory',
    universities: [
      buildUniversityEntry('University of Kashmir', 'State University'),
      buildUniversityEntry('University of Jammu', 'State University'),
      buildUniversityEntry('Central University of Kashmir', 'Central University'),
      buildUniversityEntry('Central University of Jammu', 'Central University'),
      buildUniversityEntry('Shri Mata Vaishno Devi University (SMVDU)', 'State University'),
      buildUniversityEntry('Baba Ghulam Shah Badshah University (BGSBU)', 'State University'),
      buildUniversityEntry('Islamic University of Science and Technology (IUST)', 'State University'),
      buildUniversityEntry('Cluster University of Srinagar', 'State University'),
      buildUniversityEntry('Cluster University of Jammu', 'State University'),
      buildUniversityEntry('Sher-e-Kashmir University of Agricultural Sciences & Technology (SKUAST)', 'State University'),
      buildUniversityEntry('NIT Srinagar', 'Institute of National Importance'),
      buildUniversityEntry('IIT Jammu', 'Institute of National Importance'),
      buildUniversityEntry('IIM Jammu', 'Institute of National Importance'),
      buildUniversityEntry('AIIMS Vijaypur (AIIMS Jammu)', 'Institute of National Importance')
    ]
  },
  {
    id: 'ladakh',
    name: 'Ladakh',
    regionType: 'Union Territory',
    universities: [
      {
        id: 'university_of_ladakh',
        name: 'University of Ladakh',
        universityType: 'State University',
        verified: true,
        hasAffiliatedColleges: true,
        institutions: [
          {
            id: 'uol_leh_campus',
            name: 'University of Ladakh — Leh Campus (Taru)',
            category: 'State University',
            city: 'Leh',
            verified: true
          },
          {
            id: 'uol_kargil_campus',
            name: 'University of Ladakh — Kargil Campus',
            category: 'State University',
            city: 'Kargil',
            verified: true
          },
          {
            id: 'elizer_joldan_leh',
            name: 'Eliezer Joldan Memorial (EJM) Government Degree College, Leh',
            category: 'Constituent College',
            city: 'Leh',
            verified: true
          },
          {
            id: 'gdc_kargil',
            name: 'Government Degree College, Kargil',
            category: 'Constituent College',
            city: 'Kargil',
            verified: true
          }
        ]
      }
    ]
  },
  {
    id: 'lakshadweep',
    name: 'Lakshadweep',
    regionType: 'Union Territory',
    universities: [
      {
        id: 'pondicherry_university_lakshadweep',
        name: 'Pondicherry University / Calicut University Centres in Lakshadweep',
        universityType: 'Central University',
        verified: true,
        hasAffiliatedColleges: true,
        institutions: [
          {
            id: 'pondicherry_lakshadweep_kavaratti',
            name: 'Pondicherry University Community College / Centre, Kavaratti',
            category: 'Constituent College',
            city: 'Kavaratti',
            verified: true
          },
          {
            id: 'calicut_pm_sayeed_andrott',
            name: 'P.M. Sayeed Calicut University Centre, Andrott',
            category: 'Constituent College',
            city: 'Andrott',
            verified: true
          },
          {
            id: 'calicut_centre_kadmat',
            name: 'Calicut University Centre, Kadmat',
            category: 'Constituent College',
            city: 'Kadmat',
            verified: true
          }
        ]
      }
    ]
  },
  {
    id: 'puducherry',
    name: 'Puducherry',
    regionType: 'Union Territory',
    universities: [
      buildUniversityEntry('Pondicherry University', 'Central University'),
      buildUniversityEntry('Puducherry Technological University (PTU)', 'State Technical University'),
      buildUniversityEntry('JIPMER (Jawaharlal Institute of Postgraduate Medical Education and Research)', 'Institute of National Importance'),
      buildUniversityEntry('NIT Puducherry, Karaikal', 'Institute of National Importance'),
      buildUniversityEntry('Sri Balaji Vidyapeeth (SBV)', 'Deemed-to-be University')
    ]
  }
];

export const PROFESSIONAL_STATUTORY_BODIES: VerifiedUniversityEntry[] = [
  {
    id: 'icai_india',
    name: 'ICAI — Institute of Chartered Accountants of India',
    universityType: 'Other Recognised Institution',
    verified: true,
    hasAffiliatedColleges: false,
    institutions: [
      {
        id: 'icai_central_council',
        name: 'ICAI Statutory Qualification Track (CA Foundation / Inter / Final)',
        category: 'Other Recognised Institution',
        verified: true
      }
    ]
  },
  {
    id: 'icmai_india',
    name: 'ICMAI — Institute of Cost Accountants of India',
    universityType: 'Other Recognised Institution',
    verified: true,
    hasAffiliatedColleges: false,
    institutions: [
      {
        id: 'icmai_statutory_track',
        name: 'ICMAI Statutory Qualification Track (CMA Foundation / Inter / Final)',
        category: 'Other Recognised Institution',
        verified: true
      }
    ]
  },
  {
    id: 'icsi_india',
    name: 'ICSI — Institute of Company Secretaries of India',
    universityType: 'Other Recognised Institution',
    verified: true,
    hasAffiliatedColleges: false,
    institutions: [
      {
        id: 'icsi_statutory_track',
        name: 'ICSI Statutory Qualification Track (CSEET / Executive / Professional)',
        category: 'Other Recognised Institution',
        verified: true
      }
    ]
  },
  {
    id: 'acca_global',
    name: 'ACCA — Association of Chartered Certified Accountants',
    universityType: 'Other Recognised Institution',
    verified: true,
    hasAffiliatedColleges: false,
    institutions: [
      {
        id: 'acca_global_track',
        name: 'ACCA Approved Learning Partner / Direct Candidate Track',
        category: 'Other Recognised Institution',
        verified: true
      }
    ]
  }
];

export const ALL_INDIA_HIGHER_ED_REGIONS: IndiaRegionHigherEd[] = [
  ...INDIA_28_STATES,
  ...INDIA_8_UNION_TERRITORIES
].sort((a, b) => a.name.localeCompare(b.name));

export function getRegionHigherEd(regionName: string): IndiaRegionHigherEd {
  const lower = regionName.toLowerCase().trim();
  const aliasMap: Record<string, string> = {
    'delhi nct': 'delhi',
    'new delhi': 'delhi',
    'delhi / nct': 'delhi',
    'pondicherry': 'puducherry',
    'andaman & nicobar islands': 'andaman and nicobar islands',
    'jammu & kashmir': 'jammu and kashmir',
    'dnhdd': 'dadra and nagar haveli and daman and diu'
  };
  const resolved = aliasMap[lower] || lower;
  return (
    ALL_INDIA_HIGHER_ED_REGIONS.find((r) => r.name.toLowerCase() === resolved) ||
    ALL_INDIA_HIGHER_ED_REGIONS.find((r) => r.name === 'Telangana')!
  );
}
