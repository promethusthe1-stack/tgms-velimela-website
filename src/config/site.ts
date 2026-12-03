/**
 * Single source of truth for school identity and public contact details.
 *
 * The school has supplied its name, village, district, principal, phone and
 * email. Copy, admissions, staff lists, statistics and photographs still
 * require verification and approval before launch.
 */
export const siteConfig = {
  name: "Telangana Model School & Junior College",
  shortName: "TGMS Velimela",
  location: "Velimela, Sangareddy District, Telangana",
  headerAddress:
    "Velimela (Vill), Ramachandrapuram (Mdl), Sangareddy, Telangana-502300",
  established: "June 2013",
  board: "State Board, Telangana (SSC and Intermediate)",
  management:
    "Telangana Model Schools, Department of School Education",
  academicYear: "2026–2027",
  schoolHours: "9:00 am to 4:15 pm",
  workingDays: "Monday to Saturday (second Saturdays and holidays excepted)",
  tagline: "Shaping bright minds, building brighter futures.",
  description:
    "A government model school and junior college serving students from Class VI to Intermediate.",
  principal: {
    name: "Mari Padma Latha",
    qualification: "B.Sc, M.A., B.Ed.",
  },
  contact: {
    address:
      "Velimela (Vill), Ramachandrapuram (Mdl), Sangareddy, Telangana-502300",
    phone: "9247667614",
    email: "tgms.rcpuram.mdk@gmail.com",
    officeHours: "9:00 am to 4:15 pm",
    whatsapp: null,
  },
  codes: {
    udise: "UDISE 36162600108",
    collegeCode: "College Code 49032",
  },
  government: {
    department: "School Education Department",
    state: "Government of Telangana",
  },
  admissions: {
    portalName: "Telangana Model Schools · Online Admissions",
    portalUrl: "https://telanganams.cgg.gov.in/TGMSWEB20/#/",
  },
  links: {
    telangana: "https://www.telangana.gov.in/",
    india: "https://www.india.gov.in/",
    schoolEducation: "https://schooledu.telangana.gov.in/",
    maps: "https://maps.app.goo.gl/Q4Bnrgd3vsueXrnC7",
  },
  seo: {
    titleTemplate: "%s | TGMS Velimela",
    defaultTitle: "Telangana Model School & Junior College, Velimela",
    defaultDescription:
      "Telangana Model School & Junior College, Velimela, Sangareddy District. A government model school and junior college shaping bright minds and building brighter futures.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
