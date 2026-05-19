export const HEALTH_SYSTEMS = [
  { id: 'clinical', name: 'Clinical', icon: 'stethoscope', color: '#00cec9', gradient: ['#00cec9', '#0878d9'] },
  { id: 'ayurveda', name: 'Ayurveda', icon: 'leaf', color: '#ffb142', gradient: ['#ffb142', '#cc8e35'] },
  { id: 'homeopathy', name: 'Homeopathy', icon: 'droplets', color: '#6c5ce7', gradient: ['#6c5ce7', '#a29bfe'] },
  { id: 'diagnostic', name: 'Diagnostic', icon: 'microscope', color: '#ff7675', gradient: ['#ff7675', '#d63031'] },
];

export const SERVICE_CATEGORIES = [
  { id: 'clinical', name: 'Clinical Hub', icon: 'Stethoscope', image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80' },
  { id: 'gastro', name: 'Gastroenterology', icon: 'Activity', image: 'file:///c:/Users/DharK/Videos/Triangle/assets/clinical/gastro.png' },
  { id: 'pulmo', name: 'Pulmonology', icon: 'Activity', image: 'file:///c:/Users/DharK/Videos/Triangle/assets/clinical/pulmo.png' },
  { id: 'cardio', name: 'Cardiology', icon: 'Heart', image: 'file:///c:/Users/DharK/Videos/Triangle/assets/clinical/cardio.png' },
  { id: 'homeopathy', name: 'Homeopathy', icon: 'Droplets', image: 'https://images.unsplash.com/photo-1563213126-a4273aed2016?w=800&q=80' },
  { id: 'diagnostics', name: 'Diagnostics', icon: 'Microscope', image: 'https://images.unsplash.com/photo-1579152276503-3467b6eb98bb?w=800&q=80' },
  { id: 'insurance', name: 'Insurance', icon: 'ShieldCheck', image: 'https://images.unsplash.com/photo-1454165833968-3860bb4d380f?w=800&q=80' },
  { id: 'home-care', name: 'Home Care', icon: 'Home', image: 'https://images.unsplash.com/photo-1581578731522-745505146317?w=800&q=80' },
  { id: 'post-surgery', name: 'Post-Surgery', icon: 'Activity', image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80' },
  { id: 'wound-heal', name: 'Wound Heal', icon: 'Plus', image: 'https://images.unsplash.com/photo-1576765608598-ff6a36a4613c?w=800&q=80' },
];

export const CARE_CIRCLE = [
  { id: 'cc-1', name: 'Family Medical Ledger', description: 'Centralized clinical history for all dependents.', icon: 'Users' },
  { id: 'cc-2', name: 'Emergency Dispatch', description: 'One-tap trauma response and ambulance coordination.', icon: 'Siren' },
  { id: 'cc-3', name: 'Insurance Synergy', description: 'Unified claim tracking and policy management.', icon: 'ShieldCheck' },
];

export const ACADEMY_CATEGORIES = [
  { id: 'all', name: 'All', icon: 'LayoutGrid' },
  { id: 'yoga', name: 'Yoga', icon: 'Activity' },
  { id: 'diet', name: 'Nutrition', icon: 'Apple' },
  { id: 'cardio', name: 'Cardio', icon: 'HeartPulse' },
  { id: 'mental', name: 'Mindset', icon: 'Brain' },
  { id: 'recorded', name: 'Binge', icon: 'MonitorPlay' },
];

export const doctors = [
  {
    id: 'doc-1',
    name: 'Dr. Ananya Rao',
    title: 'Senior Cardiologist',
    hospital: 'Segi Heart Institute',
    area: 'Jubilee Hills',
    rating: '4.9',
    wait: '12 min',
    fee: 'INR 900',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80',
    systemId: 'clinical',
    tag: 'Heart rhythm',
    specialty: 'Cardiology',
    exp: '15 Years',
    lat: 17.4320,
    lng: 78.4075,
    distance: '1.2 km',
  },
  {
    id: 'doc-2',
    name: 'Dr. Kabir Mehta',
    title: 'Orthopaedic Surgeon',
    hospital: 'Gemato Ortho Care',
    area: 'Banjara Hills',
    rating: '4.8',
    wait: '18 min',
    fee: 'INR 750',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&q=80',
    systemId: 'clinical',
    tag: 'Knee and sports injury',
    specialty: 'Orthopedics',
    exp: '12 Years',
    lat: 17.4125,
    lng: 78.4310,
    distance: '3.5 km',
  },
  {
    id: 'doc-tp-1',
    name: 'Dr. S. Venkatesh',
    title: 'Emergency Specialist',
    hospital: 'SVIMS Tirupati',
    area: 'Alipiri Road',
    rating: '4.9',
    wait: '4 min',
    fee: 'INR 500',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80',
    systemId: 'clinical',
    tag: 'Trauma care',
    specialty: 'Emergency',
    exp: '10 Years',
    lat: 13.6405,
    lng: 79.4080,
    distance: '0.5 km',
  },
];

export const hospitals = [
  {
    id: 'hosp-1',
    name: 'Segi Multi-Speciality',
    area: 'Hitech City',
    promise: 'Cardiology, neurology & diagnostics',
    time: 'Open 24x7',
    departments: '18 departments',
    nextSlot: 'Next slot 5:30 PM',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=900&q=80',
    systemId: 'clinical',
    lat: 17.4485,
    lng: 78.3912,
    distance: '0.8 km',
    isEmergency: true,
  },
  {
    id: 'hosp-2',
    name: 'AyurLife Nature Cure',
    area: 'Madhapur',
    promise: 'Traditional Ayurveda, detoxification and wellness',
    time: '8 AM - 8 PM',
    departments: '5 systems',
    nextSlot: 'Next slot 10:00 AM',
    image: 'https://images.unsplash.com/photo-1544161515-4ae6ce6ca606?w=900&q=80',
    systemId: 'ayurveda',
    lat: 17.4420,
    lng: 78.3900,
    distance: '4.2 km',
  },
];

export const services = [
  { 
    id: 'svc-1', 
    name: 'Cardiac Ambulance', 
    detail: '24/7 cardiac-ready ambulances with paramedical support.', 
    price: 'Free with Plus', 
    category: 'Clinical',
    image: 'https://images.unsplash.com/photo-1587350859728-117622bc786e?w=800&q=80',
    promise: 'Reached in 12 mins'
  },
  { 
    id: 'svc-2', 
    name: 'Home Blood Test', 
    detail: 'Home sample collection covering 64+ vital markers.', 
    price: 'Starts ₹899', 
    category: 'Diagnostics',
    image: 'https://images.unsplash.com/photo-1579152276503-3467b6eb98bb?w=800&q=80',
    promise: 'NABL Certified Labs'
  },
  { 
    id: 'svc-3', 
    name: 'Elderly Care Assistant', 
    detail: 'Professional caregivers for post-op and long-term home support.', 
    price: '₹15,000 / mo', 
    category: 'Home Care',
    image: 'https://images.unsplash.com/photo-1581578731522-745505146317?w=800&q=80',
    promise: 'Verified professionals'
  },
  { 
    id: 'svc-4', 
    name: 'Family Health Shield', 
    detail: 'Annual insurance covering hospital cash and daily care.', 
    price: '₹2,499 / yr', 
    category: 'Insurance',
    image: 'https://images.unsplash.com/photo-1556742049-02e53f40d99d?w=800&q=80',
    promise: 'Instant claim setup'
  },
  { 
    id: 'svc-5', 
    name: 'Therapeutic Massage', 
    detail: 'Ancient self-care rituals combined with modern physio.', 
    price: '₹1,200', 
    category: 'Self Care',
    image: 'https://images.unsplash.com/photo-1544161515-4ae6ce6ca606?w=800&q=80',
    promise: 'Expert Hands'
  },
  { 
    id: 'svc-6', 
    name: 'Homeopathy Consult', 
    detail: 'Natural systemic healing with 1:1 expert consultation.', 
    price: '₹300 / sess', 
    category: 'Homeopathy',
    image: 'https://images.unsplash.com/photo-1576091160550-217359f49a4c?w=800&q=80',
    promise: 'Holistic Approach'
  },
];

export const courses = [
  { 
    id: 'course-1', 
    name: 'Heart Smart Diet Mastery', 
    mode: 'Monthly', 
    duration: '14 days', 
    mentor: 'Dr. Ananya Rao', 
    price: '₹2,999', 
    sessions: 'Daily 10 AM',
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&q=80',
    systemId: 'clinical',
    isRecommended: true,
  },
  { 
    id: 'course-2', 
    name: 'Restorative Yoga Program', 
    mode: 'Live', 
    duration: '4 weeks', 
    mentor: 'Segi Physio Team', 
    price: '₹199 / sess', 
    sessions: '3x Weekly',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
    systemId: 'ayurveda',
    isRecommended: true,
  },
  { 
    id: 'course-3', 
    name: 'Diabetes Care Foundation', 
    mode: 'Monthly', 
    duration: '3 months', 
    mentor: 'Clinical Desk', 
    price: '₹4,500', 
    sessions: 'Live + Video',
    image: 'https://images.unsplash.com/photo-1505751172107-16d41829f046?w=800&q=80',
    systemId: 'clinical'
  },
  { 
    id: 'course-4', 
    name: 'Stress-Free Mindset', 
    mode: 'Recorded', 
    duration: '10 Modules', 
    mentor: 'Holistic Health Desk', 
    price: '₹899', 
    sessions: 'Binge Watch',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
    systemId: 'homeopathy'
  }
];

export const coursesExpanded = [
  { id: 'ce-1', name: 'Guided Meditation', type: 'Video', duration: '10 mins', views: '2.4k' },
  { id: 'ce-2', name: 'Breathing Basics', type: 'Video', duration: '15 mins', views: '1.8k' },
];

export const labPackages = [
  {
    id: 'lp-1',
    name: 'Full Body Checkup',
    tag: 'POPULAR',
    testCount: 64,
    tests: ['Liver Function', 'Kidney Function', 'Diabetes', 'Cardiac'],
    image: 'https://images.unsplash.com/photo-1579152276503-3467b6eb98bb?w=400&q=80',
    price: '₹1,599',
    oldPrice: '₹2,999',
    available: 'Today'
  },
  {
    id: 'lp-2',
    name: 'Advanced Heart Care',
    tag: 'BEST VALUE',
    testCount: 12,
    tests: ['Lipid Profile', 'ECG', 'TMT', 'CBC'],
    image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e024?w=400&q=80',
    price: '₹2,499',
    oldPrice: '₹4,500',
    available: 'Tomorrow'
  },
];

export const pharmacyItems = [
  {
    id: 'ph-1',
    name: 'Paracetamol 500mg',
    brand: 'Crocin',
    dosage: '15 tablets',
    price: '₹42',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80'
  },
  {
    id: 'ph-2',
    name: 'Vitamin C + Zinc',
    brand: 'Limcee',
    dosage: '30 tablets',
    price: '₹180',
    image: 'https://images.unsplash.com/photo-1616679902298-636824946752?w=400&q=80'
  },
];
