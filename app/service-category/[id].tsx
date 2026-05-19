import React, { useMemo, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Platform,
  TextInput,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import {
  ChevronLeft,
  Star,
  Users,
  ShieldCheck,
  Search,
  Filter,
  ArrowRight,
  Clock,
  Navigation,
  Share2,
  Bookmark,
  Activity,
  Flame,
  LayoutGrid,
  Heart,
  Eye,
  ChevronDown,
  CircleDot,
  Plus,
  Stethoscope,
  Hospital,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';

const { width } = Dimensions.get('window');

// Dynamic Lucide helper for specialties icons
const IconComponent = ({ name, size, color, fill }: { name: string, size: number, color: string, fill?: string }) => {
  switch (name) {
    case 'LayoutGrid': return <LayoutGrid size={size} color={color} />;
    case 'HeartPulse': return <Heart size={size} color={color} fill={fill} />;
    case 'Activity': return <Activity size={size} color={color} />;
    case 'Flame': return <Flame size={size} color={color} />;
    case 'ShieldCheck': return <ShieldCheck size={size} color={color} />;
    default: return <CircleDot size={size} color={color} />;
  }
};

// Mock data for experts per standard category
const EXPERTS_DATA: Record<string, any[]> = {
  baby: [
    { id: 'b1', name: 'Sarah Jenkins', role: 'Neo-natal Expert', exp: '12 yrs', rating: 4.9, price: '₹600/hr', image: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=400&auto=format&fit=crop' },
    { id: 'b2', name: 'Maria Garcia', role: 'Premium Nanny', exp: '8 yrs', rating: 4.8, price: '₹450/hr', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400&auto=format&fit=crop' },
    { id: 'b3', name: 'Dr. Anita Roy', role: 'Lactation Consultant', exp: '15 yrs', rating: 5.0, price: '₹1200/hr', image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?q=80&w=400&auto=format&fit=crop' },
  ],
  elder: [
    { id: 'e1', name: 'David Wilson', role: 'Physiotherapist', exp: '10 yrs', rating: 4.9, price: '₹800/hr', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=400&auto=format&fit=crop' },
    { id: 'e2', name: 'Samuel Lee', role: 'Geriatric Nurse', exp: '14 yrs', rating: 4.7, price: '₹700/hr', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400&auto=format&fit=crop' },
  ],
  home: [
    { id: 'h1', name: 'Nurse Clara', role: 'Wound Care Specialist', exp: '9 yrs', rating: 4.9, price: '₹550/hr', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=400&auto=format&fit=crop' },
  ],
  physio: [
    { id: 'p1', name: 'Dr. Mark Sloan', role: 'Sports Rehab', exp: '11 yrs', rating: 4.9, price: '₹900/hr', image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=400&auto=format&fit=crop' },
  ],
  mental: [
    { id: 'm1', name: 'Elena Gilbert', role: 'Clinical Psychologist', exp: '7 yrs', rating: 4.8, price: '₹1500/session', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop' },
  ],
  medicine: [
    { id: 'med1', name: 'Express Pharmacy', role: 'Express Delivery', exp: 'Tirupati Hub', rating: 4.9, price: 'Free Delivery', image: 'https://images.unsplash.com/photo-1587854680352-936b22b91030?q=80&w=400&auto=format&fit=crop' },
  ],
};

// MAPPED HIGH-FIDELITY SPACES DATA FOR THE FOUR DIAGNOSTIC LAB CATEGORIES
const LAB_DETAILS: Record<string, {
  name: string;
  avatar: string;
  banner: string;
  area: string;
  time: string;
  distance: string;
  trust: string;
  promo: string;
  closingMessage: string;
  specialties: { name: string; icon: string }[];
  items: {
    id: string;
    name: string;
    specialty: string;
    price: string;
    promoPrice: string;
    desc: string;
    image: string;
    isHospital?: boolean;
  }[];
}> = {
  pathology: {
    name: 'SVIMS CLINICAL PATHOLOGY LABS',
    avatar: 'https://images.unsplash.com/photo-1579154204601-01588f351167?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1579154204601-01588f351167?q=80&w=1000&auto=format&fit=crop',
    area: 'ALIPIRI ROAD, TIRUPATI',
    time: '24 HOURS OPEN',
    distance: '1.2 KM',
    trust: 'NABL Certified Partner • SVIMS Empanelled',
    promo: 'FREE home sample collection on pathology diagnostics above ₹499',
    closingMessage: 'Urgent reports dispatched within 4 hours today!',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'Blood Profile', icon: 'HeartPulse' },
      { name: 'Diabetes', icon: 'Activity' },
      { name: 'Thyroid', icon: 'Flame' },
      { name: 'Kidney & Liver', icon: 'ShieldCheck' }
    ],
    items: [
      { id: 'pat-item1', name: 'Complete Blood Count (CBC)', specialty: 'Blood Profile', price: 'INR 350', promoPrice: 'INR 299', desc: 'Evaluates 24 blood parameters including RBC, WBC, Hemoglobin, and Platelet levels.', image: 'https://images.unsplash.com/photo-1581091919816-cd4c129840f9?q=80&w=400&auto=format&fit=crop' },
      { id: 'pat-item2', name: 'HbA1c Glycated Hemoglobin', specialty: 'Diabetes', price: 'INR 450', promoPrice: 'INR 399', desc: 'Determines long-term blood sugar concentration over the past 90 days with clinical grade precision.', image: 'https://images.unsplash.com/photo-1579154204601-01588f351167?q=80&w=400&auto=format&fit=crop' },
      { id: 'pat-item3', name: 'Thyroid Panel (T3, T4, TSH)', specialty: 'Thyroid', price: 'INR 750', promoPrice: 'INR 649', desc: 'Complete biochemical profiling to evaluate metabolic activity and thyroid hormone synthesis.', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400&auto=format&fit=crop' },
      { id: 'pat-item4', name: 'Comprehensive Kidney Panel', specialty: 'Kidney & Liver', price: 'INR 990', promoPrice: 'INR 850', desc: 'Includes Creatinine, Urea, Uric Acid, and Electrolyte diagnostics for comprehensive metabolic oversight.', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=400&auto=format&fit=crop' },
      { id: 'pat-item5', name: 'LFT (Liver Function Test)', specialty: 'Kidney & Liver', price: 'INR 800', promoPrice: 'INR 690', desc: 'Checks Bilirubin, SGOT, SGPT, and Alkaline Phosphatase to determine hepatic clearance operational state.', image: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=400&auto=format&fit=crop' }
    ]
  },
  radiology: {
    name: 'SVIMS ADVANCED RADIOLOGY UNIT',
    avatar: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1000&auto=format&fit=crop',
    area: 'SVIMS CAMPUS, TIRUPATI',
    time: '8:00 AM - 10:00 PM',
    distance: '1.5 KM',
    trust: 'AERB Certified Equipment • Instant DICOM viewer',
    promo: 'Cashless CGHS / EHS claims automatically processed',
    closingMessage: 'CT Scan slots filing fast. Next slot in 30 minutes!',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'CT Scan', icon: 'ShieldCheck' },
      { name: 'Ultrasound', icon: 'Activity' },
      { name: 'MRI', icon: 'HeartPulse' },
      { name: 'Digital X-Ray', icon: 'Flame' }
    ],
    items: [
      { id: 'rad-item1', name: 'High-Res CT Brain Scan', specialty: 'CT Scan', price: 'INR 2,499', promoPrice: 'INR 2,199', desc: 'Tomographic evaluation of brain parenchyma for clinical headache, stroke, or injury diagnostics.', image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=400&auto=format&fit=crop' },
      { id: 'rad-item2', name: 'Whole Abdomen USG (Ultrasound)', specialty: 'Ultrasound', price: 'INR 1,200', promoPrice: 'INR 990', desc: 'Real-time ultra-high-resolution imaging of gallbladder, liver, pancreas, spleen, and kidneys.', image: 'https://images.unsplash.com/photo-1581091919816-cd4c129840f9?q=80&w=400&auto=format&fit=crop' },
      { id: 'rad-item3', name: 'Digital Chest X-Ray (PA View)', specialty: 'Digital X-Ray', price: 'INR 450', promoPrice: 'INR 350', desc: 'Minimal exposure digital radiography with instant electronic copy sent directly to your phone.', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400&auto=format&fit=crop' },
      { id: 'rad-item4', name: '3.0T Brain & Cervical Spine MRI', specialty: 'MRI', price: 'INR 7,500', promoPrice: 'INR 6,800', desc: 'Gold standard multi-parametric structural scan mapping complete spinal nerve roots and cerebrum.', image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=400&auto=format&fit=crop' }
    ]
  },
  full: {
    name: 'APOLLO HEALTH HUB & LABS',
    avatar: 'https://images.unsplash.com/photo-1581091919816-cd4c129840f9?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1581091919816-cd4c129840f9?q=80&w=1000&auto=format&fit=crop',
    area: 'RAMANJEYA ROAD, TIRUPATI',
    time: '6:00 AM - 9:00 PM',
    distance: '2.4 KM',
    trust: 'NABL Gold Certified • 100% Doctor Reviews',
    promo: 'Get free diet counselling & clinical consultation with any package',
    closingMessage: 'Home collection slots available for tomorrow morning!',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'Essential', icon: 'Activity' },
      { name: 'Fitness', icon: 'HeartPulse' },
      { name: 'Advanced Profile', icon: 'ShieldCheck' }
    ],
    items: [
      { id: 'ful-item1', name: 'Triangle Active Fit Package', specialty: 'Essential', price: 'INR 2,499', promoPrice: 'INR 1,999', desc: 'Includes 68 essential health checks including Liver, Kidney, Lipid, Sugar, CBC, Thyroid, and Urine.', image: 'https://images.unsplash.com/photo-1581091919816-cd4c129840f9?q=80&w=400&auto=format&fit=crop' },
      { id: 'ful-item2', name: 'Editorial Silver Screening Profile', specialty: 'Fitness', price: 'INR 1,500', promoPrice: 'INR 1,299', desc: 'Focused physical and biochemical evaluation for active lifestyle tracking and organ efficiency checks.', image: 'https://images.unsplash.com/photo-1579154204601-01588f351167?q=80&w=400&auto=format&fit=crop' },
      { id: 'ful-item3', name: 'Advanced Wellness check for Seniors', specialty: 'Advanced Profile', price: 'INR 4,500', promoPrice: 'INR 3,900', desc: 'Specialized diagnostic checks tracking bone density markers, cardiovascular health, and prostate indices.', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=400&auto=format&fit=crop' }
    ]
  },
  genomics: {
    name: 'GENECODE ADVANCED DNA LABS',
    avatar: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=1000&auto=format&fit=crop',
    area: 'TUDA OFFICE ROAD, TIRUPATI',
    time: '9:00 AM - 6:00 PM',
    distance: '3.0 KM',
    trust: 'ISO 9001 Sequencing Standards • Genetic Counselling',
    promo: 'FREE DNA mapping session with any genetic predisposition profile',
    closingMessage: 'All genomic tests include complete doctor genetic consults.',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'DNA Ancestry', icon: 'Activity' },
      { name: 'Predisposition', icon: 'ShieldCheck' },
      { name: 'Pharmacogenomics', icon: 'HeartPulse' }
    ],
    items: [
      { id: 'gen-item1', name: 'GeneCode Lineage DNA Panel', specialty: 'DNA Ancestry', price: 'INR 8,500', promoPrice: 'INR 7,999', desc: 'Sequences maternal and paternal haplogroups mapping ancestral migration vectors over centuries.', image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=400&auto=format&fit=crop' },
      { id: 'gen-item2', name: 'Hereditary Predisposition Panel (BRCA)', specialty: 'Predisposition', price: 'INR 12,000', promoPrice: 'INR 9,990', desc: 'Screens crucial genomic pathways tracking predispositions to metabolic and oncological variables.', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400&auto=format&fit=crop' },
      { id: 'gen-item3', name: 'Dietary & Metabolic Genomic Traits', specialty: 'Pharmacogenomics', price: 'INR 7,500', promoPrice: 'INR 6,500', desc: 'Maps dietary intolerances, response to drug formulations, and natural metabolic profiles.', image: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=400&auto=format&fit=crop' }
    ]
  },
  baby: {
    name: 'TRIANGLE PREMIUM BABY CARE HUB',
    avatar: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=1000&auto=format&fit=crop',
    area: 'ALIPIRI ROAD, TIRUPATI',
    time: '8:00 AM - 10:00 PM',
    distance: '2.1 KM',
    trust: 'Verified Pediatricians & Trained Neo-natal Nannies',
    promo: 'Get free pediatric review session on baby care plans above ₹999',
    closingMessage: 'Caregiver slots filling up fast. Next home check in 45 minutes!',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'Nannies', icon: 'ShieldCheck' },
      { name: 'Neo-natal Care', icon: 'Activity' },
      { name: 'Lactation Consult', icon: 'HeartPulse' }
    ],
    items: [
      { id: 'b1', name: 'Sarah Jenkins', specialty: 'Neo-natal Care', price: 'INR 750/hr', promoPrice: 'INR 600/hr', desc: 'Highly certified Neo-natal nursing care expert with 12 years of clinical pediatric experience.', image: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=400&auto=format&fit=crop', isHospital: false },
      { id: 'b2', name: 'Maria Garcia', specialty: 'Nannies', price: 'INR 550/hr', promoPrice: 'INR 450/hr', desc: 'Premium pediatric nanny expert in infant care, feeding routines, and early stimulation.', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400&auto=format&fit=crop', isHospital: false },
      { id: 'b3', name: 'Dr. Anita Roy', specialty: 'Lactation Consult', price: 'INR 1,500/session', promoPrice: 'INR 1,200/session', desc: 'Consultant lactation specialist and maternal counseling expert with 15 years of hospital experience.', image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?q=80&w=400&auto=format&fit=crop', isHospital: false },
      { id: 'b-h1', name: 'SVIMS Pediatric Pavilion', specialty: 'Neo-natal Care', price: 'INR 1,200', promoPrice: 'INR 950', desc: 'Premium neo-natal ICU facilities, infant nutrition chambers, and pediatric monitoring suites.', image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=400&auto=format&fit=crop', isHospital: true },
      { id: 'b-h2', name: 'Arogyon Mother & Child Hospital', specialty: 'Lactation Consult', price: 'INR 1,800', promoPrice: 'INR 1,400', desc: 'Comprehensive post-pregnancy maternal counseling, lactation suites, and child health tracking.', image: 'https://images.unsplash.com/photo-1579152276503-3467b6eb98bb?q=80&w=400&auto=format&fit=crop', isHospital: true }
    ]
  },
  elder: {
    name: 'TIRUPATI ELDERLY CARE CENTER',
    avatar: 'https://images.unsplash.com/photo-1516703033037-0c6ceb1f6617?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1516703033037-0c6ceb1f6617?q=80&w=1000&auto=format&fit=crop',
    area: 'TUDA ROAD, TIRUPATI',
    time: '24 HOURS SERVICE',
    distance: '1.8 KM',
    trust: 'ISO Certified Caregivers & Specialized Geriatric Nurses',
    promo: 'Get 10% discount on monthly elder nursing plans',
    closingMessage: 'Clinical coordinators available for free home assessment.',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'Physiotherapist', icon: 'Activity' },
      { name: 'Geriatric Nurse', icon: 'ShieldCheck' }
    ],
    items: [
      { id: 'e1', name: 'David Wilson', specialty: 'Physiotherapist', price: 'INR 950/hr', promoPrice: 'INR 800/hr', desc: 'Licensed geriatric physical therapist specializing in post-stroke rehab and mobility support.', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=400&auto=format&fit=crop', isHospital: false },
      { id: 'e2', name: 'Samuel Lee', specialty: 'Geriatric Nurse', price: 'INR 850/hr', promoPrice: 'INR 700/hr', desc: 'Registered senior nurse specializing in elder medication management and palliative home support.', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400&auto=format&fit=crop', isHospital: false },
      { id: 'e-h1', name: 'SVIMS Geriatric Rehabilitation Center', specialty: 'Geriatric Nurse', price: 'INR 2,500', promoPrice: 'INR 1,999', desc: 'Specialized physical therapy tracks, elderly nursing coordination, and round-the-clock physical aid.', image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=400&auto=format&fit=crop', isHospital: true },
      { id: 'e-h2', name: 'Arogyon ActiveLife Center', specialty: 'Physiotherapist', price: 'INR 1,500', promoPrice: 'INR 1,200', desc: 'Empanelled geriatric physio clinics with active hydrotherapy, spine and joint correction facilities.', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=400&auto=format&fit=crop', isHospital: true }
    ]
  },
  home: {
    name: 'TRIANGLE HOME MEDICAL SOLUTIONS',
    avatar: 'https://images.unsplash.com/photo-1584515933487-759f39b1586e?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1584515933487-759f39b1586e?q=80&w=1000&auto=format&fit=crop',
    area: 'SVIMS CAMPUS ROAD, TIRUPATI',
    time: '24 HOURS SERVICE',
    distance: '1.0 KM',
    trust: 'Verified Sample Collectors & Trauma Care Nurses',
    promo: 'FREE clinical checkups with home IV setups',
    closingMessage: 'Emergency IV dispatches and dressing specialists online.',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'Wound Care', icon: 'ShieldCheck' },
      { name: 'IV Infusion', icon: 'Activity' }
    ],
    items: [
      { id: 'h1', name: 'Nurse Clara', specialty: 'Wound Care', price: 'INR 650/hr', promoPrice: 'INR 550/hr', desc: 'Wound care dressing and ICU home nursing expert with 9 years of trauma support background.', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=400&auto=format&fit=crop' }
    ]
  },
  physio: {
    name: 'ACTIVE-FIT PHYSIO & REHAB CLINIC',
    avatar: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop',
    area: 'BALAJI COLONY, TIRUPATI',
    time: '7:00 AM - 9:00 PM',
    distance: '2.5 KM',
    trust: 'Certified Physical Therapists & Post-Op Physical Rehab',
    promo: 'Plus Care: Get free posture assessment with first session',
    closingMessage: 'Specialist home slots filling up fast. Book now!',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'Sports Rehab', icon: 'Activity' },
      { name: 'Spine Care', icon: 'ShieldCheck' }
    ],
    items: [
      { id: 'p1', name: 'Dr. Mark Sloan', specialty: 'Sports Rehab', price: 'INR 1,100/hr', promoPrice: 'INR 900/hr', desc: 'Consultant sports physical therapist with 11 years of athlete clinical rehab experience.', image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=400&auto=format&fit=crop' }
    ]
  },
  mental: {
    name: 'MIND-SPACE CLINICAL COUNSELLING',
    avatar: 'https://images.unsplash.com/photo-1527137342181-19aab11a8ee1?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1527137342181-19aab11a8ee1?q=80&w=1000&auto=format&fit=crop',
    area: 'AIR BYPASS ROAD, TIRUPATI',
    time: '9:00 AM - 8:00 PM',
    distance: '3.2 KM',
    trust: 'Confidential Sessions & Licensed Clinical Therapists',
    promo: '100% anonymous & secure clinical sessions',
    closingMessage: 'Interactive tele-health sessions and home counseling open.',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'Counselling', icon: 'Activity' },
      { name: 'Psychology', icon: 'ShieldCheck' }
    ],
    items: [
      { id: 'm1', name: 'Elena Gilbert', specialty: 'Psychology', price: 'INR 1,800/session', promoPrice: 'INR 1,500/session', desc: 'Licensed clinical psychologist specializing in stress management and behavioral counselling.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop' }
    ]
  },
  medicine: {
    name: 'EXPRESS MEDS & PHARMACY',
    avatar: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?q=80&w=1000&auto=format&fit=crop',
    area: 'KAPILA THEERTHAM ROAD, TIRUPATI',
    time: '24 HOURS SERVICE',
    distance: '0.8 KM',
    trust: 'Verified Local Pharmacies & Licensed Pharmacists',
    promo: 'FREE home delivery on all prescriptions above ₹299',
    closingMessage: 'Fast riders on call. Under 60 minutes dispatch guaranteed!',
    specialties: [
      { name: 'All', icon: 'LayoutGrid' },
      { name: 'Express Delivery', icon: 'ShieldCheck' }
    ],
    items: [
      { id: 'med1', name: 'Express Pharmacy Delivery', specialty: 'Express Delivery', price: 'INR 50', promoPrice: 'Free Delivery', desc: 'Superfast dispatch rider system delivering clinical grade prescription meds directly to your doorstep.', image: 'https://images.unsplash.com/photo-1587854680352-936b22b91030?q=80&w=400&auto=format&fit=crop' }
    ]
  }
};

const CATEGORY_META: Record<string, any> = {
  baby: { title: 'Baby Care', color: '#ff85a1', banner: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=1000&auto=format&fit=crop' },
  elder: { title: 'Elderly Care', color: '#4dabf7', banner: 'https://images.unsplash.com/photo-1516703033037-0c6ceb1f6617?q=80&w=1000&auto=format&fit=crop' },
  home: { title: 'Home Medical', color: '#12b886', banner: 'https://images.unsplash.com/photo-1584515933487-759f39b1586e?q=80&w=1000&auto=format&fit=crop' },
  physio: { title: 'Physiotherapy', color: '#fa5252', banner: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop' },
  mental: { title: 'Mental Health', color: '#be4bdb', banner: 'https://images.unsplash.com/photo-1527137342181-19aab11a8ee1?q=80&w=1000&auto=format&fit=crop' },
  medicine: { title: 'Express Meds', color: '#fab005', banner: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?q=80&w=1000&auto=format&fit=crop' },
  pathology: { title: 'Pathology', color: '#ff6b6b', banner: 'https://images.unsplash.com/photo-1579154204601-01588f351167?q=80&w=1000&auto=format&fit=crop' },
  radiology: { title: 'Radiology', color: '#20c997', banner: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1000&auto=format&fit=crop' },
  full: { title: 'Full Body Check', color: '#4361ee', banner: 'https://images.unsplash.com/photo-1581091919816-cd4c129840f9?q=80&w=1000&auto=format&fit=crop' },
  genomics: { title: 'Genomics & DNA', color: '#7209b7', banner: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=1000&auto=format&fit=crop' },
};

export default function ServiceCategoryScreen() {
  const { id } = useLocalSearchParams();
  const { colors, isDark } = useTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [filterType, setFilterType] = useState<'all' | 'individual' | 'hospital'>('all');

  const [careDuration, setCareDuration] = useState(2); // 1 = Single, 2 = 7-Day, 3 = 30-Day
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [activeStep, setActiveStep] = useState(0); // 0 = Requested, 1 = Matching, 2 = Dispatched, 3 = Completed

  const meta = useMemo(() => CATEGORY_META[String(id)] || CATEGORY_META.baby, [id]);
  const experts = useMemo(() => EXPERTS_DATA[String(id)] || [], [id]);
  
  const isLabCategory = ['pathology', 'radiology', 'full', 'genomics'].includes(String(id));
  const isHomeServiceCategory = ['baby', 'elder', 'home', 'physio', 'mental', 'medicine'].includes(String(id));

  const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

  // If this is a diagnostic lab category or home service, we fetch labData
  const labData = useMemo(() => {
    return LAB_DETAILS[String(id)] || LAB_DETAILS.baby;
  }, [id]);

  const filteredLabItems = useMemo(() => {
    if (!labData) return [];
    return labData.items.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.desc.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSpecialty = selectedSpecialty === 'All' || item.specialty === selectedSpecialty;
      
      const matchesFilterType = 
        filterType === 'all' || 
        (filterType === 'hospital' && item.isHospital) || 
        (filterType === 'individual' && !item.isHospital);

      return matchesSearch && matchesSpecialty && matchesFilterType;
    });
  }, [labData, searchQuery, selectedSpecialty, filterType]);

  if (isHomeServiceCategory && labData) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.background }]}>
        {/* Floating Header Controls */}
        <View style={styles.topControls}>
          <View style={styles.leftControls}>
             <TouchableOpacity style={styles.controlCircle} onPress={() => { tap(); router.back(); }}>
                <ChevronLeft size={22} color="#fff" />
             </TouchableOpacity>
          </View>
          <View style={styles.rightControls}>
             <TouchableOpacity style={styles.controlCircle} onPress={tap}>
                <Search size={20} color="#fff" />
             </TouchableOpacity>
             <TouchableOpacity style={styles.controlCircle} onPress={tap}>
                <Users size={20} color="#fff" />
             </TouchableOpacity>
          </View>
        </View>

        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Image source={{ uri: labData.banner }} style={styles.spacesBannerImage} />
          
          <View style={styles.contentOverlay}>
            {/* Center Profile Card */}
            <View style={[styles.profileCard, { backgroundColor: colors.surface }]}>
              {/* Centered Circular Avatar Wrap */}
              <View style={[styles.spacesAvatarWrap, { borderColor: colors.surface, backgroundColor: colors.surface }]}>
                <Image source={{ uri: labData.avatar }} style={styles.spacesAvatarImageContent} />
              </View>

              <View style={styles.profileHeaderCentered}>
                <Text style={[styles.hospitalNameCentered, { color: colors.text }]}>{labData.name}</Text>
                
                <View style={styles.distanceRowCentered}>
                  <Navigation size={12} color={colors.textMuted} />
                  <Text style={[styles.distanceText, { color: colors.textSecondary }]}>{labData.distance} • {labData.area}</Text>
                </View>
                
                <View style={styles.timeRowCentered}>
                  <Activity size={12} color="#2ecc71" />
                  <Text style={[styles.timeText, { color: "#2ecc71" }]}>{labData.time}</Text>
                </View>
              </View>

              <View style={styles.trustBanner}>
                 <CircleDot size={14} color="#2ecc71" />
                 <Text style={[styles.trustText, { color: colors.textSecondary }]}>{labData.trust}</Text>
              </View>

              {/* Premium Insurance Digital Pass */}
              {id !== 'elder' && (
                <LinearGradient
                  colors={isDark ? ['#1b0c14', '#2d111b'] : [meta.color + '10', meta.color + '22']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[styles.preAuthCard, { borderColor: meta.color + '30', borderWidth: 1 }]}
                >
                  <View style={styles.preAuthHeader}>
                    <View style={styles.preAuthTitleWrap}>
                      <Stethoscope size={18} color={meta.color} />
                      <Text style={[styles.preAuthPassTitle, { color: colors.text }]}>TRIANGLE CARE CIRCLE PASS</Text>
                    </View>
                    <View style={[styles.preAuthBadge, { backgroundColor: meta.color }]}>
                      <Text style={styles.preAuthBadgeText}>GOLD ASSURED</Text>
                    </View>
                  </View>
                  
                  <Text style={[styles.preAuthLimit, { color: meta.color }]}>INR 15,000 allowance</Text>
                  <Text style={[styles.preAuthDesc, { color: colors.textSecondary }]}>
                    Pre-authorized for 100% cashless home checkouts and verified physician reviews.
                  </Text>

                  <View style={[styles.stepperContainer, { marginTop: 16 }]}>
                    {[
                      { label: 'Requested', completed: activeStep >= 0 },
                      { label: 'Clinician Match', completed: activeStep >= 1 },
                      { label: 'Home Visit', completed: activeStep >= 2 },
                      { label: 'Review Completed', completed: activeStep >= 3 }
                    ].map((step, idx) => (
                      <TouchableOpacity 
                        key={idx} 
                        style={styles.stepItem}
                        onPress={() => {
                          tap();
                          setActiveStep(idx);
                        }}
                      >
                        <View style={styles.stepHeaderRow}>
                          <View 
                            style={[
                              styles.stepDot, 
                              { 
                                backgroundColor: step.completed ? meta.color : colors.border,
                                borderColor: step.completed ? meta.color : 'transparent'
                              }
                            ]}
                          />
                          {idx < 3 && (
                            <View style={[styles.stepLine, { backgroundColor: step.completed ? meta.color : colors.border }]} />
                          )}
                        </View>
                        <Text style={[styles.stepLabel, { color: step.completed ? colors.text : colors.textMuted }]}>
                          {step.label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </LinearGradient>
              )}

              {/* Hospital Action Buttons Row */}
              <View style={styles.actionButtonsRow}>
                 <TouchableOpacity style={styles.actionCircleBtn} onPress={tap}>
                    <View style={[styles.actionCircle, { borderColor: colors.border }]}>
                       <Navigation size={18} color={colors.accent} />
                    </View>
                    <Text style={[styles.actionLabel, { color: colors.textSecondary }]}>Direction</Text>
                 </TouchableOpacity>
                 <TouchableOpacity style={styles.actionCircleBtn} onPress={tap}>
                    <View style={[styles.actionCircle, { borderColor: colors.border }]}>
                       <Share2 size={18} color={colors.accent} />
                    </View>
                    <Text style={[styles.actionLabel, { color: colors.textSecondary }]}>Share</Text>
                 </TouchableOpacity>
                 <TouchableOpacity style={styles.actionCircleBtn} onPress={tap}>
                    <View style={[styles.actionCircle, { borderColor: colors.border }]}>
                       <Bookmark size={18} color={colors.accent} />
                    </View>
                    <Text style={[styles.actionLabel, { color: colors.textSecondary }]}>Bookmark</Text>
                 </TouchableOpacity>
              </View>
            </View>

            {/* Interactive Pricing Plan Duration Selector */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Estimated Care Coverage Pricing</Text>
              <View style={[styles.estimatorCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={styles.estimatorHeader}>
                  <Activity size={18} color={meta.color} />
                  <Text style={[styles.estimatorTitle, { color: colors.text }]}>Plan Duration Estimator</Text>
                </View>
                
                <Text style={[styles.estimatorSub, { color: colors.textSecondary }]}>
                  Select plan tier to update cashless matching & home consultation coverage:
                </Text>
                
                <View style={styles.estimatorSliderTrack}>
                  {[
                    { label: 'Single Session', value: 1 },
                    { label: '7-Day Care', value: 2 },
                    { label: '30-Day Plan', value: 3 }
                  ].map((plan) => {
                    const isSelected = careDuration === plan.value;
                    return (
                      <TouchableOpacity
                        key={plan.value}
                        style={[
                          styles.sliderTick,
                          { 
                            borderColor: isSelected ? meta.color : colors.border,
                            backgroundColor: isSelected ? meta.color : colors.background
                          }
                        ]}
                        onPress={() => {
                          tap();
                          setCareDuration(plan.value);
                        }}
                      >
                        <Text style={[styles.sliderTickText, { color: isSelected ? '#fff' : colors.textSecondary }]}>
                          {plan.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                
                <View style={[styles.estimatorResultRow, { backgroundColor: colors.background }]}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.resultLabel}>ESTIMATED COPAY</Text>
                    <Text style={[styles.resultValue, { color: colors.text }]}>
                      {careDuration === 1 ? 'INR 500 / hr' : careDuration === 2 ? 'INR 3,200 total' : 'INR 11,500 total'}
                    </Text>
                    <Text style={{ fontSize: 10, color: '#12b886', fontWeight: '800', marginTop: 2 }}>
                      {careDuration === 1 ? '80% Covered by Insurance' : careDuration === 2 ? '85% Covered by Insurance' : '90% Covered by Insurance'}
                    </Text>
                  </View>
                  <TouchableOpacity 
                    style={[styles.estimatorApplyBtn, { backgroundColor: meta.color }]} 
                    onPress={() => {
                      tap();
                      alert(`Activated ${careDuration === 1 ? 'Single Session' : careDuration === 2 ? '7-Day Care' : '30-Day Plan'} tier pre-authorization request under SVIMS & Apollo Care network!`);
                    }}
                  >
                    <Text style={styles.estimatorApplyText}>Apply Plan</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Search and Listing Section */}
            <View style={styles.listingSection}>
              <View style={[styles.listingSearch, { borderColor: colors.border, backgroundColor: colors.surface }]}>
                 <Search size={18} color={colors.textMuted} />
                 <TextInput 
                   placeholder={`Search services in ${labData.name}...`}
                   placeholderTextColor={colors.textMuted}
                   style={[styles.searchField, { color: colors.text }]}
                   value={searchQuery}
                   onChangeText={setSearchQuery}
                 />
              </View>

              {/* Horizontal Pill Capsules Selector for Department & Individuals / Hospitals & Clinics */}
              <View style={styles.capsulesContainer}>
                {[
                  { id: 'all', label: 'All Services', icon: LayoutGrid },
                  { id: 'individual', label: 'Specialists & Nurses', icon: Stethoscope },
                  { id: 'hospital', label: 'Hospitals & Clinics', icon: Hospital },
                ].map((type) => {
                  const isSelected = filterType === type.id;
                  const Icon = type.icon;
                  return (
                    <TouchableOpacity
                      key={type.id}
                      style={[
                        styles.capsuleBtn,
                        {
                          borderColor: isSelected ? meta.color : colors.border,
                          backgroundColor: isSelected ? meta.color + '12' : colors.surface,
                          borderWidth: isSelected ? 1.5 : 1,
                        }
                      ]}
                      onPress={() => {
                        tap();
                        setFilterType(type.id as any);
                      }}
                    >
                      <Icon size={12} color={isSelected ? meta.color : colors.textSecondary} />
                      <Text style={[styles.capsuleBtnText, { color: isSelected ? meta.color : colors.textSecondary, fontWeight: isSelected ? '800' : '600' }]}>
                        {type.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Specialty Scrollable Filters Tray */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersTray}>
                 <TouchableOpacity style={[styles.headerFilterBtn, { borderColor: colors.border, backgroundColor: colors.surface }]}>
                    <LayoutGrid size={14} color={colors.text} />
                    <Text style={[styles.filterBtnText, { color: colors.text }]}>Filters</Text>
                    <ChevronDown size={14} color={colors.text} />
                 </TouchableOpacity>
                 {labData.specialties.map((spec) => {
                    const isSelected = selectedSpecialty === spec.name;
                    return (
                      <TouchableOpacity 
                        key={spec.name} 
                        style={[
                          styles.specialtyChip, 
                          { 
                            borderColor: isSelected ? meta.color : colors.border,
                            backgroundColor: isSelected ? meta.color + '15' : colors.surface 
                          }
                        ]}
                        onPress={() => {
                          tap();
                          setSelectedSpecialty(spec.name);
                        }}
                      >
                         <IconComponent name={spec.icon} size={14} color={isSelected ? meta.color : colors.textMuted} fill={isSelected ? meta.color + '20' : 'transparent'} />
                         <Text style={[styles.specialtyChipText, { color: isSelected ? meta.color : colors.textSecondary }]}>{spec.name}</Text>
                      </TouchableOpacity>
                    );
                 })}
              </ScrollView>

              <View style={[styles.sectionDivider, { backgroundColor: colors.border, borderColor: colors.border }]} />

              <Text style={styles.categoryHeader}>
                {selectedSpecialty.toUpperCase()} CARE DIRECTORY
              </Text>

              {/* Lab Test Packages Item Listing */}
              <View style={styles.doctorListing}>
                 {filteredLabItems.map((item, index) => (
                    <Animated.View 
                       key={item.id} 
                       entering={FadeInDown.delay(index * 100).springify()}
                    >
                       <TouchableOpacity 
                          activeOpacity={0.9}
                          style={styles.doctorItem}
                          onPress={() => {
                             tap();
                             router.push({
                               pathname: '/service-detail',
                               params: {
                                 id: item.id,
                                 name: item.name,
                                 image: item.image,
                                 price: item.promoPrice,
                                 detail: item.desc + ` This premium home care service includes certified expert support and live status tracking under SVIMS medical guidelines.`,
                                 promise: item.specialty
                               }
                             });
                          }}
                       >
                          <View style={styles.doctorLeft}>
                             <View style={styles.specIconRow}>
                                <Heart size={12} color={meta.color} fill={meta.color + '20'} />
                                <ShieldCheck size={12} color="#12b886" />
                             </View>
                             <Text style={[styles.listingDocName, { color: colors.text }]}>{item.name}</Text>
                             <Text style={[styles.listingDocPrice, { color: colors.text }]}>Fee: {item.promoPrice} <Text style={{ textDecorationLine: 'line-through', fontSize: 11, color: colors.textMuted }}>{item.price}</Text></Text>
                             <View style={styles.getForBtn}>
                                <Text style={styles.getForText}>Verified Specialist</Text>
                             </View>
                             <Text style={[styles.listingDocDesc, { color: colors.textSecondary }]} numberOfLines={2}>
                                {item.desc} Premium verified home care session by {labData.name}.
                             </Text>
                             
                             <View style={styles.itemActions}>
                                <TouchableOpacity style={[styles.actionIconBtn, { borderColor: colors.border }]} onPress={tap}>
                                   <Plus size={18} color={colors.text} />
                                 </TouchableOpacity>
                                <TouchableOpacity style={[styles.actionIconBtn, { borderColor: colors.border }]} onPress={tap}>
                                   <Share2 size={18} color={colors.text} />
                                </TouchableOpacity>
                             </View>
                          </View>
       
                          <View style={styles.doctorRight}>
                             <View style={styles.docImageContainer}>
                                <Image source={{ uri: item.image }} style={styles.docListingImg} />
                                <View style={[styles.bookBtn, { borderColor: meta.color }]}>
                                   <Text style={[styles.bookBtnText, { color: meta.color }]}>BOOK</Text>
                                   <Text style={[styles.bookPlus, { color: meta.color }]}>+</Text>
                                </View>
                             </View>
                          </View>
                       </TouchableOpacity>
                    </Animated.View>
                 ))}
                 {filteredLabItems.length === 0 && (
                   <View style={styles.emptySearch}>
                     <Search size={48} color={colors.textMuted} strokeWidth={1} />
                     <Text style={[styles.emptySearchText, { color: colors.textSecondary }]}>No services found for "{searchQuery}"</Text>
                   </View>
                 )}
              </View>

              <View style={[styles.sectionDivider, { backgroundColor: colors.border, borderColor: colors.border, marginVertical: 32 }]} />

              {/* Consultation Callback Form */}
              <View style={[styles.formContainer, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}>
                <Text style={[styles.formHeader, { color: colors.text }]}>Immediate Clinical Home Visit Callback</Text>
                <Text style={[styles.formSub, { color: colors.textSecondary }]}>
                  Need help choosing? Enter details for a callback within 10 minutes from a SVIMS Chief Care Coordinator.
                </Text>
                
                <TextInput
                  placeholder="Patient Name"
                  placeholderTextColor={colors.textMuted}
                  value={contactName}
                  onChangeText={setContactName}
                  style={[styles.formInput, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
                />
                
                <TextInput
                  placeholder="Callback Phone Number"
                  placeholderTextColor={colors.textMuted}
                  keyboardType="phone-pad"
                  value={contactPhone}
                  onChangeText={setContactPhone}
                  style={[styles.formInput, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
                />

                <TouchableOpacity
                  style={[styles.formSubmitBtn, { backgroundColor: meta.color }]}
                  onPress={() => {
                    tap();
                    if (!contactName || !contactPhone) {
                      alert('Please complete all form fields.');
                      return;
                    }
                    alert(`Request received! Chief Coordinator will contact ${contactName} at ${contactPhone} shortly.`);
                    setContactName('');
                    setContactPhone('');
                  }}
                >
                  <Text style={styles.formSubmitText}>Request Express Callback</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }

  if (isLabCategory && labData) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.background }]}>
        {/* Floating Header Controls */}
        <View style={styles.topControls}>
          <View style={styles.leftControls}>
             <TouchableOpacity style={styles.controlCircle} onPress={() => { tap(); router.back(); }}>
                <ChevronLeft size={22} color="#fff" />
             </TouchableOpacity>
          </View>
          <View style={styles.rightControls}>
             <TouchableOpacity style={styles.controlCircle} onPress={tap}>
                <Search size={20} color="#fff" />
             </TouchableOpacity>
             <TouchableOpacity style={styles.controlCircle} onPress={tap}>
                <Users size={20} color="#fff" />
             </TouchableOpacity>
          </View>
        </View>

        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Image source={{ uri: labData.banner }} style={styles.spacesBannerImage} />
          
          <View style={styles.contentOverlay}>
            {/* Center Profile Card */}
            <View style={[styles.profileCard, { backgroundColor: colors.surface }]}>
              {/* Centered Circular Avatar Wrap */}
              <View style={[styles.spacesAvatarWrap, { borderColor: colors.surface, backgroundColor: colors.surface }]}>
                <Image source={{ uri: labData.avatar }} style={styles.spacesAvatarImageContent} />
              </View>

              <View style={styles.profileHeaderCentered}>
                <Text style={[styles.hospitalNameCentered, { color: colors.text }]}>{labData.name}</Text>
                
                <View style={styles.distanceRowCentered}>
                  <Navigation size={12} color={colors.textMuted} />
                  <Text style={[styles.distanceText, { color: colors.textSecondary }]}>{labData.distance} • {labData.area}</Text>
                </View>
                
                <View style={styles.timeRowCentered}>
                  <Activity size={12} color="#2ecc71" />
                  <Text style={[styles.timeText, { color: "#2ecc71" }]}>{labData.time}</Text>
                </View>
              </View>

              <View style={styles.trustBanner}>
                 <CircleDot size={14} color="#2ecc71" />
                 <Text style={[styles.trustText, { color: colors.textSecondary }]}>{labData.trust}</Text>
              </View>

              {/* Slots Building Closing Banner */}
              <View style={[styles.closingBanner, { backgroundColor: isDark ? '#2c2512' : '#fffdf0', borderColor: isDark ? '#5c4812' : '#fff1c1' }]}>
                 <View style={styles.bannerInfo}>
                    <View style={styles.bannerBadge}>
                       <Text style={styles.bannerBadgeText}>QUEUES BUILDING</Text>
                    </View>
                    <Text style={[styles.bannerMainText, { color: colors.text }]}>{labData.closingMessage}</Text>
                 </View>
                 <Image 
                   source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2950/2950259.png' }} 
                   style={styles.bannerClock} 
                 />
              </View>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              {/* Hospital Action Buttons Row */}
              <View style={styles.actionButtonsRow}>
                 <TouchableOpacity style={styles.actionCircleBtn} onPress={tap}>
                    <View style={[styles.actionCircle, { borderColor: colors.border }]}>
                       <Navigation size={18} color={colors.accent} />
                    </View>
                    <Text style={[styles.actionLabel, { color: colors.textSecondary }]}>Direction</Text>
                 </TouchableOpacity>
                 <TouchableOpacity style={styles.actionCircleBtn} onPress={tap}>
                    <View style={[styles.actionCircle, { borderColor: colors.border }]}>
                       <Share2 size={18} color={colors.accent} />
                    </View>
                    <Text style={[styles.actionLabel, { color: colors.textSecondary }]}>Share</Text>
                 </TouchableOpacity>
                 <TouchableOpacity style={styles.actionCircleBtn} onPress={tap}>
                    <View style={[styles.actionCircle, { borderColor: colors.border }]}>
                       <Bookmark size={18} color={colors.accent} />
                    </View>
                    <Text style={[styles.actionLabel, { color: colors.textSecondary }]}>Bookmark</Text>
                 </TouchableOpacity>
              </View>
            </View>

            {/* Plus Care Promotion Banner */}
            <LinearGradient 
              colors={['#e3f2fd', '#bbdefb']} 
              start={{ x: 0, y: 0 }} 
              end={{ x: 1, y: 0 }}
              style={styles.plusPromo}
            >
               <Stethoscope size={20} color="#1565c0" />
               <Text style={styles.plusPromoText}>{labData.promo}</Text>
            </LinearGradient>

            {/* Search and Listing Section */}
            <View style={styles.listingSection}>
              <View style={[styles.listingSearch, { borderColor: colors.border, backgroundColor: colors.surface }]}>
                 <Search size={18} color={colors.textMuted} />
                 <TextInput 
                   placeholder={['pathology', 'radiology', 'full', 'genomics'].includes(String(id)) ? `Search tests in ${labData.name}` : `Search services in ${labData.name}`}
                   placeholderTextColor={colors.textMuted}
                   style={[styles.searchField, { color: colors.text }]}
                   value={searchQuery}
                   onChangeText={setSearchQuery}
                 />
              </View>

              {/* Specialty Scrollable Filters Tray */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersTray}>
                 <TouchableOpacity style={[styles.headerFilterBtn, { borderColor: colors.border, backgroundColor: colors.surface }]}>
                    <LayoutGrid size={14} color={colors.text} />
                    <Text style={[styles.filterBtnText, { color: colors.text }]}>Filters</Text>
                    <ChevronDown size={14} color={colors.text} />
                 </TouchableOpacity>
                 {labData.specialties.map((spec) => {
                    const isSelected = selectedSpecialty === spec.name;
                    return (
                      <TouchableOpacity 
                        key={spec.name} 
                        style={[
                          styles.specialtyChip, 
                          { 
                            borderColor: isSelected ? meta.color : colors.border,
                            backgroundColor: isSelected ? meta.color + '15' : colors.surface 
                          }
                        ]}
                        onPress={() => {
                          tap();
                          setSelectedSpecialty(spec.name);
                        }}
                      >
                         <IconComponent name={spec.icon} size={14} color={isSelected ? meta.color : colors.textMuted} fill={isSelected ? meta.color + '20' : 'transparent'} />
                         <Text style={[styles.specialtyChipText, { color: isSelected ? meta.color : colors.textSecondary }]}>{spec.name}</Text>
                      </TouchableOpacity>
                    );
                 })}
              </ScrollView>

              <View style={[styles.sectionDivider, { backgroundColor: colors.border, borderColor: colors.border }]} />

              <Text style={styles.categoryHeader}>
                {selectedSpecialty.toUpperCase()} {['pathology', 'radiology', 'full', 'genomics'].includes(String(id)) ? 'TEST SERVICES' : 'CARE SERVICES'}
              </Text>

              {/* Lab Test Packages Item Listing */}
              <View style={styles.doctorListing}>
                 {filteredLabItems.map((item, index) => (
                   <Animated.View 
                      key={item.id} 
                      entering={FadeInDown.delay(index * 100).springify()}
                   >
                      <TouchableOpacity 
                         activeOpacity={0.9}
                         style={styles.doctorItem}
                         onPress={() => {
                            tap();
                            router.push({
                              pathname: '/service-detail',
                              params: {
                                id: item.id,
                                name: item.name,
                                image: item.image,
                                price: item.promoPrice,
                                detail: item.desc + (['pathology', 'radiology', 'full', 'genomics'].includes(String(id)) 
                                  ? ` Organized under the SVIMS empanelment network, this test includes certified diagnostic results and a free consultation review.` 
                                  : ` This premium home care service includes certified expert support and live status tracking.`),
                                promise: item.specialty
                              }
                            });
                         }}
                      >
                         <View style={styles.doctorLeft}>
                            <View style={styles.specIconRow}>
                               <Heart size={12} color={meta.color} fill={meta.color + '20'} />
                               <Flame size={12} color="#e67e22" />
                            </View>
                            <Text style={[styles.listingDocName, { color: colors.text }]}>{item.name}</Text>
                            <Text style={[styles.listingDocPrice, { color: colors.text }]}>Fee: {item.promoPrice} <Text style={{ textDecorationLine: 'line-through', fontSize: 11, color: colors.textMuted }}>{item.price}</Text></Text>
                            <View style={styles.getForBtn}>
                               <Text style={styles.getForText}>Book for {item.promoPrice}</Text>
                            </View>
                            <Text style={[styles.listingDocDesc, { color: colors.textSecondary }]} numberOfLines={2}>
                               {item.desc} {['pathology', 'radiology', 'full', 'genomics'].includes(String(id)) ? `NABL Accredited diagnostic at ${labData.name}.` : `Premium verified home care session by ${labData.name}.`}
                            </Text>
                            
                            <View style={styles.itemActions}>
                               <TouchableOpacity style={[styles.actionIconBtn, { borderColor: colors.border }]} onPress={tap}>
                                  <Plus size={18} color={colors.text} />
                                </TouchableOpacity>
                               <TouchableOpacity style={[styles.actionIconBtn, { borderColor: colors.border }]} onPress={tap}>
                                  <Share2 size={18} color={colors.text} />
                               </TouchableOpacity>
                            </View>
                         </View>
      
                         <View style={styles.doctorRight}>
                            <View style={styles.docImageContainer}>
                               <Image source={{ uri: item.image }} style={styles.docListingImg} />
                               <View style={styles.bookBtn}>
                                  <Text style={[styles.bookBtnText, { color: meta.color }]}>BOOK</Text>
                                  <Text style={[styles.bookPlus, { color: meta.color }]}>+</Text>
                               </View>
                               <Text style={styles.customisable}>customisable</Text>
                            </View>
                         </View>
                      </TouchableOpacity>
                   </Animated.View>
                 ))}
                 {filteredLabItems.length === 0 && (
                   <View style={styles.emptySearch}>
                     <Search size={48} color={colors.textMuted} strokeWidth={1} />
                     <Text style={[styles.emptySearchText, { color: colors.textSecondary }]}>No tests found for "{searchQuery}"</Text>
                   </View>
                 )}
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Editorial Header */}
        <View style={styles.headerContainer}>
          <Image source={{ uri: meta.banner }} style={styles.headerImage} />
          <LinearGradient
            colors={['rgba(0,0,0,0.3)', 'transparent', 'rgba(0,0,0,0.7)']}
            style={StyleSheet.absoluteFillObject}
          />
          
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <BlurView intensity={20} tint="dark" style={styles.backButtonBlur}>
              <ChevronLeft color="#fff" size={24} />
            </BlurView>
          </TouchableOpacity>

          <View style={styles.headerText}>
             <Text style={styles.headerEyebrow}>SERVICE COLLECTION</Text>
             <Text style={styles.headerTitle}>{meta.title.toUpperCase()}</Text>
          </View>
        </View>

        {/* Filters & Search */}
        <View style={styles.controlsRow}>
          <View style={[styles.searchBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
             <Search size={18} color={colors.textMuted} />
             <Text style={[styles.searchPlaceholder, { color: colors.textMuted }]}>Find by expertise...</Text>
          </View>
          <TouchableOpacity style={[styles.filterBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}>
             <Filter size={18} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.listingSection}>
           <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>
             {isLabCategory ? `${experts.length} NABL CLINICAL LABS NEAR YOU` : `${experts.length} VERIFIED EXPERTS NEAR YOU`}
           </Text>
           
           {experts.map((expert, idx) => (
             <Animated.View 
               key={expert.id} 
               entering={FadeInDown.delay(idx * 100).springify()}
             >
               {isLabCategory ? (
                 <TouchableOpacity 
                  style={[styles.hospStyleCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                  activeOpacity={0.85}
                  onPress={() => {
                    tap();
                    router.push({
                      pathname: '/lab-profile',
                      params: {
                        id: expert.id,
                        name: expert.name,
                        image: expert.image,
                        role: expert.role,
                        rating: expert.rating,
                        price: expert.price,
                        exp: expert.exp
                      }
                    });
                  }}
                 >
                    <View style={styles.hospRowContainer}>
                       <Image source={{ uri: expert.image }} style={styles.hospCardImage} />
                       <View style={styles.hospCardInfo}>
                          <View style={styles.hospCardHeader}>
                             <Text style={[styles.hospCardName, { color: colors.text }]} numberOfLines={1}>{expert.name}</Text>
                             <View style={styles.hospRating}>
                                <Star size={12} color="#f5b84b" fill="#f5b84b" />
                                <Text style={styles.hospRatingText}>{expert.rating}</Text>
                             </View>
                          </View>
                          <Text style={[styles.hospCardRole, { color: colors.textSecondary }]}>{expert.role}</Text>
                          <Text style={[styles.hospCardLoc, { color: colors.textMuted }]}>Tirupati Hub • {expert.exp}</Text>
                          
                          <View style={styles.hospTagsRow}>
                             <View style={styles.hospTagGreen}>
                                <ShieldCheck size={10} color="#12b886" />
                                <Text style={styles.hospTagTextGreen}>NABL Accredited</Text>
                             </View>
                             <View style={styles.hospTagBlue}>
                                <Clock size={10} color={colors.accent} />
                                <Text style={[styles.hospTagTextBlue, { color: colors.accent }]}>Home Sample Available</Text>
                             </View>
                          </View>
                       </View>
                    </View>
                    <View style={[styles.hospCardDivider, { backgroundColor: colors.border }]} />
                    <View style={styles.hospCardFooter}>
                       <Text style={[styles.hospCardPrice, { color: colors.text }]}>{expert.price}</Text>
                       <View style={[styles.hospBookBtn, { backgroundColor: meta.color }]}>
                          <Text style={styles.hospBookText}>View Details</Text>
                          <ArrowRight size={14} color="#fff" />
                       </View>
                    </View>
                 </TouchableOpacity>
               ) : (
                 <TouchableOpacity 
                  style={[styles.expertCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                  onPress={() => {
                    tap();
                    router.push({
                      pathname: '/service-detail',
                      params: {
                        id: expert.id,
                        name: expert.name,
                        image: expert.image,
                        price: expert.price,
                        detail: `${expert.name} is a highly rated ${expert.role} with ${expert.exp} of experience. Available for immediate home consultation in your area.`,
                        promise: expert.role
                      }
                    });
                  }}
                 >
                    <Image source={{ uri: expert.image }} style={styles.expertImage} />
                    <View style={styles.expertInfo}>
                      <View style={styles.nameRow}>
                        <Text style={[styles.expertName, { color: colors.text }]}>{expert.name}</Text>
                        <View style={styles.ratingBox}>
                           <Star size={12} color="#f5b84b" fill="#f5b84b" />
                           <Text style={styles.ratingText}>{expert.rating}</Text>
                        </View>
                      </View>
                      <Text style={[styles.expertRole, { color: colors.textSecondary }]}>{expert.role} • {expert.exp}</Text>
                      
                      <View style={styles.expertMeta}>
                         <View style={styles.metaItem}>
                            <ShieldCheck size={12} color="#12b886" />
                            <Text style={styles.metaTextGreen}>Triangle Verified</Text>
                         </View>
                         <View style={styles.metaItem}>
                            <Clock size={12} color={colors.textMuted} />
                            <Text style={[styles.metaText, { color: colors.textMuted }]}>Available Today</Text>
                         </View>
                      </View>

                      <View style={styles.cardFooter}>
                         <Text style={[styles.expertPrice, { color: colors.text }]}>{expert.price}</Text>
                         <View style={styles.nextBtn}>
                            <Text style={[styles.nextText, { color: colors.accent }]}>VIEW PROFILE</Text>
                            <ArrowRight size={14} color={colors.accent} />
                         </View>
                      </View>
                    </View>
                 </TouchableOpacity>
               )}
             </Animated.View>
            ))}
        </View>

        {/* Trust Section */}
        <View style={styles.trustFooter}>
           <ShieldCheck size={32} color={meta.color} style={{ opacity: 0.5 }} />
           <Text style={[styles.trustText, { color: colors.textSecondary }]}>All caregivers in the {meta.title} collection undergo a multi-step background check and professional certification verification.</Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingBottom: 100 },
  headerContainer: {
    height: 300,
    width: '100%',
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40,
    left: 20,
    borderRadius: 20,
    overflow: 'hidden',
    zIndex: 10,
  },
  backButtonBlur: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    position: 'absolute',
    bottom: 30,
    left: 24,
  },
  headerEyebrow: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 3,
    marginBottom: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '100',
    letterSpacing: 10,
  },
  controlsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 20,
    gap: 12,
  },
  searchBox: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 12,
  },
  searchPlaceholder: {
    fontSize: 14,
    fontWeight: '600',
  },
  filterBtn: {
    width: 52,
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  listingSection: {
    padding: 20,
    gap: 20,
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  expertCard: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 24,
    borderWidth: 1,
    gap: 16,
  },
  expertImage: {
    width: 90,
    height: 110,
    borderRadius: 16,
  },
  expertInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  expertName: {
    fontSize: 16,
    fontWeight: '800',
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#f5b84b',
  },
  expertRole: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  expertMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaTextGreen: {
    fontSize: 11,
    fontWeight: '700',
    color: '#12b886',
  },
  metaText: {
    fontSize: 11,
    fontWeight: '600',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.03)',
  },
  expertPrice: {
    fontSize: 15,
    fontWeight: '900',
  },
  nextBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  nextText: {
    fontSize: 11,
    fontWeight: '900',
  },
  trustFooter: {
    padding: 30,
    alignItems: 'center',
    gap: 16,
  },
  trustText: {
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    fontWeight: '600',
    opacity: 0.8,
  },
  hospStyleCard: {
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    marginBottom: 12,
  },
  hospRowContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  hospCardImage: {
    width: 80,
    height: 80,
    borderRadius: 16,
  },
  hospCardInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  hospCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  hospCardName: {
    fontSize: 15,
    fontWeight: '800',
    maxWidth: '80%',
  },
  hospRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  hospRatingText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#f5b84b',
  },
  hospCardRole: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  hospCardLoc: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  hospTagsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  hospTagGreen: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(18, 184, 134, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  hospTagTextGreen: {
    color: '#12b886',
    fontSize: 9,
    fontWeight: '800',
  },
  hospTagBlue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0, 102, 255, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  hospTagTextBlue: {
    fontSize: 9,
    fontWeight: '800',
  },
  hospCardDivider: {
    height: 1,
    marginVertical: 12,
  },
  hospCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  hospCardPrice: {
    fontSize: 14,
    fontWeight: '900',
  },
  hospBookBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
  },
  hospBookText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '800',
  },

  // 100% REUSED SPACES PRESETS
  spacesBannerImage: {
    height: 300,
    width: '100%',
    position: 'relative',
  },
  contentOverlay: {
    marginTop: -40,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingTop: 16,
  },
  profileCard: {
    marginHorizontal: 16,
    borderRadius: 24,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
    marginTop: -80,
  },
  spacesAvatarWrap: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 4,
    alignSelf: 'center',
    marginTop: -60,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
    overflow: 'hidden',
    marginBottom: 10,
  },
  spacesAvatarImageContent: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  profileHeaderCentered: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  hospitalNameCentered: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  distanceRowCentered: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    marginTop: 6,
  },
  distanceText: {
    fontSize: 12,
    fontWeight: '800',
  },
  timeRowCentered: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 4,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '800',
  },
  trustBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
    paddingBottom: 12,
  },
  closingBanner: {
    padding: 12,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    marginTop: 8,
  },
  bannerInfo: {
    flex: 1,
  },
  bannerBadge: {
    backgroundColor: '#f39c12',
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  bannerBadgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '900',
  },
  bannerMainText: {
    fontSize: 13,
    fontWeight: '800',
    marginTop: 6,
  },
  bannerClock: {
    width: 36,
    height: 36,
  },
  divider: {
    height: 1,
    marginVertical: 16,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginTop: 8,
  },
  actionCircleBtn: {
    alignItems: 'center',
    gap: 4,
  },
  actionCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionLabel: {
    fontSize: 11,
    fontWeight: '700',
  },
  plusPromo: {
    marginHorizontal: 16,
    marginTop: 20,
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  plusPromoText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1565c0',
    flex: 1,
  },
  listingSearch: {
    marginHorizontal: 16,
    height: 52,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderWidth: 1,
    gap: 12,
    overflow: 'hidden',
    marginBottom: 16,
  },
  searchField: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  filtersTray: {
    paddingLeft: 16,
    marginBottom: 20,
  },
  headerFilterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    gap: 6,
    marginRight: 10,
  },
  filterBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  specialtyChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    gap: 6,
    marginRight: 10,
  },
  specialtyChipText: {
    fontSize: 13,
    fontWeight: '800',
  },
  sectionDivider: {
    height: 1,
    marginHorizontal: 16,
    marginBottom: 20,
    borderStyle: 'dashed',
    borderWidth: 1,
  },
  categoryHeader: {
    fontSize: 14,
    fontWeight: '900',
    paddingHorizontal: 16,
    marginBottom: 16,
    letterSpacing: 1,
  },
  doctorListing: {
    paddingHorizontal: 16,
    gap: 32,
  },
  doctorItem: {
    flexDirection: 'row',
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  doctorLeft: {
    flex: 1,
    paddingRight: 12,
  },
  specIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  listingDocName: {
    fontSize: 18,
    fontWeight: '900',
  },
  listingDocPrice: {
    fontSize: 14,
    fontWeight: '800',
    marginTop: 4,
  },
  getForBtn: {
    backgroundColor: '#f1f8ff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  getForText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#0366d6',
  },
  listingDocDesc: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
    marginTop: 8,
  },
  itemActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  actionIconBtn: {
    padding: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  doctorRight: {
    width: 120,
    alignItems: 'center',
  },
  docImageContainer: {
    width: 120,
    height: 140,
    position: 'relative',
  },
  docListingImg: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },
  bookBtn: {
    position: 'absolute',
    bottom: -15,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 90,
    height: 38,
    borderWidth: 1,
    borderColor: '#eee',
    alignSelf: 'center',
  },
  bookBtnText: {
    fontSize: 14,
    fontWeight: '900',
  },
  bookPlus: {
    fontSize: 11,
    fontWeight: '900',
    position: 'absolute',
    top: 2,
    right: 8,
  },
  customisable: {
    fontSize: 9,
    fontWeight: '700',
    color: '#888',
    marginTop: 20,
    textAlign: 'center',
  },
  topControls: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  leftControls: { flexDirection: 'row' },
  rightControls: { flexDirection: 'row', gap: 12 },
  controlCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptySearch: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  emptySearchText: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    opacity: 0.7,
  },
  
  // Premium Digital Pass Styles
  preAuthCard: {
    borderRadius: 24,
    padding: 16,
    marginBottom: 20,
    marginTop: 10,
  },
  preAuthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  preAuthTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  preAuthPassTitle: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  preAuthBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  preAuthBadgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '900',
  },
  preAuthLimit: {
    fontSize: 18,
    fontWeight: '900',
    marginTop: 4,
    letterSpacing: 0.5,
  },
  preAuthDesc: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 8,
    lineHeight: 18,
  },
  
  // Dynamic Stepper Styles
  stepperContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginVertical: 12,
    paddingHorizontal: 6,
  },
  stepItem: {
    flex: 1,
    alignItems: 'center',
  },
  stepHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
  },
  stepDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 5,
  },
  stepLine: {
    height: 2,
    width: '100%',
    position: 'absolute',
    left: '50%',
    right: 0,
    zIndex: 1,
  },
  stepLabel: {
    fontSize: 10,
    fontWeight: '800',
    marginTop: 6,
  },

  // Estimator Slider Styles
  estimatorCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
  },
  estimatorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  estimatorTitle: {
    fontSize: 15,
    fontWeight: '900',
  },
  estimatorSub: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 20,
  },
  estimatorSliderTrack: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  sliderTick: {
    width: width > 360 ? 90 : 75,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sliderTickText: {
    fontSize: 11,
    fontWeight: '800',
  },
  estimatorResultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
  },
  resultLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: '#888',
    letterSpacing: 1,
    marginBottom: 2,
  },
  resultValue: {
    fontSize: 18,
    fontWeight: '900',
  },
  estimatorApplyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
  },
  estimatorApplyText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '900',
  },

  // Interactive Form Styles
  formContainer: {
    borderRadius: 24,
    padding: 20,
    marginTop: 20,
    marginBottom: 30,
  },
  formHeader: {
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 6,
  },
  formSub: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 18,
    marginBottom: 16,
  },
  formInput: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
  formSubmitBtn: {
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  formSubmitText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '900',
  },
  capsulesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 14,
    marginBottom: 8,
  },
  capsuleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  capsuleBtnText: {
    fontSize: 11,
    letterSpacing: 0.2,
  },
});
