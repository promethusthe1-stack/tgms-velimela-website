/**
 * Placeholder content for the public site.
 *
 * Nothing in this file should be treated as verified school information.
 * Copy, names, dates, files and statistics must be replaced through the CMS
 * once the school supplies and approves them.
 */

import { siteConfig } from "@/config/site";

export type NoticeType =
  | "admissions"
  | "examination"
  | "general"
  | "event"
  | "holiday"
  | "urgent";

export type PlaceholderNotice = {
  slug: string;
  label: string;
  type: NoticeType;
  title: string;
  summary: string;
  dateLabel: string;
  pinned?: boolean;
  body: string[];
};

export const placeholderNotices: PlaceholderNotice[] = [
  {
    slug: "admission-notification-coming-year",
    label: "Admissions",
    type: "admissions",
    title: "Admission notification for the coming academic year",
    summary:
      "The official admission notification, eligibility rules and application window will be published here after verification.",
    dateLabel: "Date to be announced",
    pinned: true,
    body: [
      "This is a placeholder notice. It shows how an official admission notification will appear on the school website.",
      "The final notice will state the classes open for admission, eligibility conditions, the application window, the documents required and the official application route. None of those details have been verified yet.",
      "Families should not rely on this preview. Until the school publishes a dated notification, please contact the school office for confirmed information.",
    ],
  },
  {
    slug: "examination-schedule-guidance",
    label: "Examination",
    type: "examination",
    title: "Examination schedule and hall ticket guidance",
    summary:
      "Examination dates, hall ticket instructions and reporting times will be listed once the school confirms the schedule.",
    dateLabel: "Updates to be supplied",
    body: [
      "This placeholder shows where examination schedules and hall ticket instructions will be published.",
      "The verified notice will include the examination dates, reporting time, permitted materials and the process for collecting or downloading hall tickets.",
      "No examination dates shown on this preview should be treated as final. Please wait for an official circular from the school.",
    ],
  },
  {
    slug: "school-circulars-for-parents",
    label: "General",
    type: "general",
    title: "School circulars and important updates for parents",
    summary:
      "Routine circulars, holiday information and parent updates will be collected in this section.",
    dateLabel: "Date to be announced",
    body: [
      "This is a placeholder for routine school circulars and parent updates.",
      "Final circulars will be dated, attributed to the school office and, where useful, accompanied by a downloadable PDF.",
      "Parents should treat only dated and officially published circulars as final.",
    ],
  },
  {
    slug: "annual-day-celebration",
    label: "Event",
    type: "event",
    title: "Annual day celebration",
    summary:
      "The date, venue and programme for the annual day will be announced once the school calendar is confirmed.",
    dateLabel: "Date to be confirmed",
    body: [
      "This placeholder describes an annual day celebration so the notice layout can be reviewed.",
      "The confirmed notice will include the date, start time, venue, dress code and guest arrangements.",
      "No event details on this preview are final.",
    ],
  },
];

export type PlaceholderEvent = {
  slug: string;
  title: string;
  summary: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  status: "Tentative" | "Confirmed";
  body: string[];
};

export const placeholderEvents: PlaceholderEvent[] = [
  {
    slug: "parent-teacher-meeting",
    title: "Parent–teacher meeting",
    summary:
      "A structured conversation about each child’s progress, attendance and wellbeing.",
    dateLabel: "Date to be announced",
    timeLabel: "Time to be confirmed",
    venue: "Venue to be confirmed",
    status: "Tentative",
    body: [
      "This is a placeholder event. It shows how a parent–teacher meeting will be presented on the website.",
      "The confirmed listing will include the date, time, venue, class-wise schedule and any preparation requested from parents.",
      "Please wait for an official circular before making travel arrangements.",
    ],
  },
  {
    slug: "science-exhibition",
    title: "Science exhibition",
    summary:
      "Student projects, experiments and demonstrations from across the school.",
    dateLabel: "Date to be announced",
    timeLabel: "Time to be confirmed",
    venue: "School campus — venue to be confirmed",
    status: "Tentative",
    body: [
      "This placeholder describes a science exhibition so the events layout can be reviewed.",
      "The confirmed listing will include participating classes, project categories, visitor timings and any safety instructions.",
      "No dates shown here are final.",
    ],
  },
  {
    slug: "annual-day-celebration-event",
    title: "Annual day celebration",
    summary:
      "Music, dance, theatre and student achievements presented to families and guests.",
    dateLabel: "Date to be confirmed",
    timeLabel: "Time to be confirmed",
    venue: "Venue to be confirmed",
    status: "Tentative",
    body: [
      "This placeholder describes the annual day celebration.",
      "The confirmed listing will include the programme, participant instructions, guest arrangements and photography consent rules.",
      "No event details on this preview are final.",
    ],
  },
];

export type GalleryTone =
  | "campus"
  | "terracotta"
  | "green"
  | "gold"
  | "blue"
  | "violet"
  | "teal";

export type PlaceholderAlbum = {
  slug: string;
  title: string;
  description: string;
  tone: GalleryTone;
  expectedImages: number;
};

export const placeholderAlbums: PlaceholderAlbum[] = [
  {
    slug: "campus-and-learning-spaces",
    title: "Campus and learning spaces",
    description:
      "Classrooms, library, laboratories and the everyday spaces students use.",
    tone: "campus",
    expectedImages: 8,
  },
  {
    slug: "sports-and-physical-education",
    title: "Sports and physical education",
    description:
      "Games, athletics, yoga and outdoor activity across the school year.",
    tone: "green",
    expectedImages: 6,
  },
  {
    slug: "art-and-culture",
    title: "Art and culture",
    description:
      "Music, dance, drawing and cultural celebrations from the school calendar.",
    tone: "terracotta",
    expectedImages: 6,
  },
  {
    slug: "science-and-innovation",
    title: "Science and innovation",
    description:
      "Laboratory work, science exhibitions and student-led demonstrations.",
    tone: "violet",
    expectedImages: 6,
  },
  {
    slug: "classrooms-and-libraries",
    title: "Classrooms and libraries",
    description:
      "Reading, group work and the resources that support classroom learning.",
    tone: "blue",
    expectedImages: 6,
  },
  {
    slug: "school-events",
    title: "School events",
    description:
      "Assemblies, guest visits and celebrations attended by students and families.",
    tone: "gold",
    expectedImages: 8,
  },
];

export const previewStats = [
  { value: "—", label: "Students", note: "Verified count pending" },
  { value: "—", label: "Teachers", note: "Verified count pending" },
  { value: "VI–XII", label: "Classes", note: "School and intermediate" },
  { value: "4", label: "Intermediate groups", note: "MPC, BiPC, CEC and ACE" },
];

export const values = [
  "Trust",
  "Civic Sense",
  "Integrity",
  "Environmental Awareness",
  "Accountability",
  "Creativity & Appreciation",
];

export const academicPathways = [
  {
    level: "Secondary school",
    classes: "Classes VI to X",
    description:
      "State syllabus in English medium, with 500 seats across Classes VI to X and formative and summative assessment through the year.",
    groups: ["Core subjects", "Languages", "Co-curricular learning"],
  },
  {
    level: "Intermediate",
    classes: "First and second year",
    description:
      "Junior college pathways for MPC, BiPC, CEC and ACE groups, with 40 seats in each group for the current academic year.",
    groups: ["MPC", "BiPC", "CEC", "ACE"],
  },
];

export const offeredSubjects = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Botany",
  "Zoology",
  "Political Science",
  "Commerce",
  "Economics",
  "Accountancy",
  "Social Studies",
  "General Studies",
  "Telugu",
  "Hindi",
  "English",
];

export const vocationalCourses = ["IT/ITES", "Beauty & Wellness"];

export const courseOfferings = [
  {
    course: "Secondary school",
    classes: "Classes VI to X",
    medium: "English",
    seats: "500 (VI–X)",
  },
  {
    course: "Intermediate — MPC",
    classes: "First and second year",
    medium: "English",
    seats: "40",
  },
  {
    course: "Intermediate — BiPC",
    classes: "First and second year",
    medium: "English",
    seats: "40",
  },
  {
    course: "Intermediate — CEC",
    classes: "First and second year",
    medium: "English",
    seats: "40",
  },
  {
    course: "Intermediate — ACE",
    classes: "First and second year",
    medium: "English",
    seats: "40",
  },
  {
    course: "Vocational — IT/ITES",
    classes: "To be confirmed",
    medium: "English",
    seats: "No fixed intake",
  },
  {
    course: "Vocational — Beauty & Wellness",
    classes: "To be confirmed",
    medium: "English",
    seats: "No fixed intake",
  },
];

export const intermediateGroups = [
  {
    code: "MPC",
    subjects: "Mathematics, Physics and Chemistry",
    note: "40 seats for the current academic year.",
  },
  {
    code: "BiPC",
    subjects: "Biology, Physics and Chemistry",
    note: "40 seats for the current academic year.",
  },
  {
    code: "CEC",
    subjects: "Civics, Economics and Commerce",
    note: "40 seats for the current academic year.",
  },
  {
    code: "ACE",
    subjects: "Accounts, Commerce and Economics",
    note: "40 seats for the current academic year.",
  },
];

export const academicSupport = [
  {
    title: "Assessment",
    description:
      "Formative and summative assessments are scheduled as per the academic planner.",
    icon: "classroom",
  },
  {
    title: "Languages",
    description:
      "English medium instruction, with language options depending on the verified curriculum and staff availability.",
    icon: "library",
  },
  {
    title: "Co-curricular learning",
    description:
      "Sports, arts, yoga and awareness programmes sit alongside classroom teaching.",
    icon: "sports",
  },
];

export const schoolProfileFacts = [
  ["Established", siteConfig.established],
  ["Classes", "VI to XII · 500 seats in VI–X"],
  ["Medium", "English"],
  ["Intermediate groups", "MPC · BiPC · CEC · ACE · 40 seats each"],
  ["Board", siteConfig.board],
  ["Management", siteConfig.management],
  ["UDISE", "36162600108"],
  ["College Code", "49032"],
  ["Academic year", siteConfig.academicYear],
  ["School hours", siteConfig.schoolHours],
  ["Working days", siteConfig.workingDays],
];

export const schoolStory = [
  "Our school serves students from Velimela and surrounding areas, offering education from Class VI to Senior Intermediate.",
  "We follow the State Syllabus in English Medium. Welcome to our school.",
];

export const missionStatement =
  "The aim of our school is to teach students to work hard. In simple terms, the aim of our school is to educate students and help them become responsible, knowledgeable and successful individuals. We prepare students to develop communication and social skills, and we work with parents, teachers and the community for the overall development of children.";

export const visionStatement =
  "Our school provides quality education, builds confidence and nurtures every child's innate talents and abilities, and prepares them to become global citizens of the world.";

const facilitiesBase = [
  {
    title: "Classrooms",
    description: "Learning spaces for every class, with boards and display areas.",
    icon: "classroom",
  },
  {
    title: "Science laboratories",
    description: "Practical learning spaces for physics, chemistry and biology.",
    icon: "flask",
  },
  {
    title: "Library",
    description: "Reference books, reading material and quiet study space.",
    icon: "library",
  },
  {
    title: "Computer lab",
    description: "Digital literacy and practical computer sessions.",
    icon: "computer",
  },
  {
    title: "Playground",
    description: "Outdoor space for sport, games and physical education.",
    icon: "sports",
  },
  {
    title: "Safe campus",
    description: "Drinking water, sanitation and accessible entry points.",
    icon: "shield",
  },
];

export const facilities = facilitiesBase;

export const activityCategories = [
  {
    title: "Games and sports",
    description: "Outdoor and indoor games, physical education and school teams.",
    icon: "sports",
    tone: "terracotta",
  },
  {
    title: "Yoga and health",
    description: "Daily practice supporting focus, wellbeing and fitness.",
    icon: "yoga",
    tone: "green",
  },
  {
    title: "Art and culture",
    description: "Music, dance, drawing and cultural celebrations.",
    icon: "art",
    tone: "gold",
  },
  {
    title: "Parent teacher meetings",
    description: "Regular conversations about each child’s progress and wellbeing.",
    icon: "people",
    tone: "blue",
  },
  {
    title: "Science and innovation",
    description: "Experiments, science fairs, workshops and computer skills.",
    icon: "science",
    tone: "violet",
  },
  {
    title: "Awareness programmes",
    description: "Sessions on safety, wellbeing and responsible citizenship.",
    icon: "awareness",
    tone: "teal",
  },
];

export const admissionSteps = [
  {
    step: "01",
    title: "Read the official notification",
    description:
      "The school will publish a dated admission notification with eligibility, classes and the application window.",
  },
  {
    step: "02",
    title: "Check eligibility and documents",
    description:
      "Confirm the age, class and residency requirements, then prepare the documents listed in the notification.",
  },
  {
    step: "03",
    title: "Submit the application",
    description:
      "Apply on the official Telangana Model Schools (CGG) portal, using the notification and deadlines published there.",
  },
  {
    step: "04",
    title: "Attend verification",
    description:
      "The school will publish the verification dates and reporting instructions for shortlisted applicants.",
  },
  {
    step: "05",
    title: "Complete admission",
    description:
      "Fees, timelines and onboarding instructions will be issued directly by the school office.",
  },
];

export const admissionDocuments = [
  "Completed application form (as specified in the official notification)",
  "Birth certificate or proof of date of birth",
  "Previous school records or transfer certificate, where applicable",
  "Recent passport-size photographs",
  "Proof of address, as required by the notification",
  "Any category or eligibility certificates named by the school",
];

export const admissionKeyDates = [
  { label: "Notification", value: "To be announced" },
  { label: "Application window", value: "To be announced" },
  { label: "Verification", value: "To be announced" },
  { label: "Classes begin", value: "To be confirmed" },
];

export const onlineAdmissionSteps = [
  {
    step: "01",
    title: "TGMSCET",
    description:
      "Check the current official notification for entrance-test eligibility and dates.",
  },
  {
    step: "02",
    title: "Merit & Reservation",
    description:
      "Selection follows the current government admission and reservation rules.",
  },
  {
    step: "03",
    title: "Document Verification",
    description:
      "The school office confirms the documents required after selection.",
  },
];

export const admissionFaqs = [
  {
    question: "Which classes are open for admission?",
    answer:
      "The school admits students to Classes VI to X, with 500 seats across these classes, and to Intermediate first year in the MPC, BiPC, CEC and ACE groups, with 40 seats in each intermediate group. Check the current official notification for the classes open in a given year and confirm eligibility with the school office.",
  },
  {
    question: "Is there an online application form?",
    answer:
      "Yes. Applications for Telangana Model Schools are submitted on the official CGG portal. Use the “Apply on Official CGG Portal” link on this page, and check the latest notification and deadlines before applying.",
  },
  {
    question: "What documents should we prepare?",
    answer:
      "Prepare the documents in the checklist above, but submit originals only when the official notification or the school office asks for them.",
  },
  {
    question: "Who can we contact for help?",
    answer:
      "Call or email the school office using the phone number and email address published on this page. The office can confirm which documents and steps apply to your application.",
  },
];

export const facultyTeams = [
  {
    title: "School leadership",
    description:
      "The principal’s profile, message and qualifications will be published once supplied and approved by the school.",
    icon: "staff",
    placeholderRole: "Principal",
  },
  {
    title: "Teaching faculty",
    description:
      "Subject teachers, class teachers and academic support staff will be listed with verified names, subjects and qualifications.",
    icon: "academics",
    placeholderRole: "Teaching staff",
  },
  {
    title: "Non-teaching staff",
    description:
      "Administrative, library, laboratory and support roles will be published only where the school approves the details.",
    icon: "people",
    placeholderRole: "Support staff",
  },
];

export const downloadCategories = [
  {
    title: "Admissions",
    description:
      "Application forms, prospectus and admission notifications once approved.",
    icon: "admissions",
  },
  {
    title: "Examination",
    description:
      "Timetables, hall ticket instructions and examination guidelines.",
    icon: "notices",
  },
  {
    title: "Circulars",
    description:
      "Dated school circulars and parent communications.",
    icon: "notices",
  },
  {
    title: "Curriculum",
    description:
      "Syllabus documents and subject guidelines supplied by the school.",
    icon: "academics",
  },
  {
    title: "Forms",
    description:
      "Official request forms and school office documents.",
    icon: "gallery",
  },
];

export const contactRoutes = [
  {
    title: "Admissions",
    description:
      "Questions about eligibility, documents, seats and the application process.",
    action: "See admissions information",
    href: "/admissions",
  },
  {
    title: "Existing students",
    description:
      "Attendance, certificates, examinations and day-to-day class matters.",
    action: "Read the notices",
    href: "/notices",
  },
  {
    title: "General enquiries",
    description:
      "Visitors, official correspondence and anything not covered above.",
    action: "Use the enquiry form",
    href: "/contact#enquiry",
  },
];

export const schoolWelcome = {
  headline: "Shaping Bright Minds, Building Brighter Futures",
  paragraphs: [
    "Every child has the potential to achieve something extraordinary. At our school, we nurture that potential through quality education, creative thinking, discipline and strong moral values.",
    "We strive to create an environment where students are encouraged to explore, ask questions, discover their talents and grow into confident, responsible individuals prepared for the opportunities of tomorrow.",
  ],
};

export const principalMessageHeading = "From the Principal’s Desk";

export const principalMessageParagraphs = [
  "Education is not just about academic achievements; it is about shaping character, developing confidence and inspiring a lifelong passion for learning.",
  "Our commitment is to guide every student with care, encourage excellence and provide the foundation they need to succeed in life.",
];

export const principalMessage = principalMessageParagraphs.join(" ");

export const schoolIntroduction =
  "A government model school and junior college serving students from Velimela and surrounding areas, from Class VI to Senior Intermediate, following the State Syllabus in English Medium.";
