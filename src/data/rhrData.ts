export type PageRoute = 'home' | 'location';

export type DivisionId = 'truck-repair' | 'precision-cnc' | 'hydraulics' | 'emergency';

export const COMPANY = {
  legalName: 'RHR ENGINEERING PTY LTD',
  brandShort: 'RHR ENGINEERING',
  brandSub: 'TRUCK & TRAILER • MILNERTON',
  tagline: 'TRUCK & TRAILER REPAIRS • PRECISION ENGINEERING',
  locationBanner: 'MILNERTON, CAPE TOWN // RHR ENGINEERING PTY LTD',
  phoneDisplay: '+27 21 612 0939',
  phoneHref: 'tel:+27216120939',
  addressShort: '13 Longclaw Dr, Milnerton',
  addressRegion: 'Cape Town, 7441 • South Africa',
  addressFull: '13 Longclaw Dr, Milnerton, Cape Town, 7441',
  corridorNote: 'Montague Gardens / Milnerton industrial corridor • Truck & trailer bay access',
  hoursShort: 'MON–THU 7:00–16:30 • FRI 7:00–15:00',
  hoursMonThu: 'MON–THU: 7:00 AM – 4:30 PM',
  hoursFri: 'FRI: 7:00 AM – 3:00 PM',
} as const;

export const IMAGES = {
  heroMachinery: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBe0N8Qrly2JAPv8V3fIhkYHMKF2pTSYHpaGyTizjjzblvaBaSD9ZiT5Tv0q6WhkIN-_fNUmem6IkNRq2U5G8-gM9RhkEeM0Aik0qfQMuNYbLkh3F9JC6-pry3iHFni2jao3wG3bCI_DP9Jygm82NrAIxFgfuW9z0ZlrZzwsZmjNBjQFWQZwVvGPerpiss0ZvZulVcaf8cbwyOG8pns9fqkb09JGmCAm4L6lCL1qGu9EaTdEdpYhk7Y',
    alt: 'Heavy-duty 5-axis CNC gantry mill on the RHR Engineering shop floor',
    fallbackTitle: '5-Axis CNC Gantry Mill',
    fallbackMeta: '65,000 SQ FT SHOP FLOOR // MILNERTON',
  },
  truckRepair: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCmckc_D5Pt2FmjkrfIRGEGtE0XKUU-8xaut7ws6-PZwxy2V1350sM5doucoR08RlYqWc3e-38IrJ9gHOBymAAcDSMSzzJ8gtCFOuEZ0hPlq92Zl_0lz3rrtQ0ZVqYWgi70aW-Fsygm-hyM_DtSL9SzIjjrmOhRtVxx5mv6tKYgf6FmZ5SJ_bcsGT9BFKGFmhWba9mulQEPm9ckJ3nSuAB26DYGRoXQXZk_w7eHgD5OCs8CuNaW62H1PeBZb3WSFg',
    alt: 'Commercial semi-truck in heavy-duty diesel repair bay',
    fallbackTitle: 'Heavy-Duty Truck & Trailer Bay',
    fallbackMeta: '18 FT CLEARANCE // CUMMINS · CAT · DETROIT',
  },
  precisionCnc: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBgz7MkoaX1qEHnrUKIGeihL1h39rTAwSqv6yNq-DO-mmjXmuuV0SBdw_3BaeyLTe33I96-tcXR0p_VH4b985GmDlJzsEY6ivVKsi0yXWjffJDeIA7pF8Wi5a7hRKFIF_S7rCzXNOUpI3gGOEB9pcyoncst7faIkfZky7IFA71IENWQ35eBUZLwnLTYfUuypWwiCE9KNdD30xupr79ncMOcughMORINE-2dfls3PitrlM7Fo_2uDOrGFX-HEidaWkE',
    alt: '5-axis CNC milling spindle machining billet steel gear',
    fallbackTitle: 'Precision CNC Spindle',
    fallbackMeta: '±0.0005 IN REPEATABILITY // 4140 CHROMOLY',
  },
  teamHeritage: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrB-7x3462O9_VAZmsDTI03idjPgCbs6HWWvsc5E0SksrFneCuRNQlVTc3Z-MfrS-E9stOs1LMaPdtzV6uKMzel2FaqRXUXOK0DQqrPDUYD2flq5rx2P2CfHxaEwx2g9pMvTkNz2dYnmxs3_d5KeBnbzyCjPeDeZh_0kaO_tlsvLvi0XpvhVq04fo_EnYJwp7I6Jvg4LhWJd4tQR46QsTLn-nNCrEM6ojHWVoEqdulhznwLJzUoE-8gl-i07PiKlE2zJ',
    alt: 'RHR Engineering machinists inspecting a machined steel turbine shaft',
    fallbackTitle: 'Workshop Floor Inspection',
    fallbackMeta: '13 LONGCLAW DR // ESTABLISHED WORKSHOP',
  },
  milnertonMap: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrC-qcDLpWAMsakUFnTFRnHK5raFRL11i_wPuDmmObKGvvMTmBH20W8PaQGALCJw7MMTlefchqaeOU5WZsN4vEaK_nZyEgYoI5GYd30RIVh4rhcnDi887Bgg_-dnRLckVVH5VZhQ0KPL4ld4rj1aEkVi0MB5p6Gisw52JNHSd4cFHg_YEuq6spIUFTIozibsBSbCwSReXFF2ZMfUt9i87G9sc0ISRCetnm6SCQ2nF8tXpI4VYCUleWoTJNPHEG8IcmE',
    alt: 'Road access map to RHR Engineering PTY LTD at 13 Longclaw Dr, Milnerton, Cape Town',
    fallbackTitle: 'Milnerton Industrial Approach Map',
    fallbackMeta: 'N7 / BOSMANSDAM RD → MONTAGUE DR → 13 LONGCLAW DR',
  },
} as const;

export const HERO_METRICS = [
  { label: 'YEARS IN OPERATION', value: '38+ YRS', tone: 'default' as const },
  { label: 'MACHINING TOLERANCE', value: '±0.0005"', tone: 'primary' as const },
  { label: 'HEAVY TRUCK BAYS', value: '18 BAYS', tone: 'default' as const },
  { label: 'DISPATCH RESPONSE', value: '24 / 7', tone: 'secondary' as const },
];

export const SPEC_MATRIX = [
  {
    kicker: 'CNC MILLING & BORING',
    title: '5-Axis Gantry & VMC',
    rows: [
      { label: 'X / Y / Z Travel', value: '120" × 60" × 40"' },
      { label: 'Positioning', value: '±0.0005"' },
      { label: 'CMM Inspection', value: 'Zeiss Contura' },
    ],
  },
  {
    kicker: 'HEAVY TURNING',
    title: 'Large-Bore CNC Lathes',
    rows: [
      { label: 'Max Turning Dia.', value: '48.0 IN' },
      { label: 'Center Distance', value: '160.0 IN' },
      { label: 'Spindle Bore', value: '12.5 IN' },
    ],
  },
  {
    kicker: 'FLEET & RIGGING',
    title: 'Truck & Crane Bays',
    rows: [
      { label: 'Overhead Cranes', value: '2 × 20-Ton / 40-Ton' },
      { label: 'Drive-Through Bays', value: '18 Bays (90 ft)' },
      { label: 'Dyno Load Test', value: 'Up to 1,200 HP' },
    ],
  },
];

export const LEADERSHIP_TEAM = [
  {
    role: 'FOUNDER & CHIEF MACHINIST',
    exp: '38 YRS EXP',
    name: 'Robert H. Reynolds',
    bio: 'Tool & die journeyman overseeing custom heavy-shaft fabrication, metallurgical failure analysis, and capital equipment tooling.',
  },
  {
    role: 'DIRECTOR OF FLEET OPERATIONS',
    exp: '22 YRS EXP',
    name: 'Marcus Vance',
    bio: 'ASE Master Heavy-Duty Truck Technician managing our 18-bay diesel repair floor, fleet PM contracts, and 24/7 emergency dispatch.',
  },
  {
    role: 'LEAD CNC & QA ENGINEER',
    exp: '16 YRS EXP',
    name: 'Elena Rostova',
    bio: 'Mechanical engineer directing 5-axis CAM programming, ISO 9001:2015 quality audits, and CMM dimensional certification.',
  },
];

export const DIVISION_OPTIONS: { value: DivisionId; label: string }[] = [
  { value: 'truck-repair', label: 'Heavy Truck & Trailer Repair' },
  { value: 'precision-cnc', label: 'Precision CNC Manufacturing / RFQ' },
  { value: 'hydraulics', label: 'Hydraulic & Structural Welding' },
  { value: 'emergency', label: 'Mobile Field & Breakdown Service' },
];
