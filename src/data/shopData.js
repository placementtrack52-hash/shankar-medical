// ============================================================
// SHANKAR MEDICAL - Central Data File
// Update this file to change all website content
// ============================================================

export const shopInfo = {
  name: "Shankar Medical",
  tagline: "Your Trusted Healthcare Partner",
  subTagline:
    "Providing genuine medicines, expert healthcare guidance, and trusted medical services for families and communities.",
  established: 2021,
  phone: "+91 8935972098",
  phoneRaw: "+918935972098",
  whatsapp: "+91 8935972098",
  whatsappRaw: "918935972098",
  email: "medicalshankar022@gmail.com",
  address: "Samridhi Apartment, Block B, Adityapur PO+PS-ADITYAPUR , SARAIKELA-KHARSAWAN , 831013 ",
  landmark: "Near SDS Tower Kendugach Adityapur Saraikela Kharshawa",
  areas: ["Near SDS Tower Kendugach Adityapur Saraikela Kharshawa"],
  googleMapsUrl: "https://www.google.com/maps/place/22%C2%B048'12.6%22N+86%C2%B007'45.4%22E/@22.8034863,86.1266998,17z/data=!3m1!4b1!4m4!3m3!8m2!3d22.8034863!4d86.1292747?hl=en&entry=ttu&g_ep=EgoyMDI2MDYwMS4wIKXMDSoASAFQAw%3D%3D",
  googleMapsEmbed:
    "https://maps.google.com/maps?q=22.8035,86.1292747&z=15&output=embed",
  social: {
    facebook: "https://facebook.com/shankarmedical",
    instagram: "https://instagram.com/shankarmedical",
    twitter: "https://twitter.com/shankarmedical",
    youtube: "https://youtube.com/shankarmedical",
  },
};

export const stats = [
  // { label: "Years Experience", value: 15, suffix: "+" },
  { label: "Happy Customers", value: 5000, suffix: "+" },
  { label: "Medicines Available", value: 1000, suffix: "+" },
  { label: "Genuine Products", value: 100, suffix: "%" },
];

export const timings = [
  { day: "Monday", open: "07:00", close: "22:30", isClosed: false },
  { day: "Tuesday", open: "07:00", close: "22:30", isClosed: false },
  { day: "Wednesday", open: "07:00", close: "22:30", isClosed: false },
  { day: "Thursday", open: "07:00", close: "22:30", isClosed: false },
  { day: "Friday", open: "07:00", close: "22:30", isClosed: false },
  { day: "Saturday", open: "07:00", close: "22:30", isClosed: false },
  { day: "Sunday", open: "07:00", close: "22:30", isClosed: false  },
];

export const doctors = [
  {
    id: 1,
    name: "Dr. G. N. Singh",
    initials: "GNS",
    color: "#0077B6",
    specialization: "General Physician & Multi-Specialist",
    qualifications: [
      { degree: "M.B.B.S., R.U", note: "" },
      { degree: "DIP. Geriatric Medicine", note: "Rajasthan" },
      { degree: "DIP. Diabetology", note: "Hyderabad" },
      { degree: "MNCGP", note: "Chennai" },
      { degree: "ILO Trained Physician", note: "New Delhi" },
    ],
    experience: 20,
    consultationDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    consultationTime: { start: "19:00", end: "21:00" },
    // consultationTime2: { start: "17:00", end: "20:00" },
    fee: "₹400",
    expertise: [
      "Geriatric Medicine",
      "Diabetology",
      "General Medicine",
      "Preventive Healthcare",
      "Occupational Health",
      "Chronic Disease Management",
    ],
    bio: "A highly qualified and experienced physician with specialized training in Geriatric Medicine, Diabetology, and Occupational Health from premier institutions across India. Dedicated to providing comprehensive, compassionate care to patients of all ages.",
  },
];

export const services = [
  {
    id: 1,
    icon: "MdLocalPharmacy",
    title: "Prescription Medicines",
    description:
      "All branded and generic prescription medicines available with verified authenticity.",
    color: "#0077B6",
  },
  {
    id: 2,
    icon: "MdMedicalServices",
    title: "OTC Medicines",
    description:
      "Wide range of over-the-counter medicines for everyday health needs.",
    color: "#00B4D8",
  },
  {
    id: 3,
    icon: "MdPersonalVideo",
    title: "Doctor Consultation",
    description:
      "Qualified doctors available on-site for expert medical consultation.",
    color: "#2DC653",
  },
  {
    id: 4,
    icon: "MdHealthAndSafety",
    title: "Health Checkups",
    description:
      "Basic health screening including BP, blood sugar, and BMI monitoring.",
    color: "#F59E0B",
  },
  {
    id: 5,
    icon: "MdChildFriendly",
    title: "Baby Care Products",
    description:
      "Complete range of baby care, nutrition, and pediatric health products.",
    color: "#0077B6",
  },
  {
    id: 6,
    icon: "MdBiotech",
    title: "Surgical Supplies",
    description:
      "Quality surgical instruments, dressings, and medical equipment.",
    color: "#00B4D8",
  },
  {
    id: 7,
    icon: "MdStar",
    title: "Generic Medicines",
    description:
      "Affordable generic alternatives with same efficacy at lower cost.",
    color: "#2DC653",
  },
  {
    id: 8,
    icon: "MdDeliveryDining",
    title: "Home Delivery",
    description:
      "Convenient home delivery for medicines and health products nearby.",
    color: "#F59E0B",
  },
];

export const trustPoints = [
  {
    icon: "MdVerified",
    title: "Licensed Medical Store",
    description: "Officially licensed and registered with state drug authority.",
    color: "#0077B6",
  },
  {
    icon: "MdSecurity",
    title: "Genuine Medicines",
    description: "100% authentic medicines sourced directly from authorized distributors.",
    color: "#2DC653",
  },
  {
    icon: "MdSchool",
    title: "Certified Pharmacists",
    description: "Qualified and experienced pharmacists to guide your medication.",
    color: "#00B4D8",
  },
  {
    icon: "MdFavorite",
    title: "Trusted by Families",
    description: "Thousands of families have trusted us for over 15 years.",
    color: "#F59E0B",
  },
  // {
  //   icon: "MdAccessTime",
  //   title: "15+ Years Experience",
  //   description: "Established in 2009 with a proven track record of excellence.",
  //   color: "#0077B6",
  // },
  // {
  //   icon: "MdSupportAgent",
  //   title: "Customer First Service",
  //   description: "Every customer receives personalized, compassionate care.",
  //   color: "#2DC653",
  // },
];

export const testimonials = [
  {
    id: 1,
    name: "Amit Sharma",
    role: "Regular Customer",
    rating: 5,
    review:
      "Best medical store in the area! The staff is incredibly helpful and always guides me to the right medicine. Been a customer for 10 years now.",
    initials: "AS",
    color: "#0077B6",
  },
  {
    id: 2,
    name: "Priya Mehta",
    role: "Mother of Two",
    rating: 5,
    review:
      "Friendly staff and always genuine medicines. The doctor consultation service is excellent — saved us multiple trips to the hospital!",
    initials: "PM",
    color: "#00B4D8",
  },
  {
    id: 3,
    name: "Ravi Kumar",
    role: "Senior Citizen",
    rating: 5,
    review:
      "Outstanding service! They remember my regular medicines and call me when they're back in stock. This is what true customer care looks like.",
    initials: "RK",
    color: "#2DC653",
  },
  {
    id: 4,
    name: "Sneha Patil",
    role: "Healthcare Professional",
    rating: 5,
    review:
      "As a nurse, I value authenticity above everything. Shankar Medical never disappoints — always genuine products at fair prices.",
    initials: "SP",
    color: "#F59E0B",
  },
  {
    id: 5,
    name: "Deepak Joshi",
    role: "Local Resident",
    rating: 5,
    review:
      "The home delivery service is a lifesaver! Quick, reliable, and always on time. Highly recommend to everyone in the area.",
    initials: "DJ",
    color: "#0077B6",
  },
];
