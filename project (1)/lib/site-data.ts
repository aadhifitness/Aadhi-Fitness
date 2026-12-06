export type PageName = 'home' | 'about' | 'classes' | 'trainers' | 'membership' | 'gallery' | 'contact'

export interface ProgramItem {
  slug: string
  title: string
  category: string
  tagline: string
  description: string
  image: string
  duration: string
  level: string
  intensity: string
  idealFor: string
  highlights: string[]
  sessionFlow: { phase: string; detail: string }[]
}

export interface PlanItem {
  name: string
  price: string
  tag: string
  summary: string
  features: string[]
  featured?: boolean
  matrix: {
    gymAccess: string
    orientation: string
    groupClasses: string
    progressMonitoring: string
    personalCoaching: string
  }
}

export interface TrainerDiscipline {
  role: string
  badge: string
  image: string
  summary: string
  focusAreas: string[]
}

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Classes', href: '/classes' },
  { label: 'Trainers', href: '/trainers' },
  { label: 'Membership', href: '/membership' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
] as const

export const pageHeroMeta: Record<PageName, { eyebrow: string; title: string; emphasis?: string; subtitle: string; image: string }> = {
  home: {
    eyebrow: 'MADURAI · IYER BUNGALOW · UNISEX FITNESS CENTRE',
    title: 'Stronger',
    emphasis: 'Together',
    subtitle:
      'Precision-built training with imported Japanese-technology equipment, structured progress monitoring, and supportive coaching led by Master Babuji.',
    image: 'photo-1583454110551-21f2fa2afe61',
  },
  about: {
    eyebrow: 'OUR STORY & INFRASTRUCTURE',
    title: 'Built Around',
    emphasis: 'Consistency',
    subtitle: 'A clean, welcoming unisex environment in Iyer Bungalow designed to make lasting strength feel approachable.',
    image: 'photo-1534438327276-14e5300c3a48',
  },
  classes: {
    eyebrow: 'COACHED DISCIPLINES',
    title: 'Classes &',
    emphasis: 'Training',
    subtitle: 'Train with purpose across strength, conditioning, mobility, and guided one-to-one sessions.',
    image: 'photo-1517836357463-d25dfeac3438',
  },
  trainers: {
    eyebrow: 'LEADERSHIP & COACHING',
    title: 'Guided by',
    emphasis: 'Expertise',
    subtitle: 'Form-first coaching, sports rehabilitation insight, and continuous progress monitoring for every member.',
    image: 'photo-1571019613454-1cb2f99b2d8b',
  },
  membership: {
    eyebrow: 'MEMBERSHIP OPTIONS',
    title: 'Choose Your',
    emphasis: 'Momentum',
    subtitle: 'Clear membership paths tailored around how often you train and the level of coaching you want.',
    image: 'photo-1540497077202-7c8a3999166f',
  },
  gallery: {
    eyebrow: 'INSIDE AADHI FITNESS CLUB',
    title: 'Space &',
    emphasis: 'Atmosphere',
    subtitle: 'Step inside our bright training floor, Japanese-tech machine zones, and energetic group sessions.',
    image: 'photo-1534438327276-14e5300c3a48',
  },
  contact: {
    eyebrow: 'VISIT OR ENQUIRE',
    title: 'Start Your',
    emphasis: 'Trial',
    subtitle: 'Drop by Kannanenthal Main Road in Iyer Bungalow, call us directly, or send a quick message on WhatsApp.',
    image: 'photo-1571019613454-1cb2f99b2d8b',
  },
}

export const programs: ProgramItem[] = [
  {
    slug: 'strength-training',
    title: 'Strength Training',
    category: 'Strength',
    tagline: 'Progressive resistance on precision Japanese-tech machines and free weights.',
    description: 'Build muscular strength and confidence with thoughtful coaching, proper biomechanics, and progressive overload tailored to your level.',
    image: 'photo-1583454110551-21f2fa2afe61',
    duration: '45–60 min',
    level: 'All levels',
    intensity: 'Moderate to High',
    idealFor: 'Members building lean muscle, posture stability, and measurable weekly strength.',
    highlights: [
      'Smooth bio-mechanical resistance via imported Japanese-tech machines',
      'Form and joint alignment checks before increasing load',
      'Structured weekly split planning and progress tracking',
    ],
    sessionFlow: [
      { phase: '01 / Activation', detail: 'Joint-specific warm-up and posture priming for safe load bearing.' },
      { phase: '02 / Primary Lifts', detail: 'Coached compound and machine patterns matched to your progression.' },
      { phase: '03 / Accessory & Core', detail: 'Targeted stability work and recovery stretching.' },
    ],
  },
  {
    slug: 'cardio-fitness',
    title: 'Cardio & Fitness',
    category: 'Cardio',
    tagline: 'Elevate heart health, stamina, and daily energy without guesswork.',
    description: 'Improve endurance with structured aerobic and interval blocks designed to make consistent movement effortless.',
    image: 'photo-1534258936925-c58bed479fcb',
    duration: '40–50 min',
    level: 'All levels',
    intensity: 'Scalable Pace',
    idealFor: 'Members focused on fat loss, cardiovascular stamina, and active everyday energy.',
    highlights: [
      'Paced heart-rate zones tailored to beginners and seasoned athletes',
      'Low-impact and high-output equipment rotations',
      'Steady weekly stamina progression monitored by coaches',
    ],
    sessionFlow: [
      { phase: '01 / Ramp-Up', detail: 'Gradual heart-rate elevation and breathing rhythm control.' },
      { phase: '02 / Endurance Block', detail: 'Alternating steady-state and interval conditioning waves.' },
      { phase: '03 / Down-Regulation', detail: 'Guided recovery pace to bring heart rate down cleanly.' },
    ],
  },
  {
    slug: 'yoga-wellness',
    title: 'Yoga & Mobility',
    category: 'Yoga',
    tagline: 'Restore joint range, balance, and calm focus in a peaceful ambience.',
    description: 'Move, breathe, and unlock lasting flexibility through guided mobility flows that pair seamlessly with strength training.',
    image: 'photo-1506126613408-eca07ce68773',
    duration: '45–60 min',
    level: 'All levels',
    intensity: 'Restorative & Controlled',
    idealFor: 'Desk professionals, lifters improving squat/overhead depth, and recovery-focused members.',
    highlights: [
      'Calm, clean studio atmosphere built for mindful breathwork',
      'Hip, spine, and shoulder decompression sequences',
      'Supports sports rehabilitation and injury prevention',
    ],
    sessionFlow: [
      { phase: '01 / Breath & Centering', detail: 'Diaphragmatic breathing to settle nervous system tension.' },
      { phase: '02 / Controlled Flow', detail: 'Progressive joint articulation, balance, and deep stretch holds.' },
      { phase: '03 / Restoration', detail: 'Guided relaxation to leave the floor feeling light and mobile.' },
    ],
  },
  {
    slug: 'crossfit',
    title: 'CrossFit & Conditioning',
    category: 'HIIT',
    tagline: 'High-energy functional circuits scaled responsibly to every fitness base.',
    description: 'A coached blend of functional strength and athletic conditioning, with clear scaling options for every movement.',
    image: 'photo-1517836357463-d25dfeac3438',
    duration: '35–45 min',
    level: 'All levels',
    intensity: 'High Output (Scalable)',
    idealFor: 'Members who thrive on variety, metabolic conditioning, and athletic teamwork.',
    highlights: [
      'Every station has beginner, intermediate, and advanced variations',
      'Short, high-efficiency formats ideal for busy schedules',
      'Close form supervision under high fatigue',
    ],
    sessionFlow: [
      { phase: '01 / Dynamic Prep', detail: 'Movement rehearsal and explosive warm-up drills.' },
      { phase: '02 / Conditioning Circuit', detail: 'Coached timed intervals combining functional lifts and cardio.' },
      { phase: '03 / Mobility Reset', detail: 'Targeted cooldown to aid muscle recovery.' },
    ],
  },
  {
    slug: 'zumba-dance',
    title: 'Dance Fitness',
    category: 'Dance',
    tagline: 'Rhythm-driven group cardio where energy replaces monotony.',
    description: 'Feel-good, music-led group sessions with approachable choreography that turns calorie burn into the highlight of your day.',
    image: 'photo-1518611012118-696072aa579a',
    duration: '45 min',
    level: 'All levels',
    intensity: 'Moderate & Energetic',
    idealFor: 'Anyone seeking joyful, community-driven cardio without repetitive machine workouts.',
    highlights: [
      'Zero dance background needed — follow-along cues from minute one',
      'Supportive unisex group atmosphere',
      'Builds coordination, rhythm, and aerobic endurance',
    ],
    sessionFlow: [
      { phase: '01 / Rhythm Warm-Up', detail: 'Easy tempo footwork to loosen ankles, hips, and shoulders.' },
      { phase: '02 / Peak Choreography', detail: 'High-spirit tracks alternating cardio peaks and active recovery.' },
      { phase: '03 / Cool Groove', detail: 'Slow-tempo stretch and group wrap-up.' },
    ],
  },
  {
    slug: 'personal-training',
    title: 'Personal Training',
    category: 'Wellness',
    tagline: 'Dedicated one-to-one coaching built around your body, goals, and rehab needs.',
    description: 'Bespoke coaching covering workout planning, movement quality, sports rehabilitation support, and ongoing accountability.',
    image: 'photo-1571019613454-1cb2f99b2d8b',
    duration: 'By appointment',
    level: 'Personalised',
    intensity: 'Tailored to You',
    idealFor: 'Beginners wanting confidence, athletes chasing peak performance, or members returning post-injury.',
    highlights: [
      'Custom workout programming updated as your fitness adapts',
      'Guidance informed by sports rehabilitation principles',
      'Flexible scheduling across morning and evening hours',
    ],
    sessionFlow: [
      { phase: '01 / Assessment', detail: 'Movement screen, lifestyle check-in, and goal calibration.' },
      { phase: '02 / Dedicated Block', detail: '1-on-1 coached execution with real-time tactile and verbal cues.' },
      { phase: '03 / Progress Review', detail: 'Notes, recovery guidance, and milestones for your next session.' },
    ],
  },
]

export const goalMatcherOptions = [
  {
    id: 'strength',
    label: 'Build Lean Strength',
    programSlug: 'strength-training',
    recommendation: 'Start with Strength Training on our imported Japanese-tech machines and guided free-weight floor.',
    perk: 'Form checks + progressive split planning',
  },
  {
    id: 'stamina',
    label: 'Boost Stamina & Fat Loss',
    programSlug: 'cardio-fitness',
    recommendation: 'Pair structured Cardio & Fitness with high-output CrossFit conditioning blocks.',
    perk: 'Scalable pacing for every starting point',
  },
  {
    id: 'rehab',
    label: 'Mobility & Guided Rehab',
    programSlug: 'yoga-wellness',
    recommendation: 'Combine Yoga & Mobility with sports-rehab-informed technique supervision.',
    perk: 'Joint-friendly progression & posture care',
  },
  {
    id: 'coaching',
    label: '1-on-1 Personal Coaching',
    programSlug: 'personal-training',
    recommendation: 'Work closely with our coaching team on a custom weekly plan monitored every step.',
    perk: 'Continuous progress monitoring & accountability',
  },
  {
    id: 'community',
    label: 'High-Energy Group Classes',
    programSlug: 'zumba-dance',
    recommendation: 'Join Dance Fitness or coached Conditioning sessions to move alongside an encouraging group.',
    perk: 'Zero intimidation, uplifting community energy',
  },
] as const

export const plans: PlanItem[] = [
  {
    name: 'Basic',
    price: 'Ask us',
    tag: 'Essential Foundation',
    summary: 'Ideal for self-guided lifters seeking a clean, top-tier gym floor.',
    features: ['Full unisex gym floor access', 'Imported Japanese-tech machines', 'Locker & facility access', 'Initial equipment orientation'],
    matrix: {
      gymAccess: 'Full access',
      orientation: 'Included',
      groupClasses: 'Add-on / enquire',
      progressMonitoring: 'Standard check-in',
      personalCoaching: 'Optional',
    },
  },
  {
    name: 'Premium',
    price: 'Ask us',
    tag: 'Most Popular',
    summary: 'Balanced access combining floor training, group classes, and coaching touchpoints.',
    features: [
      'Full unisex gym floor access',
      'Scheduled group fitness classes',
      'Personal training introduction',
      'Periodic progress check-ins',
    ],
    featured: true,
    matrix: {
      gymAccess: 'Full access',
      orientation: 'Included',
      groupClasses: 'Included',
      progressMonitoring: 'Regular check-ins',
      personalCoaching: 'Intro session',
    },
  },
  {
    name: 'Elite',
    price: 'Ask us',
    tag: 'Maximum Coaching',
    summary: 'Comprehensive support for structured transformations and 1-on-1 guidance.',
    features: [
      'Full unisex gym floor access',
      'Unlimited group class formats',
      'Dedicated personal training sessions',
      'Custom workout planning & flexible options',
    ],
    matrix: {
      gymAccess: 'Priority full access',
      orientation: 'Comprehensive assessment',
      groupClasses: 'All classes included',
      progressMonitoring: 'Continuous monitoring',
      personalCoaching: 'Dedicated 1-on-1 sessions',
    },
  },
]

export const headCoachSpotlight = {
  name: 'Master Babuji',
  role: 'Owner · International Certified Trainer · Sports Rehabilitator',
  quote:
    'A great gym is built not just with fine machines, but with attentive coaching, safe biomechanics, and consistent support that helps every member see real change.',
  highlights: [
    'International certified coaching standards',
    'Sports rehabilitation & safe technique focus',
    'Continuous client progress monitoring',
    'Structured, personalised workout planning',
  ],
  image: 'photo-1567013127542-490d757e51fc',
}

export const trainers: TrainerDiscipline[] = [
  {
    role: 'Strength & Hypertrophy',
    badge: '01 / BARBELL & MACHINES',
    image: 'photo-1567013127542-490d757e51fc',
    summary: 'Structured progressive overload coaching across free weights and Japanese-technology strength machines.',
    focusAreas: ['Form precision', 'Split planning', 'Safe load progression'],
  },
  {
    role: 'Group Fitness & Rhythm',
    badge: '02 / COMMUNITY SESSIONS',
    image: 'photo-1534528741775-53994a69daeb',
    summary: 'Energetic, welcoming group formats that keep stamina sessions consistent and enjoyable.',
    focusAreas: ['Dance & cardio', 'Pacing options', 'Inclusive group energy'],
  },
  {
    role: 'Conditioning & Rehab Support',
    badge: '03 / SPORTS CONDITIONING',
    image: 'photo-1583454110551-21f2fa2afe61',
    summary: 'Athletic conditioning and joint-smart adaptations tailored around your recovery and daily performance.',
    focusAreas: ['Joint-friendly cues', 'Metabolic work', 'Posture & stability'],
  },
  {
    role: 'Yoga & Mobility Flow',
    badge: '04 / RECOVERY & FLEXIBILITY',
    image: 'photo-1544005313-94ddf0286df2',
    summary: 'Mindful movement, breathwork, and mobility drills that restore range of motion and prevent stiffness.',
    focusAreas: ['Spine & hip mobility', 'Breath control', 'Active recovery'],
  },
]

export const galleryImages = [
  { image: 'photo-1534438327276-14e5300c3a48', category: 'Studio', alt: 'Modern gym floor with imported strength and cardio stations' },
  { image: 'photo-1583454110551-21f2fa2afe61', category: 'Training', alt: 'Member training with precision free weights' },
  { image: 'photo-1518611012118-696072aa579a', category: 'Classes', alt: 'Coached group fitness session in motion' },
  { image: 'photo-1571019613454-1cb2f99b2d8b', category: 'Training', alt: 'One-to-one coaching and form supervision' },
  { image: 'photo-1540497077202-7c8a3999166f', category: 'Studio', alt: 'Clean, bright fitness club training zones' },
  { image: 'photo-1506126613408-eca07ce68773', category: 'Classes', alt: 'Guided yoga and mobility practice' },
  { image: 'photo-1534258936925-c58bed479fcb', category: 'Classes', alt: 'Structured cardio stamina conditioning' },
  { image: 'photo-1517836357463-d25dfeac3438', category: 'Training', alt: 'High-focus athletic conditioning workout' },
]

export const whyPillars = [
  {
    index: '01',
    title: 'Japanese-Tech Equipment',
    summary: 'Newly imported precision machines engineered for smooth biomechanics, joint comfort, and reliable resistance across every exercise.',
    featured: true,
  },
  {
    index: '02',
    title: 'Master Babuji & Certified Guidance',
    summary: 'Led by an international certified trainer & sports rehabilitator—so technique, safety, and steady progress always come first.',
    featured: true,
  },
  {
    index: '03',
    title: 'Continuous Progress Tracking',
    summary: 'Workouts are thoughtfully planned and monitored so beginners and experienced lifters alike see measurable monthly change.',
    featured: false,
  },
  {
    index: '04',
    title: 'Clean, Peaceful Ambience',
    summary: 'Spotless, well-maintained unisex facilities in Iyer Bungalow designed for focused workouts and positive community connection.',
    featured: false,
  },
  {
    index: '05',
    title: 'Flexible Daily Hours',
    summary: 'Open Monday through Saturday from 5:30 AM to 9:00 PM plus Sunday morning hours (7:00 AM – 10:00 AM) to fit your routine.',
    featured: false,
  },
]

export const imageUrl = (id: string, width = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
