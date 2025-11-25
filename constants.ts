import { DTRMaster } from './types';

// Updated Web App URL for Google Sheets Backend
export const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw63H-QuFPw64MxjRF_vqi1he0UJRJL5sWCAR0mAHzCtunH_tyLwG07mLg5Etczdh14/exec"; 

export const GRAM_PANCHAYETS = [
  "Alihanda", "Bhagabanpur", "Bhakri", "Chanchal", "Chandrapara", "Kaligram", "Kharba", "Motiharpur"
];

export const FEEDERS = [
  "Arbara", "Kharba", "Jagannathpur", "Galimpur Agri", "Motiharpur", "Angarmoni", 
  "Ashapur", "Chanchal", "Pakurtala", "Harishchandrapur", "Kandaron", "Malatipur", 
  "Kaligram", "Kanua", "Rajbari"
];

export const SUBSTATIONS = ["Chanchal", "Ashapur"];

export const CAPACITIES = [10, 16, 25, 63, 100];

export const AGENCIES = [
  "Abdul Matin", 
  "AMS Enterprise", 
  "Esar Enterprise", 
  "MR Construction", 
  "Monwar Hossain", 
  "Mukti Traders", 
  "North Malda Construction", 
  "SA Construction", 
  "Sigma", 
  "Supreme & Power Engg", 
  "Mansur Ali Construction", 
  "Samad Enterprise"
];

export const LOAD_TYPES = [
  "Village",
  "Industry",
  "STW",
  "RLI",
  "Mixed- Village & Industry",
  "Mixed- Village & STW"
];

export const NETWORK_TYPES = [
  "AB Cable",
  "ACSR",
  "Mixed ACSR & AB cable"
];

export const TREE_TRIMMING_OPTIONS = [
  "Partial",
  "Complete"
];

const generateRandomCoords = () => ({
  latitude: 25.3 + (Math.random() * 0.2), // Approx Malda lat
  longitude: 87.9 + (Math.random() * 0.2) // Approx Malda long
});

// Real data from PDF (Fallback Mock Data)
export const MOCK_DTR_MASTER: DTRMaster[] = [
  { dtrCode: "7G0UQ", feeder11kV: "Arbara", capacity: 25, location: "CHANDIPUR RLI 25 KVA", gramPanchayet: "Chandrapara", agency: "MATIN", substation: "Ashapur", ...generateRandomCoords() },
  { dtrCode: "7G0UR", feeder11kV: "Arbara", capacity: 25, location: "RAMDEBPUR BHEBA", gramPanchayet: "Bhagbanpur", agency: "AMS", substation: "Ashapur", ...generateRandomCoords() },
  // ... (Mock data kept for fallback)
];

export const USER_CREDENTIALS = [
  { id: 'admin', pass: 'chl@12345', role: 'admin', agency: 'Chanchal CCC' },
  { id: '702042', pass: '702042', role: 'field', agency: 'Abdul Matin' },
  { id: '500374', pass: '500374', role: 'field', agency: 'AMS Enterprise' },
  { id: '502322', pass: '502322', role: 'field', agency: 'Esar Enterprise' },
  { id: '701196', pass: '701196', role: 'field', agency: 'MR Construction' },
  { id: '702103', pass: '702103', role: 'field', agency: 'Monwar Hossain' },
  { id: '508229', pass: '508229', role: 'field', agency: 'Mukti Traders' },
  { id: '504711', pass: '504711', role: 'field', agency: 'North Malda Construction' },
  { id: '701254', pass: '701254', role: 'field', agency: 'SA Construction' },
  { id: '506514', pass: '506514', role: 'field', agency: 'Sigma' },
  { id: '700099', pass: '700099', role: 'field', agency: 'Supreme & Power Engg' },
  { id: '700565', pass: '700565', role: 'field', agency: 'Mansur Ali Construction' },
  { id: '512433', pass: '512433', role: 'field', agency: 'Samad Enterprise' },
  { id: '743183', pass: '743183', role: 'field', agency: 'Ariful (LT supervisor)' },
  { id: '867001', pass: '867001', role: 'field', agency: 'Badal (LT supervisor)' },
];