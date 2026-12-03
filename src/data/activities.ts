export interface ActivityQuickFact {
  icon: string
  label: string
  value: string
}

export interface ActivityRegion {
  slug: string
  name: string
  description: string
  image: string
}

export interface ActivityDifficultyLevel {
  level: 'Easy' | 'Moderate' | 'Challenging'
  description: string
  distance?: string
  elevation?: string
  experience: string
}

export interface ActivitySeason {
  period: string
  note: string
  type: 'prime' | 'good' | 'limited'
}

export interface ActivityPhoto {
  src: string
  /** Describe what is visible. Only name a place when its location is confirmed. */
  alt: string
  /** Optional overlay caption — confirmed locations only. */
  caption?: string
}

/** Extra text for a tour card on one activity page. Keyed by tour slug. */
export interface ActivityCardNote {
  /** Short "Best for …" line under the hook. */
  bestFor: string
  /** Replaces the tour's `emotionalLine` on this page's card only. */
  hook?: string
  /** Replaces the tour's `heroImage` on this page's card only. */
  image?: string
  imageAlt?: string
}

export interface ActivityStep {
  icon: string
  title: string
  body: string
}

export interface ActivityCta {
  label: string
  href: string
}

export interface ActivityData {
  slug: string
  name: string
  tagline: string
  heroImage: string
  metaTitle: string
  metaDescription: string
  intro: string
  /** Plain strings render as bullets; `{ title, body }` items render with a bold title. */
  whyUs: (string | { title: string; body: string })[]
  /** Feeds the hero chips and the Quick Facts section. Empty = both are hidden. */
  quickFacts: ActivityQuickFact[]
  regions: ActivityRegion[]
  difficultyLevels: ActivityDifficultyLevel[]
  seasons: ActivitySeason[]
  practical: { heading: string; body: string }[]
  /** `section` groups questions into the collapsible accordion (see TourFAQ); `a` may use **bold** and blank-line paragraphs when sectioned. */
  faq: { q: string; a: string; section?: string }[]
  categoryTag: string
  gallery: (string | ActivityPhoto)[]
  /** When true, the Quick Facts section renders right after the Overview (default: after the Gallery). Per-activity layout override. */
  factsAfterIntro?: boolean
  /** When true, the photo gallery renders after Best time instead of right after the tours. */
  galleryAfterSeason?: boolean
  /** CSS object-position for the hero photo (default 'center 40%'). */
  heroPosition?: string
  /** Describes the hero photo. Falls back to the activity name. */
  heroAlt?: string
  /** Hero buttons. The first is styled as primary. */
  heroCtas?: ActivityCta[]
  /** Overrides the default "A hidden gem for …" heading. */
  introHeading?: string
  /** Overrides the default sub-line under the tours heading. */
  toursSub?: string
  /** Per-tour card extras. When set, cards without group departures are labelled "Private trek". */
  cardNotes?: Record<string, ActivityCardNote>
  /** Small "help me choose" block right after the tour cards. */
  helpChoose?: { heading: string; body: string; cta: ActivityCta }
  /** Overrides for the Difficulty section intro. */
  difficultySub?: string
  /** Footnote under the difficulty cards. */
  difficultyNote?: string
  /** Page-specific text for the bottom Tailor-Made CTA (defaults apply when omitted). */
  bottomCta?: { eyebrow?: string; heading?: string; description?: string; buttonLabel?: string }
  /** Hero chips. Overrides the default (first three Quick Facts). */
  heroChips?: { icon: string; label: string }[]
  /** Numbered "how it works" steps, rendered right after the Overview. */
  howItWorks?: { eyebrow: string; heading: string; sub?: string; steps: ActivityStep[] }
  /** Small note under the tour cards (e.g. how the difficulty labels are meant). */
  toursNote?: string
  /** Per-tour card overrides without the cardNotes side effects (no "Best for", no "Private trek" pill). Keyed by tour slug. */
  cardDetails?: Record<string, { hook?: string; requirement?: string }>
}

export const ACTIVITIES_DATA: ActivityData[] = [
  {
    slug: 'trekking',
    name: 'Trekking & Hiking',
    tagline: "Explore Georgia's mountains on handpicked trails, guided by locals who know the routes beyond the usual highlights.",
    heroImage: '/images/trekking-hero.jpg',
    heroAlt: 'A lone trekker on a rocky mountainside, with distant peaks above a hazy valley',
    heroCtas: [
      { label: 'Explore Our Treks', href: '#act-tours' },
      { label: 'Plan a Private Trek', href: '/en/contact' },
    ],
    metaTitle: 'Trekking & Hiking Tours in Georgia',
    metaDescription: 'Guided trekking tours in Georgia: Svaneti, Tusheti, Kazbegi and the Egrisi lakes. Join a small-group departure on selected treks or go private.',
    categoryTag: 'Trekking',
    // Captions only where the location is confirmed (same photos are captioned in the
    // Mestia–Ushguli tour gallery). The rest have descriptive alt text and no place name.
    gallery: [
      { src: '/images/gallery/trekking/trekking-1.jpg', alt: 'Two trekkers with backpacks crossing golden alpine meadows above Mestia, Svaneti', caption: 'Above Mestia, Svaneti' },
      { src: '/images/gallery/trekking/trekking-2.jpg', alt: 'Two trekkers beside a stone cairn, with a snowy peak glowing at sunset behind them' },
      { src: '/images/gallery/trekking/trekking-3.jpg', alt: 'A group of trekkers resting with backpacks and poles on a grassy, rocky ridge in the mist' },
      { src: '/images/gallery/trekking/trekking-4.jpg', alt: 'Tents on a mountain ridge above a sea of clouds at dusk' },
      { src: '/images/gallery/trekking/trekking-5.jpg', alt: 'A handful of wild blueberries picked on the trail in Svaneti', caption: 'Wild blueberries on the trail, Svaneti' },
      { src: '/images/gallery/trekking/trekking-6.jpg', alt: 'A trekker facing the Adishi Glacier icefall and waterfall in Svaneti', caption: 'Adishi Glacier, Svaneti' },
      { src: '/images/gallery/trekking/trekking-7.jpg', alt: 'A trekker with a large backpack beside a brightly painted mountain hut below a snowy peak' },
      { src: '/images/gallery/trekking/trekking-8.jpg', alt: 'A trekker on a green slope below a jagged rocky massif streaked with snow' },
      { src: '/images/gallery/trekking/trekking-9.jpg', alt: 'Trekkers crossing a wide scree basin between rugged rocky peaks' },
    ],
    introHeading: "Georgia's mountains, explored the local way",
    intro: `In Georgia, a single trek can take you from glacier valleys and high passes to villages where medieval stone towers still stand. Along the way you meet shepherds, sleep in family guesthouses or camp far from any road, and share the table with people who live in these mountains.

We plan our treks the way we like to walk them ourselves. That can mean a quieter variation of a classic trail, as on our Mestia to Ushguli route, or a roadless range that most visitors never hear about. Join a scheduled small-group departure on selected treks, or explore privately with your own companions.`,
    whyUs: [
      'Local route knowledge: handpicked trails, including our own quieter variations of classic routes.',
      "Experienced local guides with practical knowledge of Georgia's mountain routes and changing trail conditions.",
      'Honest difficulty descriptions, so you know what each day asks of you before you book.',
      'Organised logistics: transport, overnight stays and route planning are arranged for you.',
      'Your choice of format: small-group departures on selected treks, or a private trek on request, depending on availability and logistics.',
    ],
    // Intentionally empty: these facts are covered by the tour cards, Difficulty, Best time and Practical.
    quickFacts: [],
    regions: [
      { slug: 'samegrelo',           name: 'Svaneti',                    description: 'Tower villages, glaciers, and the classic Mestia–Ushguli route.',          image: '/images/svaneti.jpg' },
      { slug: 'mtskheta-mtianeti',           name: 'Kazbegi / Mtskheta-Mtianeti', description: 'Gergeti Trinity Church, the Juta–Chaukhi loop, and the wild Truso Valley.', image: '/images/kazbegi.jpg' },
      { slug: 'racha-lechkhumi',   name: 'Racha',                      description: 'Quieter forests, alpine lakes, and unspoiled high-mountain scenery.',         image: '/images/tours/nadav-fima-ULn5jbPuHx8-unsplash.jpg' },
      { slug: 'kakheti',           name: 'Kakheti (Lagodekhi)',         description: 'Beech forest trails, waterfalls, and the Lagodekhi Protected Areas.',        image: '/images/tours/gio-chanturia-2aGoA1zcWfI-unsplash.jpg' },
    ],
    toursSub: 'Join a scheduled small-group departure or explore privately with your own companions. Each card shows which options that trek offers.',
    cardNotes: {
      'ice-and-towers-svaneti': {
        bestFor: 'scenic exploration at an easier pace.',
        hook: "Svaneti's towers, glaciers and high viewpoints on scenic day hikes.",
      },
      'mestia-to-ushguli-trek': { bestFor: 'a classic guesthouse-to-guesthouse trek.' },
      'toba-silver-lakes-trek': { bestFor: 'remote wilderness and wild camping.' },
      'tusheti-to-kazbegi-trek': { bestFor: 'experienced hikers seeking a serious challenge.', image: '/images/tours/east-georgia-overland/eg-03.jpg', imageAlt: 'The jagged Chaukhi massif above the alpine Juta valley, at the end of the Chaukhi Pass crossing' },
    },
    helpChoose: {
      heading: 'Not sure which trek is right for you?',
      body: "Tell us about your hiking experience, preferred dates, and the kind of adventure you're looking for. We'll help you find a route that fits.",
      cta: { label: 'Help Me Choose a Trek', href: '/en/contact' },
    },
    difficultySub: 'Distance is only part of the story. Elevation gain and descent, terrain and trail conditions, altitude, consecutive hiking days, backpack weight, exposure and remoteness all shape how hard a trek feels.',
    difficultyNote: 'Figures are approximate guides, not fixed limits. A single day can be easier or harder than the overall rating, so check the day-by-day details on each tour page.',
    difficultyLevels: [
      {
        level: 'Easy',
        description: 'Shorter, less demanding trails suitable for beginners with appropriate fitness.',
        distance: 'Often up to ~10 km / day',
        elevation: 'Often under ~400 m gain',
        experience: 'No trekking experience needed, but you should be comfortable walking for a few hours.',
      },
      {
        level: 'Moderate',
        description: 'Longer walking days with noticeable elevation changes and uneven terrain.',
        distance: 'Often ~10–18 km / day',
        elevation: 'Often ~400–900 m gain',
        experience: 'Good general fitness. Regular hiking helps, especially for several days in a row.',
      },
      {
        level: 'Challenging',
        description: 'Demanding mountain routes involving steep climbs, remote terrain, high passes, or multi-day physical effort.',
        distance: 'Varies; even 10–15 km can be a long day on rough ground',
        elevation: 'Often 900 m+ gain on the hardest days, with high passes',
        experience: 'Previous multi-day trekking and good fitness recommended.',
      },
    ],
    seasons: [
      { period: 'Jul – Sep', note: 'Most high-altitude trekking routes are best attempted from July to September, depending on snow cover and weather conditions. Some routes are accessible earlier or later in the season.', type: 'prime' },
      { period: 'Jun & Oct', note: 'Suitable for certain routes, including our Svaneti treks, but conditions vary. Snow can linger on passes in June, and October can bring cold nights and early snowfall.', type: 'good' },
      { period: 'Nov – May', note: 'Many high routes are snow-covered and some mountain roads may close. Lower-altitude walks can still be possible, depending on conditions.', type: 'limited' },
    ],
    practical: [],
    faq: [
      { q: 'How fit do I need to be?',                      a: "It depends on the trek. For Ice and Towers, you should be comfortable walking 4–6 hours with a light daypack. Mestia to Ushguli asks for 5–8 hours a day over several days. Toba and Tusheti–Kazbegi need solid hiking fitness. Tell us what you usually hike and we'll advise honestly." },
      { q: 'Do I need previous trekking experience?',       a: 'Not for Ice and Towers. For Mestia to Ushguli, regular hiking helps but there are no technical sections. For Toba and Tusheti–Kazbegi we recommend previous multi-day trekking experience.' },
      { q: 'Are treks suitable for families with children?', a: "It depends on the route and your children's ages. Of these four treks, Ice and Towers suits families with teenagers or older children best. Tell us the ages and hiking experience of your group and we'll suggest suitable options." },
      { q: 'What happens if the weather turns bad?',        a: 'Your guide monitors conditions and adapts the day or the route when needed. Safety comes before completing the itinerary as planned, and no pass crossing is guaranteed in unsafe conditions.' },
      { q: 'Can I join a group, or book a private trek?',   a: 'Both are possible on selected treks: Mestia to Ushguli, Toba Silver Lakes and Tusheti to Kazbegi have scheduled small-group departures, with dates on each tour page, and can also be requested privately. Ice and Towers runs as a private tour. Private treks depend on availability and logistics, and can be adapted to your pace and interests.' },
      { q: 'What equipment should I bring?',                a: 'Broken-in hiking boots, moisture-wicking base layers, a warm fleece or down layer, a waterproof jacket, a daypack, up to 2 l of water capacity, sun protection and any personal medication. Poles are useful, especially on steep descents. Camping treks need more, including a sleeping bag, so check the packing list on your tour page.' },
      { q: 'How high do the treks go, and is altitude a concern?', a: 'Ice and Towers reaches about 2,745 m, Mestia to Ushguli about 2,700 m, Toba 2,900 m and Tusheti–Kazbegi 3,431 m. Some people feel the altitude at these heights, whatever their fitness. Tell your guide straight away if you feel unwell, and ask a doctor before the trip if you have health concerns. Travel insurance that covers mountain trekking at the altitude of your route is needed; requirements are on each tour page.' },
      { q: 'What is included in your trekking tours?',      a: 'Our guided treks typically include route planning, a local guide, and the transport and accommodation set out in each itinerary. Meals, camping equipment and luggage transport vary by tour, so check the individual tour page for the exact inclusions and exclusions.' },
      { q: 'Will I need to carry my own backpack?',         a: 'It depends on the trek. On Ice and Towers and Mestia to Ushguli you walk with a daypack, and on Mestia to Ushguli your main luggage is moved between overnight stops. On Toba, horses carry the tents, food and group gear. On Tusheti to Kazbegi you carry your own camping gear, unless you book the optional horse transport for luggage. Each tour page explains the arrangements.' },
      { q: 'Can you customise the route or arrange a private trek?', a: "Yes. Private treks can be arranged on request, depending on dates, route conditions and logistics. Tell us your preferred travel dates, group size, hiking experience and interests, and we'll discuss the available options." },
    ],
    bottomCta: {
      eyebrow: 'Tailor-Made Trekking',
      heading: 'Your Mountains. Your Pace.',
      description: "Looking for a trek beyond our scheduled departures? Tell us about your hiking experience, travel dates and the landscapes you'd love to explore. We'll help create a private mountain adventure tailored to your group.",
      buttonLabel: 'Plan My Private Trek',
    },
  },

  // ── BIKING ─────────────────────────────────────────────────────────────────
  {
    slug: 'biking',
    name: 'Biking',
    tagline: 'Ride mountain tracks and valley roads through some of Europe\'s wildest scenery.',
    heroImage: '/images/activities/biking/biking-hero.jpg',
    metaTitle: 'Mountain Biking Tours in Georgia',
    metaDescription: 'Guided mountain biking tours in Georgia: Svaneti, Kazbegi, cross-country routes. Gravel rides to technical singletrack. Group & private tours, local guides.',
    categoryTag: 'Biking',
    toursSub: 'Join a scheduled small-group ride or go private with your own riding friends.',
    gallery: [
      '/images/activities/biking/biking-1.jpg',
      '/images/activities/biking/biking-2.jpg',
      '/images/activities/biking/biking-3.jpg',
      '/images/activities/biking/biking-4.jpg',
      '/images/activities/biking/biking-5.jpg',
      '/images/activities/biking/biking-6.jpg',
      '/images/activities/biking/biking-7.jpg',
      '/images/activities/biking/biking-8.jpg',
    ],
    intro: `Georgia is an undiscovered gem for mountain bikers. The roads and tracks that wind through the Greater Caucasus offer everything from gentle gravel rides along river valleys to technical singletrack across high-altitude passes. Ride through medieval tower villages in Svaneti, bomb down dirt roads above the Truso Valley, or pedal through the vine-covered landscapes of Kakheti. The infrastructure is still raw — which means the routes are empty and the experiences are genuinely off the beaten path. A local guide who knows the tracks makes all the difference here.`,
    whyUs: [
      'Experienced local guides who know which tracks are rideable and which are not — no nasty surprises.',
      'Quality bikes available or bring your own. All safety gear provided.',
      'Small-group departures or private tours — no one left behind.',
    ],
    quickFacts: [
      { icon: 'difficulty', label: 'Difficulty range', value: 'Easy valley rides → Challenging mountain passes' },
      { icon: 'clock',      label: 'Typical length',   value: 'Half-day rides to week-long tours' },
      { icon: 'calendar',   label: 'Best season',       value: 'May–Oct (mountain routes Jun–Sep)' },
      { icon: 'fitness',    label: 'Fitness needed',    value: 'Moderate cycling fitness for most routes' },
      { icon: 'check',      label: 'Usually included',  value: 'Guide, transport, bike hire option; meals on multi-day' },
    ],
    regions: [
      { slug: 'samegrelo',         name: 'Svaneti',    description: 'Epic mountain roads and forest tracks in the shadow of 5,000 m peaks.',        image: '/images/svaneti.jpg' },
      { slug: 'mtskheta-mtianeti',         name: 'Kazbegi',    description: 'The Military Highway and stunning high-altitude gravel tracks to Juta and Truso.', image: '/images/kazbegi.jpg' },
      { slug: 'kakheti',         name: 'Kakheti',    description: 'Rolling vineyard roads, ancient monasteries, and golden autumn light.',            image: '/images/tours/gio-chanturia-2aGoA1zcWfI-unsplash.jpg' },
      { slug: 'adjara',          name: 'Adjara',     description: 'Coastal forest tracks and sub-alpine roads above Batumi.',                         image: '/images/tours/zviad-pharsenadze--cIcGJX4Gxk-unsplash.jpg' },
    ],
    difficultyLevels: [
      { level: 'Easy',        description: 'Flat or gently rolling valley roads and gravel tracks. No technical skill required.',            distance: '20–40 km / day', elevation: 'Under 400 m', experience: 'Comfortable cycling a few hours. No MTB experience needed.' },
      { level: 'Moderate',    description: 'Longer climbs, unpaved roads, some loose terrain. Basic bike handling confidence helpful.',      distance: '40–70 km / day', elevation: '400–1,000 m', experience: 'Regular cycling fitness. Some off-road riding an advantage.' },
      { level: 'Challenging', description: 'Technical singletrack, steep climbs, high-altitude passes, multi-day effort.',                  distance: '60–90 km / day', elevation: '1,000 m+',     experience: 'Strong cycling fitness and off-road handling skills required.' },
    ],
    seasons: [
      { period: 'Jun – Sep', note: 'Best for mountain and high-altitude routes. Tracks are dry and passes are clear.', type: 'prime' },
      { period: 'May & Oct', note: 'Shoulder season — lower valley and vineyard routes are excellent. Mountain tracks may be muddy.', type: 'good' },
      { period: 'Nov – Apr', note: 'Mountain routes are largely inaccessible. Some lower-elevation routes remain possible in mild weather.', type: 'limited' },
    ],
    practical: [
      { heading: 'Bike hire',      body: 'Quality hardtail and full-suspension MTBs available. Bring your own if you prefer — we can arrange bike transport.' },
      { heading: 'Road conditions', body: 'Many Georgian mountain roads are unpaved or cobbled. Expect loose gravel, mud, and rough surfaces on mountain routes.' },
      { heading: 'Altitude',       body: 'Several routes climb above 2,000 m. Pace yourself on the ascents and tell your guide if you feel unwell.' },
      { heading: 'Safety',         body: 'Helmets mandatory. Gloves, pads, and eyewear recommended. A support vehicle accompanies most multi-day routes.' },
      { heading: 'What to bring',  body: 'Cycling kit, warm layer, rain jacket, gloves, sunglasses, hydration pack, trail snacks, and travel insurance covering biking.' },
    ],
    faq: [
      { q: 'Do you provide bikes?',                a: 'Yes — we offer quality MTB hire. Let us know your height and riding preference when you enquire.' },
      { q: 'Can I bring my own bike?',             a: 'Absolutely. We can arrange bike transport in a support vehicle on multi-day tours.' },
      { q: 'How fit do I need to be?',             a: 'It depends on the route. Valley rides need regular cycling fitness; mountain passes need strong legs and some MTB confidence. We\'ll match you to the right route.' },
      { q: 'Are the roads paved?',                 a: 'Many of the best routes use unpaved mountain roads and tracks — that\'s part of the appeal. We note road type in every itinerary.' },
      { q: 'Can we mix biking with other activities?', a: 'Yes — many clients combine a day of biking with trekking, culture, or wine tasting. Ask about mixed itineraries.' },
      { q: 'Is there a support vehicle?',          a: 'Yes on multi-day tours. The vehicle carries bags, spare parts, and tired riders when needed.' },
    ],
  },

  // ── CAVING ─────────────────────────────────────────────────────────────────
  {
    slug: 'caving',
    name: 'Caving',
    tagline: 'Descend into Georgia\'s extraordinary underground world — from show caves to wild passages.',
    heroImage: '/images/caving-hero.jpg',
    metaTitle: 'Wild Caving in Georgia',
    metaDescription: 'Guided wild caving in Georgia — off the tourist trail into untouched caves: vast chambers, dramatic rock formations, narrow passages and real underground adventure.',
    categoryTag: 'Caving',
    gallery: [
      '/images/gallery/caving/caving-1.jpg',
      '/images/gallery/caving/caving-2.jpg',
      '/images/gallery/caving/caving-3.jpg',
      '/images/gallery/caving/caving-4.jpg',
      '/images/gallery/caving/caving-5.jpg',
      '/images/gallery/caving/caving-6.jpg',
      '/images/gallery/caving/caving-7.jpg',
      '/images/gallery/caving/caving-8.jpg',
      '/images/gallery/caving/caving-9.jpg',
    ],
    intro: `Georgia sits on limestone karst that hides one of the most spectacular cave systems on earth. The Arabika Massif in Abkhazia contains Veryovkina — the deepest known cave in the world — and the broader Caucasus region is riddled with passages, caverns, and underground rivers. For visitors, the range of experiences is remarkable: walk through the otherworldly formations of Prometheus Cave, explore the Sataplia dinosaur-footprint site, or gear up for a genuine adventure caving session in wild passages that most tourists never see. Georgia's underground is as dramatic as its mountains.`,
    whyUs: [
      'Certified caving guides with deep knowledge of Georgia\'s underground systems, from tourist caves to technical passages.',
      'All equipment provided and safety-checked for adventure caving sessions.',
      'We tailor the experience to your group — gentle exploration or genuine challenge.',
    ],
    quickFacts: [
      { icon: 'difficulty', label: 'Difficulty range',  value: 'Easy show caves → Challenging wild caving' },
      { icon: 'clock',      label: 'Typical length',    value: 'Half-day to full-day sessions' },
      { icon: 'calendar',   label: 'Best season',       value: 'Year-round (caves stay at ~12 °C inside)' },
      { icon: 'fitness',    label: 'Fitness needed',    value: 'Low for show caves; good fitness for wild caving' },
      { icon: 'check',      label: 'Usually included',  value: 'Guide, all caving equipment, headlamps, helmets' },
    ],
    regions: [
      { slug: 'imereti',         name: 'Imereti',         description: 'Prometheus Cave and Sataplia — Georgia\'s most spectacular show caves.',           image: '/images/tours/wander-creative-6i3O_w7wOyE-unsplash.jpg' },
      { slug: 'samegrelo-low',   name: 'Samegrelo',       description: 'Kumistavi Cave and access to the western Caucasus limestone systems.',             image: '/images/martvili.jpg' },
      { slug: 'racha-lechkhumi', name: 'Racha',           description: 'Lesser-visited cave systems in a remote mountain setting.',                         image: '/images/tours/nadav-fima-ULn5jbPuHx8-unsplash.jpg' },
      { slug: 'adjara',          name: 'Adjara',          description: 'Coastal karst and sea caves with easy access from Batumi.',                         image: '/images/tours/zviad-pharsenadze--cIcGJX4Gxk-unsplash.jpg' },
    ],
    difficultyLevels: [
      { level: 'Easy',        description: 'Lit show caves with paved paths. Suitable for all ages and abilities.',                                        experience: 'No experience or fitness needed. Families and children very welcome.' },
      { level: 'Moderate',    description: 'Partially lit or unlit sections, some crawling and scrambling on natural surfaces.',                           experience: 'Good mobility. No claustrophobia. Basic physical fitness.' },
      { level: 'Challenging', description: 'Wild cave passages, rope work, tight squeezes, total darkness. Full equipment required.',                      experience: 'Good fitness, no claustrophobia, and willingness to get muddy and wet.' },
    ],
    seasons: [
      { period: 'Year-round', note: 'Caves maintain a constant temperature around 12–14 °C year-round — always bring a warm layer regardless of outside temperature.', type: 'prime' },
      { period: 'Spring & Autumn', note: 'Ideal for combining caving with outdoor sightseeing. Avoid cave visits immediately after heavy rain (flooding risk in wild caves).', type: 'good' },
      { period: 'After heavy rain', note: 'Wild cave passages can flood quickly. Your guide will check conditions before entry.', type: 'limited' },
    ],
    practical: [
      { heading: 'Temperature',    body: 'Caves stay at ~12–14 °C year-round. Always bring a warm mid-layer, even in summer.' },
      { heading: 'Equipment',      body: 'All helmets, headlamps, and protective suits are provided for adventure sessions. Wear old clothes and sturdy shoes you don\'t mind getting muddy.' },
      { heading: 'Claustrophobia', body: 'Some wild passages are tight. Tell us if you have any concerns — we can always adapt the route or choose a more open system.' },
      { heading: 'Photography',    body: 'Caves offer spectacular photo opportunities. Bring a camera with good low-light capability or ask us about photography tours.' },
    ],
    faq: [
      { q: 'Do I need experience to go caving?',     a: 'Not for show caves or introductory sessions. Wild caving requires some fitness and comfort in confined spaces, but no prior caving experience.' },
      { q: 'Is caving suitable for children?',       a: 'Show caves are great for children of any age. Adventure caving is suitable for children 10+ with appropriate fitness.' },
      { q: 'What if I\'m claustrophobic?',           a: 'Prometheus Cave and Sataplia have wide, open passages — no tight spaces at all. For wild caving, tell us beforehand and we\'ll choose a system that suits you.' },
      { q: 'What should I wear?',                    a: 'Old clothes and sturdy closed-toe shoes for all sessions. We provide protective suits and helmets for adventure caving.' },
      { q: 'Can caving be combined with other activities?', a: 'Yes — many clients combine a cave visit with Martvili Canyon, Kutaisi sightseeing, or a Racha hiking day.' },
    ],
  },

  // ── CANYONING ──────────────────────────────────────────────────────────────
  {
    slug: 'canyoning',
    name: 'Canyoning',
    tagline: 'Swim, abseil, and jump through Georgia\'s spectacular river gorges.',
    heroImage: '/images/activities/canyoning/canyoning-hero.jpg',
    metaTitle: 'Canyoning Tours in Georgia',
    metaDescription: 'Guided canyoning tours in Georgia: Martvili Canyon, Okatse Canyon, Kinchkha waterfall. Abseiling, swimming, cliff jumps. Private tours, expert guides.',
    categoryTag: 'Canyoning',
    gallery: [
      '/images/activities/canyoning/canyoning-1.jpg',
      '/images/activities/canyoning/canyoning-2.jpg',
      '/images/activities/canyoning/canyoning-3.jpg',
      '/images/activities/canyoning/canyoning-4.jpg',
      '/images/activities/canyoning/canyoning-5.jpg',
      '/images/activities/canyoning/canyoning-6.jpg',
      '/images/activities/canyoning/canyoning-7.jpg',
    ],
    intro: `Georgia's river gorges are among the most beautiful in the Caucasus, and exploring them from the inside — wading, swimming, abseiling, and jumping — is one of the most exhilarating things you can do in the country. Martvili Canyon in Samegrelo is the classic: turquoise pools beneath vertical limestone walls, with sections only reachable by swimming through narrow passages. The Okatse Canyon adds a dramatic cliff-side walkway and vertical drops. Further east, hidden gorges in Racha and Kakheti offer more remote, wilder options. Canyoning in Georgia is still a local secret — which means no crowds and unspoiled scenery.`,
    whyUs: [
      'Certified canyoning guides with safety qualifications and deep route knowledge.',
      'All technical equipment provided — wetsuits, harnesses, helmets, ropes.',
      'Routes chosen to match your group\'s experience — discovery sessions to full technical descents.',
    ],
    quickFacts: [
      { icon: 'difficulty', label: 'Difficulty range',  value: 'Easy canyon walks → Technical abseiling & jumps' },
      { icon: 'clock',      label: 'Typical length',    value: 'Half-day to full-day' },
      { icon: 'calendar',   label: 'Best season',       value: 'May–Oct (water levels best Jun–Sep)' },
      { icon: 'fitness',    label: 'Fitness needed',    value: 'Basic fitness; ability to swim' },
      { icon: 'check',      label: 'Usually included',  value: 'Guide, wetsuit, harness, helmet, ropes, transport' },
    ],
    regions: [
      { slug: 'samegrelo-low',   name: 'Samegrelo',       description: 'Martvili and Okatse — Georgia\'s most iconic canyon experiences.',                image: '/images/martvili.jpg' },
      { slug: 'imereti',         name: 'Imereti',         description: 'Kinchkha waterfall and the wild gorges of the Rioni headwaters.',                  image: '/images/tours/wander-creative-6i3O_w7wOyE-unsplash.jpg' },
      { slug: 'racha-lechkhumi', name: 'Racha',           description: 'Remote gorges with few visitors and dramatic vertical limestone.',                  image: '/images/tours/nadav-fima-ULn5jbPuHx8-unsplash.jpg' },
      { slug: 'adjara',          name: 'Adjara',          description: 'Fast-flowing gorges in the lush sub-tropical foothills above Batumi.',              image: '/images/tours/zviad-pharsenadze--cIcGJX4Gxk-unsplash.jpg' },
    ],
    difficultyLevels: [
      { level: 'Easy',        description: 'Canyon walks and gentle swims. No abseiling or jumps required.',                                              experience: 'Basic swimming ability. No technical experience needed.' },
      { level: 'Moderate',    description: 'Wading, swimming sections, optional small jumps (1–3 m), and one or two abseils.',                           experience: 'Comfortable swimmer. Willingness to get in cold water.' },
      { level: 'Challenging', description: 'Technical abseils (up to 30 m), cliff jumps, underwater passages, sustained water immersion.',               experience: 'Confident swimmer. Good fitness. No fear of heights or confined spaces.' },
    ],
    seasons: [
      { period: 'Jun – Sep', note: 'Ideal water levels and warmest temperatures. The most enjoyable season for full immersion canyoning.', type: 'prime' },
      { period: 'May & Oct', note: 'Cooler but spectacular. Wetsuits essential. Martvili and Okatse remain accessible.', type: 'good' },
      { period: 'Nov – Apr', note: 'High water and cold temperatures make most routes unsafe. Some canyon walks remain possible.', type: 'limited' },
    ],
    practical: [
      { heading: 'Swimming',       body: 'You must be a comfortable swimmer for any canyoning beyond easy canyon walks. Inform us if you are not confident in water.' },
      { heading: 'Water temperature', body: 'Georgian gorge water stays cold even in summer (14–18 °C). We provide wetsuits for all sessions except easy canyon walks.' },
      { heading: 'What to wear',   body: 'Swimwear under a wetsuit. Bring a dry change of clothes for after. Secure shoes (provided or wear your own watersport shoes).' },
      { heading: 'Safety',         body: 'Helmets and buoyancy aids worn at all times in water. Guides hold rope rescue qualifications.' },
    ],
    faq: [
      { q: 'Do I need to be able to swim?',          a: 'Yes — a basic ability to swim is required for any route with water sections. Inform us if you are not a confident swimmer and we will find a suitable option.' },
      { q: 'Will I get cold?',                       a: 'Wetsuits are provided for all immersion sessions. You will get wet but should stay comfortable. Expect it to feel refreshing rather than freezing.' },
      { q: 'Is canyoning suitable for kids?',        a: 'Easy canyon walks are great for children 6+. Active canyoning with jumps and abseils suits children 12+ with a sense of adventure.' },
      { q: 'Can I choose not to jump?',              a: 'Always. Jumps are optional. Your guide will never pressure anyone to do anything they are not comfortable with.' },
      { q: 'What is the Martvili Canyon experience?', a: 'Martvili offers boat rides through emerald pools in a limestone gorge, with wading and swimming sections in the inner canyon. It\'s the most accessible and visually stunning option we offer.' },
    ],
  },

  // ── OVERLANDING ────────────────────────────────────────────────────────────
  {
    slug: 'overlanding',
    name: 'Overlanding',
    tagline: "Drive your own 4×4 through Georgia's wildest landscapes, following expert local guides on a fully organised off-road expedition.",
    heroImage: '/images/overlanding-hero.jpg',
    heroChips: [
      { icon: 'wheel', label: 'Self-Drive 4×4' },
      { icon: 'route', label: 'Guided Convoy' },
      { icon: 'car',   label: 'Expedition Vehicles Provided' },
    ],
    heroCtas: [
      { label: 'Explore Expeditions', href: '#act-tours' },
      { label: 'How Self-Drive Works', href: '#act-how' },
    ],
    metaTitle: 'Overlanding Tours in Georgia',
    metaDescription: 'Guided self-drive 4x4 expeditions in Georgia: drive a provided expedition vehicle in a convoy led by local guides through Svaneti, Tusheti, Adjara and Vashlovani. Group or private departures.',
    categoryTag: 'Overlanding',
    gallery: [
      '/images/gallery/overlanding/overlanding-1.jpg',
      '/images/gallery/overlanding/overlanding-2.jpg',
      '/images/gallery/overlanding/overlanding-3.jpg',
      '/images/gallery/overlanding/overlanding-5.jpg',
      '/images/gallery/overlanding/overlanding-6.jpg',
      '/images/gallery/overlanding/overlanding-7.jpg',
      '/images/gallery/overlanding/overlanding-8.jpg',
      '/images/gallery/overlanding/overlanding-9.jpg',
      '/images/gallery/overlanding/overlanding-10.jpg',
      '/images/gallery/overlanding/overlanding-11.jpg',
      '/images/gallery/overlanding/overlanding-12.jpg',
      '/images/gallery/overlanding/overlanding-13.jpg',
      '/images/gallery/overlanding/overlanding-14.jpg',
      '/images/gallery/overlanding/overlanding-15.jpg',
      '/images/gallery/overlanding/overlanding-16.jpg',
      '/images/gallery/overlanding/overlanding-17.jpg',
      '/images/gallery/overlanding/overlanding-18.jpg',
      '/images/gallery/overlanding/overlanding-19.jpg',
    ],
    intro: `Some of Georgia's most spectacular landscapes are only reachable by 4x4 — and that's precisely why they feel like the end of the world in the best possible way. The Abano Pass road to Tusheti is one of the most dramatic mountain drives in Europe: steep, unpaved, and unforgettable. Highland Adjara hides forest tracks and remote mountain villages high above the Black Sea coast, where the tarmac gives out and the real country begins. And down in the far southeast, Vashlovani National Park opens into a completely different Georgia — semi-desert badlands, deep canyons, and open savanna that only a capable 4x4 can cross.

Our overland tours are guided self-drive expeditions. We provide the 4x4, you take the wheel, and the group travels together in a convoy led by a local expedition leader who knows every turn, every mud patch, and every shortcut. No need to bring or rent your own vehicle — solo travellers, couples, friends and families are all welcome.`,
    whyUs: [
      { title: "Drive, Don't Just Ride", body: 'Experience the journey from behind the wheel of your own expedition 4×4.' },
      { title: 'Expert-Led Expeditions', body: 'Follow experienced local guides who plan the route and support the convoy throughout the journey.' },
      { title: 'We Handle the Logistics', body: 'We arrange the expedition vehicles, route planning and relevant trip logistics so you can focus on the experience.' },
    ],
    howItWorks: {
      eyebrow: 'Self-drive, explained',
      heading: 'How Our Self-Drive Expeditions Work',
      sub: "You don't need to bring or rent a vehicle — just your driving licence and a sense of adventure.",
      steps: [
        { icon: 'car',   title: 'Get Your 4×4',           body: 'We arrange a capable expedition vehicle for your trip.' },
        { icon: 'route', title: 'Join the Guided Convoy', body: 'Travel together with other expedition vehicles, following an experienced local leader.' },
        { icon: 'wheel', title: 'Take the Wheel',         body: "Drive Georgia's mountain roads and remote tracks yourself, with guidance and support appropriate to the route and conditions." },
        { icon: 'pin',   title: 'Enjoy the Journey',      body: 'Explore remote landscapes, mountain villages and overnight stops without having to organise the expedition logistics yourself.' },
      ],
    },
    quickFacts: [],
    toursSub: 'Handpicked routes, guided convoys, and private or small-group departures.',
    // "Best for" lines + category-page card photos. West & Guria swap a scenery shot
    // for a real expedition-vehicle photo from their own galleries; the tour pages
    // keep their own hero images.
    cardNotes: {
      'west-georgia-overland':          { bestFor: 'diverse landscapes, highland villages and culture.', image: '/images/tours/west-georgia/wg-10.jpg' },
      'east-georgia-overland':          { bestFor: 'an immersive 4×4 expedition across contrasting regions.' },
      'overland-guria-adjara':          { bestFor: 'lush mountains, misty forests and remote villages.', image: '/images/tours/guria-adjara/ga-58.jpg' },
      'vashlovani-overland-expedition': { bestFor: 'dramatic semi-desert terrain and remote wilderness.' },
    },
    helpChoose: {
      heading: 'Group departure or private expedition?',
      body: "On a group departure, several 4×4s travel together in a guided convoy on fixed dates — book a vehicle for your own party or share one with another traveller. Having your own vehicle doesn't make it a private trip. A private expedition is organised exclusively for your party, on dates that suit you.",
      cta: { label: 'Ask About a Private Expedition', href: '/en/contact' },
    },
    toursNote: "About the difficulty labels: they rate each expedition as a whole — long days on rough roads, camping conditions and short walks — and are not a technical driving grade. Physically, overlanding is light. Each tour page describes the driving involved, and we talk you through the route's driving demands before confirming who drives.",
    regions: [
      { slug: 'kakheti',         name: 'Tusheti (Kakheti)',  description: 'The legendary Abano Pass and the remote tower villages of the Tush highlands.',  image: '/images/tours/gio-chanturia-2aGoA1zcWfI-unsplash.jpg' },
      { slug: 'adjara',          name: 'Highland Adjara',    description: 'Forest tracks and remote mountain villages high above the Black Sea coast.',        image: '/images/overlanding-hero.jpg' },
      { slug: 'kakheti',         name: 'Vashlovani',         description: 'Semi-desert badlands, deep canyons, and open savanna — 4x4-only country.',          image: '/images/gallery/overlanding/overlanding-2.jpg' },
      { slug: 'racha-lechkhumi', name: 'Racha',              description: 'Wild river valleys and empty highland roads far from the tourist trail.',           image: '/images/tours/nadav-fima-ULn5jbPuHx8-unsplash.jpg' },
    ],
    difficultyLevels: [],
    seasons: [
      { period: 'Jun – Sep', note: 'All high passes open — the best window for Tusheti and the high mountain roads of Highland Adjara.', type: 'prime' },
      { period: 'May & Oct', note: 'Many routes accessible but conditions vary; mud and early/late snow possible on high passes. Also the ideal, cooler season for the lowland desert tracks of Vashlovani National Park.', type: 'good' },
      { period: 'Nov – Apr', note: 'Most highland passes closed by snow. Winter overlanding in lower elevations possible for experienced operators.', type: 'limited' },
    ],
    practical: [
      { heading: 'Vehicles',       body: "We provide the expedition vehicles — high-clearance 4x4s (Land Cruiser, 4Runner, Xterra, Hilux) with all-terrain tyres, recovery gear, and communication equipment. You don't need to bring or rent your own." },
      { heading: 'Driving & road conditions', body: 'Expect a bit of everything — smooth gravel, unpaved mountain tracks, muddy stretches, and shallow river crossings. You drive in convoy behind our expedition leader, who guides the group through the trickier sections and adapts the plan to the weather, road conditions, and the group\'s driving experience.' },
      { heading: 'Who can drive',  body: 'Drivers need a valid driving licence and must meet the applicable driver requirements; off-road experience helps but isn\'t essential. Sharing a vehicle? Eligible drivers can take turns. Prefer not to drive? Some tours also offer a fully guided option where our guide drives — the tour page shows when it\'s available.' },
      { heading: 'Fuel & supplies', body: 'Remote routes have no petrol stations. We plan fuel stops carefully and carry reserves on longer expeditions.' },
      { heading: 'Accommodation',  body: 'Family guesthouses in highland villages are a real highlight — simple, warm, and often extraordinary food. On the most remote routes we sometimes camp out instead: sleeping in roof-top tents on the vehicles, cooking meals out in the wild, and gathering around the campfire under the stars.' },
      { heading: 'What to pack',   body: 'Warm and waterproof layers, comfortable clothes for long vehicle days, camera, and an adventurous mindset.' },
    ],
    // Category-page FAQ: the essentials only. Each tour page carries its own full
    // FAQ (insurance, payments, packing, facilities, connectivity, etc.).
    faq: [
      { section: 'Driving & Vehicles', q: 'Will I drive the 4×4 myself?', a: '**Yes — that\'s the heart of our overland tours.**\n\nOn a self-drive expedition you drive a 4×4 provided by us, travelling in a guided convoy led by our local expedition leader through mountain passes, rocky trails, river crossings and remote dirt tracks. If you\'re sharing a vehicle, eligible drivers can take turns.\n\nSome tours also offer a **fully guided** option, where our guide drives — each tour page shows whether it\'s available.' },
      { section: 'Driving & Vehicles', q: 'What kind of vehicles do you provide?', a: 'We use capable 4×4 vehicles equipped for mountain roads, rugged off-road trails, and remote expedition travel.\n\nDepending on availability, your vehicle will be a **Toyota 4Runner, Toyota Land Cruiser, Nissan Patrol, Nissan Xterra, or Toyota Hilux** — proper off-road vehicles designed to handle challenging terrain, including routes where low-range four-wheel drive (4L) may be necessary.\n\nWe\'ll provide the specific vehicle details and equipment information before your trip.' },
      { section: 'Driving & Vehicles', q: 'Do I need off-road driving experience?', a: 'You\'ll need a valid driving licence and to meet the applicable driver requirements.\n\nOff-road experience is helpful but not essential — your expedition leader guides the convoy through the trickier sections. We\'ll explain the route\'s driving demands and assess suitability before confirming who can drive.' },
      { section: 'Driving & Vehicles', q: 'Are the roads dangerous?', a: 'Some sections include narrow mountain roads, steep slopes, rocky terrain, and challenging off-road tracks — that\'s part of what makes overlanding exciting!\n\nYou\'ll travel in a guided convoy, with an experienced local expedition leader helping the group navigate the route and make safe driving decisions. We always adapt the route to road conditions, weather, and the group\'s driving abilities.' },
      { section: 'Group, Private & Solo Travel', q: 'Are your overland tours private or group expeditions?', a: 'Both.\n\nA **group departure** is a convoy of 4×4 vehicles travelling together on fixed dates, following the same itinerary and sharing the adventure. You can have a vehicle for your own party or share one with another participant — having your own vehicle doesn\'t mean travelling separately from the group.\n\nA **private expedition** is organised exclusively for you, your family or your friends, on dates that suit you. Contact us with your group size and we\'ll prepare a proposal.' },
      { section: 'Group, Private & Solo Travel', q: 'Can I join alone and share a vehicle?', a: 'Absolutely! Solo travellers are welcome.\n\nIf you\'d prefer not to pay for a vehicle to yourself, you can request to share with another participant. We\'ll help arrange a suitable vehicle-sharing option, subject to availability — and if no travel partner is available, we\'ll contact you to discuss the options before confirming your booking.' },
      { section: 'Group, Private & Solo Travel', q: 'Can my friends and I travel in the same vehicle?', a: 'Of course! If you\'re travelling with 2, 3 or 4 people, you can book a vehicle together and benefit from the corresponding per-person rate.\n\nYou\'ll share the same vehicle throughout the expedition while travelling as part of the larger group.' },
      { section: 'On the Expedition', q: 'How physically demanding are the expeditions?', a: '**Overlanding is easy in terms of physical activity.**\n\nYou won\'t need special fitness or hiking experience. Most of the adventure takes place in the 4×4, with short hikes and relaxed walks to viewpoints, villages and landmarks.\n\nThe main challenges are the rough roads and basic camping conditions rather than physical exertion.' },
      { section: 'On the Expedition', q: 'Where do we sleep — and do I need camping gear?', a: 'Depending on the route, nights are spent in family guesthouses, hotels, and wild camps — each tour page lists the details.\n\nFor camping nights we provide the essential gear, including tents, sleeping bags, sleeping mats, and a fully equipped camp kitchen. Facilities at wild camps are basic.' },
      { section: 'On the Expedition', q: 'What is the best time of year for overlanding in Georgia?', a: 'It depends on the route. High mountain roads are generally accessible during the warmer months — July, August, and September are usually best, with June and October also possible depending on conditions. Lowland and semi-desert routes are often most pleasant in spring and autumn.\n\nEach tour page lists its season and departure dates.' },
      { section: 'Booking', q: 'How do I book an expedition?', a: 'Choose your tour and preferred departure date and submit a booking request through our website.\n\nLet us know how many people are travelling, whether you\'d like your own vehicle or prefer to share, and any special requests.\n\nOur team will contact you to confirm availability, vehicle arrangements, pricing, and the next steps. **No payment is required when submitting your initial request.**' },
      { section: 'Booking', q: 'Where can I find the full trip details?', a: 'Every tour page has its own detailed FAQ for that route — what to pack, facilities, connectivity, insurance, payments, cancellation terms and more.\n\nStill have a question? Just get in touch and we\'ll be happy to help.' },
    ],
    bottomCta: {
      eyebrow: 'Tailor-Made Overlanding',
      heading: 'Your Route. Your Convoy.',
      description: "Looking for an expedition beyond our scheduled departures? Tell us your travel dates, group size and the regions you'd love to explore. We'll help plan a private self-drive expedition around your group.",
      buttonLabel: 'Plan My Private Expedition',
    },
  },

  // ── MIXED TOURS ────────────────────────────────────────────────────────────
  {
    slug: 'mixed-tours',
    name: 'Mixed Tours',
    tagline: 'Trekking, culture, wine, history — the full Georgia experience in one journey.',
    heroImage: '/images/georgia-hero.avif',
    metaTitle: 'Mixed Adventure Tours in Georgia',
    metaDescription: 'Multi-activity tours in Georgia combining trekking, culture, wine, history and adventure. The best of Georgia on private tours with local guides.',
    categoryTag: 'Mixed Tours',
    gallery: [
      '/images/activities/mixed-tours.jpg',
      '/images/georgia-hero.avif',
      '/images/tours/gio-chanturia-2aGoA1zcWfI-unsplash.jpg',
      '/images/tours/tomas-malik-EtvlvO4cF5I-unsplash.jpg',
      '/images/tours/andrew-rusinas-aFFKmsFoldc-unsplash.jpg',
      '/images/tours/jason-gardner-LU-o3CbeZhU-unsplash.jpg',
    ],
    intro: `Georgia rewards the curious. A single journey can take you from high-mountain glaciers to sun-drenched vineyards, from ancient cave monasteries carved into cliffsides to rooftop bars in Tbilisi's Old Town. Mixed tours are designed for travellers who don't want to choose — they want the mountains AND the culture, the adventure AND the food, the wild landscapes AND the ancient history. We combine the activities we know best into itineraries that show you what makes Georgia genuinely extraordinary, led by guides who love every part of it.`,
    whyUs: [
      'Deep knowledge of both adventure and cultural Georgia — we design itineraries that do justice to both.',
      'Private tours mean flexibility: if something sparks your interest, we can spend more time there.',
      'One guide, one team, one seamless journey — no handoffs, no coordination headaches.',
    ],
    quickFacts: [
      { icon: 'difficulty', label: 'Difficulty range',  value: 'Gentle cultural walks → Active multi-day adventures' },
      { icon: 'clock',      label: 'Typical length',    value: '4–14 days' },
      { icon: 'calendar',   label: 'Best season',       value: 'Apr–Oct (year-round for city-focused tours)' },
      { icon: 'fitness',    label: 'Fitness needed',    value: 'Varies — we match the active days to your group' },
      { icon: 'check',      label: 'Usually included',  value: 'Guide, transport, accommodation, most meals, all activities' },
    ],
    regions: [
      { slug: 'samegrelo',             name: 'Svaneti',        description: 'Tower villages, glaciers, and trekking combined with mountain culture.',           image: '/images/svaneti.jpg' },
      { slug: 'kakheti',             name: 'Kakheti',        description: 'Wine country, monasteries, and vineyard landscapes of east Georgia.',              image: '/images/tours/gio-chanturia-2aGoA1zcWfI-unsplash.jpg' },
      { slug: 'tbilisi',             name: 'Tbilisi',        description: 'The beating heart of Georgia — Old Town, Narikala, sulphur baths, and incredible food.', image: '/images/georgia-hero.avif' },
      { slug: 'samtskhe-javakheti',  name: 'Samtskhe-Javakheti', description: 'Vardzia cave monastery, Akhaltsikhe fortress, and dramatic volcanic plateaus.', image: '/images/tours/jason-gardner-LU-o3CbeZhU-unsplash.jpg' },
    ],
    difficultyLevels: [
      { level: 'Easy',        description: 'Cultural days, scenic drives, short walks. Active elements optional.',                                          experience: 'Anyone. Ideal for parties with varied fitness levels.' },
      { level: 'Moderate',    description: 'Half-day hikes, full active days, some elevation gain mixed with cultural visits.',                            experience: 'Comfortable walking for several hours. General fitness.' },
      { level: 'Challenging', description: 'Full trekking days combined with cultural immersion — genuinely active journeys.',                             experience: 'Good hiking fitness for the active components.' },
    ],
    seasons: [
      { period: 'May – Oct', note: 'The widest range of activities possible. Mountain regions open, weather reliable for outdoor activities.', type: 'prime' },
      { period: 'Nov – Apr', note: 'City, wine region, and monastery tours work beautifully. Mountain and trekking elements are limited.', type: 'good' },
      { period: 'Dec – Feb', note: 'Excellent for cultural tours with fewer crowds. Snow adds drama to monastery and fortress visits.', type: 'good' },
    ],
    practical: [
      { heading: 'Pacing',          body: 'Mixed tours are designed with recovery days and flexibility built in. We don\'t rush from site to site — every stop gets the time it deserves.' },
      { heading: 'Accommodation',   body: 'A mix of boutique guesthouses, family homes, and comfortable hotels depending on the region. We brief you on each before departure.' },
      { heading: 'Food & wine',     body: 'Georgian hospitality is extraordinary. Expect long, generous meals, natural wine (especially in Kakheti), and more khinkali than you think you can eat.' },
      { heading: 'Group size',      body: 'Mixed tours work best with 2–8 travelers. Every departure is private — your group only — so we stay flexible and genuinely local.' },
    ],
    faq: [
      { q: 'What does "mixed" mean exactly?',          a: 'It means we combine different types of activity and experience in one itinerary — trekking, cultural sightseeing, food experiences, wine tasting, village stays, and more — rather than focusing on one activity type.' },
      { q: 'Can you design a custom mixed itinerary?', a: 'Yes — this is one of our specialities. Tell us your dates, group size, interests, and fitness levels and we\'ll design something around you.' },
      { q: 'Is wine always included?',                 a: 'Not always, but we can always add wine tasting and vineyard visits if that\'s important to your group — especially in Kakheti, home of the world\'s oldest winemaking tradition.' },
      { q: 'Are mixed tours suitable for families?',   a: 'Yes — mixed tours are often the best option for families because the activity level can be adjusted each day to suit everyone.' },
    ],
  },

  // ── SUMMIT EXPERIENCE ──────────────────────────────────────────────────────
  {
    slug: 'summit-experience',
    name: 'Summit Experience',
    tagline: 'Explore Georgia\'s high mountains with qualified mountain guides. From your first alpine experience to technical summit ascents, our expeditions combine professional guidance, thoughtful preparation and a safety-focused approach.',
    heroImage: '/images/activities/summit/summit-8.jpg',
    heroPosition: 'center 58%',
    heroAlt: 'Two climbers resting on a snowy ridge at sunrise above a sea of clouds',
    metaTitle: 'Summit & Mountaineering Tours in Georgia',
    metaDescription: 'Guided summit ascents in Georgia: Mount Kazbek (5,054 m), Tetnuldi, Ushba. Experienced high-altitude guides. From acclimatisation treks to full mountaineering.',
    categoryTag: 'Summit Experience',
    gallery: [
      '/images/activities/summit/summit-1.jpg',
      '/images/activities/summit/summit-2.jpg',
      '/images/activities/summit/summit-3.jpg',
      '/images/activities/summit/summit-4.jpg',
      '/images/activities/summit/summit-5.jpg',
      '/images/activities/summit/summit-6.jpg',
      '/images/activities/summit/summit-7.jpg',
      '/images/activities/summit/summit-8.jpg',
      { src: '/images/tours/summit/chaukhi-horses-luggage.jpg', alt: 'Horses carrying camp equipment below the Chaukhi peaks', caption: 'Chaukhi Massif' },
      { src: '/images/tours/summit/chaukhi-camp-night.jpg', alt: 'Base camp at dusk beneath the Chaukhi Massif', caption: 'Chaukhi Massif' },
      { src: '/images/tours/summit/chaukhi-ridge-scramble-group.jpg', alt: 'A group scrambling up a rocky Chaukhi ridge', caption: 'Chaukhi Massif' },
      { src: '/images/tours/summit/chaukhi-climber-helmet.jpg', alt: 'A helmeted climber moving up steep rock', caption: 'Chaukhi Massif' },
      { src: '/images/tours/summit/chaukhi-camp-cloud-sea.jpg', alt: 'The dining tent at base camp above a sea of clouds', caption: 'Chaukhi Massif' },
      { src: '/images/tours/summit/chaukhi-cloud-sea-snow.jpg', alt: 'A roped team crossing snow above a valley filled with cloud', caption: 'Chaukhi Massif' },
      { src: '/images/tours/summit/chaukhi-snow-rest-view.jpg', alt: 'Resting on the snow with Mt Kazbek and a sea of clouds behind', caption: 'Chaukhi Massif' },
      { src: '/images/tours/summit/chaukhi-snow-rest-poles.jpg', alt: 'Climbers taking a break on a snowfield high above the valley', caption: 'Chaukhi Massif' },
      { src: '/images/tours/summit/chaukhi-rock-tower.jpg', alt: 'A jagged rock tower of the Chaukhi Massif', caption: 'Chaukhi Massif' },
      { src: '/images/tours/summit/chaukhi-walls-morning.jpg', alt: 'The rocky walls of the Chaukhi Massif with June snow in the couloirs', caption: 'Chaukhi Massif' },
      { src: '/images/tours/summit/chaukhi-approach-dawn.jpg', alt: 'Climbers setting off at dawn towards the Chaukhi peaks', caption: 'Chaukhi Massif' },
      { src: '/images/tours/summit/chaukhi-roped-belay.jpg', alt: 'Looking down a roped pitch beside the Chaukhi walls', caption: 'Chaukhi Massif' },
      { src: '/images/tours/summit/chaukhi-alpenglow.jpg', alt: 'Evening alpenglow on the Chaukhi peaks', caption: 'Chaukhi Massif' },
      { src: '/images/tours/summit/chaukhi-roped-climb-mist.jpg', alt: 'A roped climber on rock with misty snow slopes below', caption: 'Chaukhi Massif' },
    ],
    intro: `The Greater Caucasus offers some of Europe's most remarkable mountaineering experiences — from the glaciated slopes of Mount Kazbek to the dramatic rock towers of the Chaukhi Massif.

For us, mountaineering is about more than reaching a summit. It is about preparation, learning, sound decisions and respect for the mountains.

We combine local route knowledge with professional guiding practices, structured preparation and careful assessment of each group's abilities. Whether you're taking your first steps into alpine climbing or building on existing experience, we'll help you choose an expedition suited to your skills and ambitions.`,
    introHeading: 'Beyond the Summit',
    whyUs: [
      { title: 'Professional Mountain Guides', body: 'Qualified local guides, including IFMGA-certified leadership on designated expeditions.' },
      { title: 'Prepared for the Mountain', body: 'Participant screening, suitable acclimatization and route-specific preparation.' },
      { title: 'Safety-Focused Decisions', body: 'Weather, terrain and group readiness guide every summit decision.' },
    ],
    howItWorks: {
      eyebrow: 'Our approach',
      heading: 'How We Approach the Mountains',
      sub: 'Professional preparation, clear expectations and responsible decisions — from the first briefing to the final descent.',
      steps: [
        { icon: 'clipboardCheck', title: 'Before the Climb', body: 'We review experience, fitness and technical readiness before confirming a suitable objective.' },
        { icon: 'graduationCap', title: 'Preparation & Training', body: 'Route-specific briefings, acclimatization and practical skills training where required.' },
        { icon: 'shieldCheck', title: 'On the Mountain', body: 'Guides assess terrain, weather, equipment and group conditions throughout the expedition.' },
        { icon: 'radioTower', title: 'Safety & Responsibility', body: 'Clear group rules, communication procedures and emergency response planning.' },
      ],
    },
    toursSub: 'Real routes, honest difficulty ratings, private and selected small-group expeditions.',
    cardDetails: {
      'chaukhi-mountaineering-camp': {
        hook: 'An eight-day alpine mountaineering camp led by an IFMGA-certified mountain guide, combining practical technical training with three guided summit objectives.',
        requirement: 'Rock climbing experience required',
      },
    },
    quickFacts: [
      { icon: 'difficulty', label: 'Difficulty range',  value: 'Acclimatisation treks → Technical alpine ascents' },
      { icon: 'clock',      label: 'Typical length',    value: '5–12 days including acclimatisation' },
      { icon: 'calendar',   label: 'Best season',       value: 'Season varies by mountain & route' },
      { icon: 'fitness',    label: 'Fitness needed',    value: 'Excellent fitness and prior high-altitude experience recommended' },
      { icon: 'check',      label: 'Usually included',  value: 'Guide, permits, base camp support, technical equipment guidance' },
    ],
    regions: [
      { slug: 'mtskheta-mtianeti',   name: 'Kazbegi',  description: 'Mount Kazbek (5,054 m) — the iconic Caucasus summit and Georgia\'s most sought-after high peak.',   image: '/images/kazbegi.jpg' },
      { slug: 'samegrelo',   name: 'Svaneti',  description: 'Tetnuldi, Ushba, Shkhara — world-class alpine objectives above the tower villages of Mestia.',      image: '/images/svaneti.jpg' },
      { slug: 'racha-lechkhumi', name: 'Racha', description: 'Lesser-known high summits with dramatic approaches through remote mountain terrain.',             image: '/images/tours/nadav-fima-ULn5jbPuHx8-unsplash.jpg' },
    ],
    difficultyLevels: [
      { level: 'Easy',        description: 'Non-technical mountain walks, acclimatization hikes and viewpoints without a technical summit ascent.',                                                                                  experience: 'Good general fitness. Previous trekking experience helpful.' },
      { level: 'Moderate',    description: 'Guided ascents with limited technical terrain — some snow, scree or easy scrambling, at a lower altitude or with shorter summit days.',                                                     experience: 'Good fitness and mountain hiking experience. Any basic technique needed is taught on the trip.' },
      { level: 'Challenging', description: 'Demanding expeditions such as the high-altitude glacier ascent of Mount Kazbek or technical alpine rock routes in the Chaukhi Massif — long days, altitude or exposure, and conditions that can change fast.', experience: 'Excellent fitness. Requirements differ by expedition (e.g. rock climbing experience for Chaukhi) — check each tour page.' },
    ],
    difficultySub: 'Difficulty depends on endurance, altitude, technical terrain, exposure, conditions and the experience required — so a glacier ascent and a rock route can both be challenging in different ways. Each tour page lists its own requirements.',
    seasons: [
      { period: 'Jul – Aug',  note: 'Optimal summit windows. Highest chance of stable weather and good snow conditions on glacier routes.', type: 'prime' },
      { period: 'Jun & Sep',  note: 'Route-dependent. June suits rocky routes such as the Chaukhi Massif, where frozen morning snow in the couloirs makes movement easier and rockfall is less likely; on high glacier routes early-season snow may persist, and September can bring early autumn storms.', type: 'good' },
      { period: 'Oct – May',  note: 'High summits not recommended. Winter mountaineering is a specialist undertaking — not offered in our standard programme.', type: 'limited' },
    ],
    practical: [
      { heading: 'Acclimatisation', body: 'All summit programmes include dedicated acclimatisation days. We will not rush a summit attempt. Your guide will assess readiness at every stage.' },
      { heading: 'Altitude',        body: 'Kazbek reaches 5,054 m. Altitude sickness is a real risk above 3,500 m. Prior high-altitude experience is strongly recommended and must be declared.' },
      { heading: 'Equipment',       body: 'Technical mountaineering equipment (crampons, ice axes, harnesses, ropes, helmets) is required and can be hired. Quality boots are essential — do not compromise on footwear.' },
      { heading: 'Permits',         body: 'Some areas require border zone permits. We arrange all necessary paperwork as part of the package.' },
      { heading: 'Fitness',         body: 'Pre-trip preparation is critical. We recommend a structured training programme in the months before departure and will share guidelines on request.' },
    ],
    faq: [
      { q: 'Can a beginner climb Kazbek?',            a: 'Kazbek is non-technical but serious. A fit beginner with good preparation, a strong guide, and proper acclimatisation can succeed — but it should not be underestimated. Prior trekking at altitude (3,000 m+) is strongly recommended.' },
      { q: 'What is the success rate for Kazbek?',   a: 'With proper preparation and good conditions, most well-prepared clients reach the summit. Weather and altitude sickness are the main reasons for turnaround. We never push beyond safe limits.' },
      { q: 'What equipment do I need?',               a: 'Mountaineering boots, crampons, ice axe, harness, helmet, warm sleeping bag, and layered clothing system. We provide a full kit list and can hire most equipment in Tbilisi or Kazbegi.' },
      { q: 'How long does a Kazbek ascent take?',    a: 'A standard programme is 6–8 days including travel, acclimatisation, and one or two summit attempts depending on conditions.' },
      { q: 'Are there easier summit options?',        a: 'Yes — we run acclimatisation treks to Kazbek base camp (Meteo Station, ~3,650 m) that give the high-mountain experience without the full summit commitment.' },
    ],
  },

  // ── CLIMBING ───────────────────────────────────────────────────────────────
  {
    slug: 'climbing',
    name: 'Climbing',
    tagline: 'Georgia\'s limestone walls and mountain crags — a climber\'s secret waiting to be discovered.',
    heroImage: '/images/activities/climbing/climbing-hero.jpg',
    metaTitle: 'Rock Climbing Tours in Georgia',
    metaDescription: 'Guided rock climbing in Georgia: sport climbing, trad, and big wall near Tbilisi and across the Caucasus. All levels from beginner to advanced.',
    categoryTag: 'Climbing',
    gallery: [
      '/images/activities/climbing/climbing-1.jpg',
      '/images/activities/climbing/climbing-2.jpg',
      '/images/activities/climbing/climbing-3.jpg',
      '/images/activities/climbing/climbing-4.jpg',
      '/images/activities/climbing/climbing-5.jpg',
      '/images/activities/climbing/climbing-6.jpg',
      '/images/activities/climbing/climbing-7.jpg',
      '/images/activities/climbing/climbing-8.jpg',
    ],
    intro: `Georgia is a sleeping giant for rock climbers. The country's limestone and granite walls have hosted climbers for decades, but the rest of the world is only just catching up. Tbilisi's immediate surroundings offer accessible sport climbing crags with routes from 4 to 8a. Further afield, the Caucasus throws up serious objectives — multi-pitch routes on granite towers, traditional climbing in remote gorges, and big walls that have seen only a handful of ascents. Whether you're a beginner wanting your first time on rock or an experienced climber looking for new terrain, Georgia has something that will surprise you.`,
    whyUs: [
      'Certified climbing guides with first-ascent knowledge of local crags and the Caucasus big walls.',
      'All equipment provided — ropes, harnesses, helmets, quick draws.',
      'Teaching sessions for beginners through to multi-pitch guidance for experienced climbers.',
    ],
    quickFacts: [
      { icon: 'difficulty', label: 'Difficulty range',  value: 'Beginner intro sessions → Advanced multi-pitch routes' },
      { icon: 'clock',      label: 'Typical length',    value: 'Half-day intro to multi-day climbing trips' },
      { icon: 'calendar',   label: 'Best season',       value: 'Mar–Jun & Sep–Nov (spring/autumn); high crags Jul–Aug' },
      { icon: 'fitness',    label: 'Fitness needed',    value: 'Upper body strength helpful; technique taught from scratch' },
      { icon: 'check',      label: 'Usually included',  value: 'Guide, all hardware, instruction, transport to crag' },
    ],
    regions: [
      { slug: 'tbilisi',   name: 'Tbilisi area',     description: 'Accessible sport climbing crags within an hour of the city. Great for day sessions.',    image: '/images/georgia-hero.avif' },
      { slug: 'mtskheta-mtianeti',   name: 'Kazbegi',          description: 'Granite walls and multi-pitch routes beneath the shadow of Kazbek.',                     image: '/images/kazbegi.jpg' },
      { slug: 'samegrelo',   name: 'Svaneti',          description: 'Big walls and virgin granite in one of the world\'s most spectacular mountain settings.', image: '/images/svaneti.jpg' },
      { slug: 'adjara',    name: 'Adjara',           description: 'Coastal limestone crags and gorge walls with a backdrop of the Black Sea.',              image: '/images/tours/zviad-pharsenadze--cIcGJX4Gxk-unsplash.jpg' },
    ],
    difficultyLevels: [
      { level: 'Easy',        description: 'Intro sessions on low-angle sport routes. Learning to clip, belay, and move on rock.',                            experience: 'No experience needed. Anyone 8+ in reasonable health.' },
      { level: 'Moderate',    description: 'Leading sport routes (5–6c), multi-pitch on well-bolted lines, anchor building.',                               experience: 'Some prior climbing or bouldering experience. Good general fitness.' },
      { level: 'Challenging', description: 'Hard sport and trad routes (7a+), multi-pitch wilderness climbing, exposed ridges.',                             experience: 'Strong climbing fitness, leading ability, prior multi-pitch experience.' },
    ],
    seasons: [
      { period: 'Mar – Jun & Sep – Nov', note: 'Ideal for lower crags and Tbilisi-area sport climbing. Mild temperatures, good rock friction.', type: 'prime' },
      { period: 'Jul – Aug',             note: 'Hot at lower crags — better for high-altitude routes in Kazbegi and Svaneti where temperatures are pleasant.', type: 'good' },
      { period: 'Dec – Feb',             note: 'Possible on south-facing crags in good weather, but cold and short days limit the experience.', type: 'limited' },
    ],
    practical: [
      { heading: 'Equipment',       body: 'All hardware provided — ropes, harnesses, helmets, shoes (sizes available), quick draws, and cams for trad routes. Bring your own shoes if you have them.' },
      { heading: 'Footwear',        body: 'Climbing shoes make a significant difference. We have a hire fleet, but if you own shoes, bring them.' },
      { heading: 'Sun & heat',      body: 'Many Georgian crags face south. Bring sun protection, plenty of water, and plan rest breaks in shade on hot days.' },
      { heading: 'Multi-pitch',     body: 'Multi-pitch routes in the Caucasus are genuinely remote — guides carry emergency gear and communication equipment.' },
    ],
    faq: [
      { q: 'I\'ve never climbed before — can I try?',    a: 'Yes — our intro sessions are designed specifically for first-timers. You\'ll be on rock within the first hour, with full instruction on movement, safety, and equipment.' },
      { q: 'Do I need my own gear?',                     a: 'No — all equipment is provided. If you have your own climbing shoes or harness, bring them; otherwise we have everything you need.' },
      { q: 'Are there routes for experienced climbers?', a: 'Yes — Georgia has everything from well-bolted sport climbing to challenging trad and big wall objectives that will interest even experienced alpinists.' },
      { q: 'Is climbing safe?',                          a: 'All sessions are guided by certified instructors. Risk is managed through equipment checks, route selection, and continuous supervision. Like all adventure activities, it carries inherent risk that we manage professionally.' },
      { q: 'Can I combine climbing with other activities?', a: 'Yes — climbing pairs especially well with trekking and summit experiences. Ask about combined itineraries in Kazbegi or Svaneti.' },
    ],
  },

  // ── WINTER (Gudauri ski & snowboard lessons) ───────────────────────────────
  // Sells lessons with our own instructor team — the page swaps the tour grid
  // for lesson packages + an on-page booking request form (see WinterLessons).
  {
    slug: 'winter',
    name: 'Ski & Snowboard',
    tagline: 'Private ski and snowboard lessons in Gudauri with our own local instructors — book your lesson right here.',
    heroImage: '/images/activities/winter.jpg',
    heroAlt: 'Skier carving past snow-covered mountain cabins',
    heroPosition: 'center 35%',
    metaTitle: 'Ski & Snowboard Lessons in Gudauri — Private Instructors',
    metaDescription: 'Book private ski and snowboard lessons in Gudauri, Georgia. Local instructors for all levels, kids lessons and kids ski groups. 2 h, 3 h or full day — meet anywhere on the mountain.',
    categoryTag: 'Winter',
    gallery: [],
    heroChips: [
      { icon: 'calendar',      label: 'Season: late Dec – early Apr' },
      { icon: 'graduationCap', label: 'All levels, ages 3+' },
      { icon: 'pin',           label: 'Gudauri — we meet you anywhere' },
    ],
    heroCtas: [
      { label: 'Book a lesson',     href: '#act-book' },
      { label: 'See lessons & prices', href: '#act-lessons' },
    ],
    introHeading: 'Learn to ride in Georgia\'s best-known ski resort',
    intro: `Gudauri sits on the Greater Caucasus watershed, about two hours\' drive from Tbilisi. Wide, open, mostly treeless slopes, reliable snow and plenty of sunshine make it one of the friendliest places in the region to learn — and a playground for good skiers and riders once you are ready to explore.

Our instructors are part of the Adventure Experts Georgia team: local mountain people who ski and ride here every winter. Choose a private lesson for yourself, your family or friends, a gentle session for your kids, or a multi-morning ski course for children. Pick your date and lesson below, send the request, and we confirm within a few hours.`,
    whyUs: [
      { title: 'Our own team',            body: 'Your instructor works for us — no subcontracting, one point of contact from booking to the last run.' },
      { title: 'We meet you where you are', body: 'At your hotel, the gondola or any spot in Gudauri that suits you.' },
      { title: 'Only 30% to book',        body: 'Secure your lesson with a 30% deposit; pay the rest on the day.' },
      { title: 'More than lessons',       body: 'Transfers from Tbilisi, equipment rental and lift-pass help on request — and summer adventures when the snow melts.' },
    ],
    howItWorks: {
      eyebrow: 'How booking works',
      heading: 'From request to first turn',
      steps: [
        { icon: 'clipboardCheck', title: 'Choose your lesson', body: 'Pick the lesson, date, length and group size — the price updates as you go.' },
        { icon: 'check',          title: 'We confirm',        body: 'We match you with an instructor and confirm availability, usually within 3 hours.' },
        { icon: 'shieldCheck',    title: 'Pay 30% deposit',   body: 'We send a secure payment link for the deposit. The balance is paid on the day.' },
        { icon: 'pin',            title: 'Meet your instructor', body: 'At your hotel, the gondola or any agreed spot in Gudauri — ready to ride.' },
      ],
    },
    quickFacts: [
      { icon: 'calendar',      label: 'Season',            value: 'Late December – early April (snow dependent)' },
      { icon: 'graduationCap', label: 'Levels',            value: 'First timers to advanced & off-piste technique' },
      { icon: 'clock',         label: 'Lesson length',     value: '2 h, 3 h or full day (6 h incl. lunch)' },
      { icon: 'check',         label: 'Group size',        value: 'Up to 6 people of the same level (snowboard up to 4)' },
      { icon: 'pin',           label: 'Meeting point',     value: 'Anywhere in Gudauri — your hotel, the gondola or the slope' },
      { icon: 'car',           label: 'Getting there',     value: 'About 120 km / 2 h from Tbilisi — transfers on request' },
    ],
    regions: [],
    difficultyLevels: [],
    seasons: [
      { period: 'Jan – Mar',         note: 'The heart of the season — the most reliable snow cover across the whole resort and the best conditions for every level.', type: 'prime' },
      { period: 'Late Dec & early Apr', note: 'Season opening and spring skiing. Conditions depend on the year\'s snowfall; spring brings soft snow, sunshine and quieter slopes.', type: 'good' },
      { period: 'Mid Apr – mid Dec', note: 'No lessons — the lifts are closed for skiing. Come back in summer for trekking, summits and canyoning.', type: 'limited' },
    ],
    practical: [
      { heading: 'Getting to Gudauri',   body: 'Gudauri is on the Georgian Military Highway, roughly 2 hours by car from Tbilisi. In heavy snowfall the road above Gudauri can close, but the resort itself stays reachable most days. We can arrange a transfer — just ask when you book.' },
      { heading: 'Lift pass',            body: 'Lift passes are not included in the lesson price. Everyone who uses the lifts needs one — please buy it before your lesson starts so you don\'t lose lesson time.' },
      { heading: 'Equipment',            body: 'Bring your own or rent in Gudauri. Rental is not included in the lesson price, but we can reserve it for you. Allow up to an hour for fitting — ideally pick it up the evening before.' },
      { heading: 'Helmets',              body: 'Helmets are mandatory for all children in lessons and strongly recommended for adults.' },
      { heading: 'What to wear',         body: 'Waterproof jacket and trousers, warm layers, gloves or mittens, goggles or sunglasses, sunscreen and lip balm. It can be –20 °C at the top in mid-winter and well above zero in spring sun.' },
      { heading: 'Insurance',            body: 'Make sure your travel insurance covers skiing / snowboarding on piste (and off-piste, if you plan to go there).' },
    ],
    faq: [
      { q: 'How much does a lesson cost?',              a: 'Private lessons start at 285 ₾ for 2 hours. The price is for the instructor, so it covers the whole group — the more of you share a lesson, the less each person pays. Full price table is in the Lessons & prices section above.' },
      { q: 'How do I pay?',                             a: 'After we confirm your lesson we send a secure payment link for a 30% deposit. The remaining 70% is paid on the day of the lesson.' },
      { q: 'What is your cancellation policy?',          a: 'Cancel more than 72 hours before your lesson and we refund your deposit in full. Within 72 hours the deposit is non-refundable. If the lifts are closed because of weather, we move your lesson to another day or refund you.' },
      { q: 'Can people of different levels share a lesson?', a: 'Private lessons work best when everyone is at a similar level. If your group has mixed levels, we recommend separate lessons — tell us in the booking form and we will suggest the best set-up.' },
      { q: 'From what age can children take lessons?',   a: 'Kids private ski lessons from age 3 (ages 3–4 one child per instructor), snowboard from about 7. Kids ski groups are for children aged 5–12.' },
      { q: 'Where do we meet the instructor?',           a: 'Wherever suits you in Gudauri — your hotel, the gondola base station or another agreed spot. Add it to your booking and we confirm the exact place.' },
      { q: 'Are lift pass and equipment included?',      a: 'No — lessons cover the instructor only. We can arrange equipment rental, lift passes and transfers from Tbilisi on request; tick what you need in the booking form and we will send a quote.' },
    ],
    bottomCta: {
      eyebrow: 'Planning a winter trip?',
      heading: 'Lessons, transfers and more — we can plan it all',
      description: 'Tell us your dates and we will put together lessons, transfers from Tbilisi, rental and a few days in the mountains around Gudauri and Kazbegi.',
      buttonLabel: 'Plan my winter trip',
    },
  },
]

export function getActivityBySlug(slug: string): ActivityData | undefined {
  return ACTIVITIES_DATA.find(a => a.slug === slug)
}
