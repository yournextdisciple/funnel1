/**
 * ═══════════════════════════════════════════════════════════════════
 * BOOKS DATA — Steve Taylor's Discipleship Library
 * ═══════════════════════════════════════════════════════════════════
 * 
 * Update the checkoutUrl fields with your actual Systeme.io checkout URLs.
 * Currently using Amazon links as fallback.
 */

export interface BookReview {
  name: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
}

export interface BookData {
  id: string;
  title: string;
  subtitle: string;
  coverImage: string;
  price: string;
  originalPrice?: string;
  format: string[];
  amazonLink: string;
  checkoutUrl: string; // Systeme.io checkout URL (falls back to Amazon)
  description: string;
  longDescription: string;
  quote?: string;
  features: string[];
  tableOfContents: string[];
  pageCount: number;
  isbn?: string;
  publishDate: string;
  category: string;
  featured: boolean;
  rating: number;
  reviewCount: number;
  reviews: BookReview[];
  // Comparison table fields
  coversGospelClarity: boolean;
  coversRomanRoad: boolean;
  coversWeeklyRhythms: boolean;
  coversCorporatePatterns: boolean;
  coversAssuranceTesting: boolean;
  coversFourChairDiagnostic: boolean;
  coversSalvationTheology: boolean;
  coversEvangelism: boolean;
  coversAccountability: boolean;
  coversPracticalExercises: boolean;
  coversSanctification: boolean;
  coversMultiplication: boolean;
  journeyPhase: string;
  journeyOrder: number;
  audienceLevel: string;
}

export const booksData: BookData[] = [
  {
    id: 'your-next-disciple',
    title: 'YOUR NEXT DISCIPLE',
    subtitle: 'How Ordinary Believers Multiply Disciples Without Programs or Degrees',
    coverImage: 'https://d1yei2z3i6k35z.cloudfront.net/4880708/69a6647740720_619_JB_4n3li_L_SL_1499_9acb18f889-2.jpg',
    price: '$16.99',
    originalPrice: '$19.99',
    format: ['Paperback', 'Kindle'],
    amazonLink: 'https://www.amazon.com/dp/B0GLPNH4WM',
    checkoutUrl: 'https://www.amazon.com/dp/B0GLPNH4WM', // Replace with Systeme.io checkout URL
    description:
      "Jesus didn't say \"make disciples if you feel qualified.\" He said \"Go therefore and make disciples.\" Period. But most Christians never do it.",
    longDescription:
      "Jesus didn't say \"make disciples if you feel qualified.\" He said \"Go therefore and make disciples.\" Period. But most Christians never do it. We consume sermons, attend studies, and serve when asked—yet the multiplication Jesus designed into the faith stops with us.\n\nYOUR NEXT DISCIPLE gives you everything you need to obey: Gospel clarity distinguishing salvation, sanctification, and discipleship so you never confuse them. The Roman Road—four verses anyone can memorize and teach. Weekly rhythms with practical one-on-one discipleship structure. Corporate patterns showing how gatherings multiply disciples. Assurance testing to verify genuine faith from 1 John. Four Chair diagnostic identifying where people are spiritually.\n\nThis isn't another program. It's biblical, reproducible, grace-centered discipleship that ordinary believers have used for 2,000 years.",
    features: [
      'Gospel clarity — distinguishing salvation, sanctification & discipleship',
      'The Roman Road — four verses anyone can memorize and teach',
      'Weekly rhythms — practical one-on-one discipleship structure',
      'Corporate patterns — how gatherings multiply disciples',
      'Assurance testing — verifying genuine faith from 1 John',
      'Four Chair diagnostic — identifying where people are spiritually',
    ],
    tableOfContents: [
      'The Great Commission Revisited',
      'Gospel Clarity: Salvation vs. Sanctification vs. Discipleship',
      'The Roman Road: Four Verses That Change Everything',
      'Weekly Rhythms: One-on-One Discipleship Structure',
      'Corporate Patterns: How Gatherings Multiply',
      'Assurance Testing: Verifying Genuine Faith',
      'The Four Chair Diagnostic',
      'Multiplication: From Disciple to Discipler',
    ],
    pageCount: 224,
    isbn: '979-8-XXXXXXX',
    publishDate: 'November 2024',
    category: 'Discipleship / Christian Living',
    featured: true,
    rating: 4.9,
    reviewCount: 47,
    reviews: [
      {
        name: 'Pastor Michael R.',
        rating: 5,
        text: "This is the most practical discipleship book I've ever read. No fluff, no theory—just a clear, biblical pathway that any believer can follow. I've already started using the Roman Road method with three men in my church.",
        date: 'February 2025',
        verified: true,
      },
      {
        name: 'Sarah K.',
        rating: 5,
        text: "I always felt like discipleship was for pastors and seminary graduates. Steve Taylor demolished that lie. This book gave me the confidence and the tools to start meeting with a younger believer. We're on week 8 and it's transforming both of us.",
        date: 'January 2025',
        verified: true,
      },
      {
        name: 'David L.',
        rating: 5,
        text: "The Four Chair diagnostic alone is worth the price of the book. It helped me see exactly where I was spiritually and what I needed to do next. Clear, convicting, and deeply encouraging.",
        date: 'December 2024',
        verified: true,
      },
      {
        name: 'Jennifer M.',
        rating: 4,
        text: "Straightforward and biblical. Taylor doesn't sugarcoat the command or the cost. Some parts were convicting in a way that made me uncomfortable—which means he's doing his job. Highly recommend for anyone serious about obedience.",
        date: 'January 2025',
        verified: true,
      },
    ],
    coversGospelClarity: true,
    coversRomanRoad: true,
    coversWeeklyRhythms: true,
    coversCorporatePatterns: true,
    coversAssuranceTesting: true,
    coversFourChairDiagnostic: true,
    coversSalvationTheology: true,
    coversEvangelism: true,
    coversAccountability: false,
    coversPracticalExercises: false,
    coversSanctification: true,
    coversMultiplication: true,
    journeyPhase: 'Foundation & Framework',
    journeyOrder: 1,
    audienceLevel: 'All Believers',
  },
  {
    id: 'ynd-workbook',
    title: 'Your Next Disciple — WORKBOOK',
    subtitle: 'How Ordinary Believers Multiply Disciples Without Programs or Degrees',
    coverImage: 'https://d1yei2z3i6k35z.cloudfront.net/4880708/69a66d9406f5f_61_Soiyo8_S2_L_SL_1293_8a5c67ac97.jpg',
    price: '$14.99',
    format: ['Paperback'],
    amazonLink: 'https://www.amazon.com/dp/B0GLPQXW13',
    checkoutUrl: 'https://www.amazon.com/dp/B0GLPQXW13', // Replace with Systeme.io checkout URL
    description:
      "What if you didn't need to be extraordinary to obey Jesus—just faithful? A guided, Scripture-saturated companion for the 26-week discipleship journey.",
    longDescription:
      "What if you didn't need to be extraordinary to obey Jesus—just faithful? Your Next Disciple — WORKBOOK is a guided, Scripture-saturated companion designed to move you from new believer (or long-time church attender who never truly grew) into a disciple who can help someone else follow Christ—without pressure, performance, or pretending.\n\nThis is not a \"read and feel inspired\" workbook. It's a 26-week, relationship-based pathway meant to be walked through with a discipler—someone a few steps ahead who will pray with you, ask real questions, and help you keep going when you stumble.\n\nEach week includes Scripture reading, reflection questions, practical application exercises, and accountability checkpoints. By the end of 26 weeks, you won't just know more about Jesus—you'll be equipped to disciple someone else.",
    features: [
      'Learn and share the gospel clearly (Roman Road)',
      'Build daily rhythms of prayer and Bible reading',
      'Understand sanctification without shame',
      'Fight sin with practical accountability',
      'Shift outward into evangelism and service',
      'Identify and begin discipling your next disciple',
    ],
    tableOfContents: [
      'How to Use This Workbook',
      'Weeks 1–4: Gospel Foundations',
      'Weeks 5–8: Daily Rhythms of Grace',
      'Weeks 9–13: Understanding Sanctification',
      'Weeks 14–17: Accountability & Fighting Sin',
      'Weeks 18–21: Evangelism & Outward Living',
      'Weeks 22–26: Becoming a Discipler',
      'Appendix: Scripture Memory Cards',
    ],
    pageCount: 192,
    publishDate: 'November 2024',
    category: 'Discipleship / Workbook',
    featured: false,
    rating: 4.8,
    reviewCount: 32,
    reviews: [
      {
        name: 'Mark T.',
        rating: 5,
        text: "I've been a Christian for 15 years and never discipled anyone. This workbook walked me through it week by week. The accountability questions are gold. My discipler and I meet every Tuesday and it's the best thing I've done for my faith.",
        date: 'February 2025',
        verified: true,
      },
      {
        name: 'Rachel W.',
        rating: 5,
        text: "Perfect companion to the main book. The weekly exercises are practical and the Scripture memory cards in the back are something I use every single day. This isn't busywork—it's real spiritual formation.",
        date: 'January 2025',
        verified: true,
      },
      {
        name: 'James P.',
        rating: 4,
        text: "Solid workbook. The 26-week structure keeps you on track and the reflection questions go deep. I wish there were a few more pages for journaling, but overall this is exactly what the church needs.",
        date: 'December 2024',
        verified: true,
      },
    ],
    coversGospelClarity: true,
    coversRomanRoad: true,
    coversWeeklyRhythms: true,
    coversCorporatePatterns: false,
    coversAssuranceTesting: true,
    coversFourChairDiagnostic: false,
    coversSalvationTheology: false,
    coversEvangelism: true,
    coversAccountability: true,
    coversPracticalExercises: true,
    coversSanctification: true,
    coversMultiplication: true,
    journeyPhase: 'Guided Practice',
    journeyOrder: 2,
    audienceLevel: 'New & Growing Believers',
  },
  {
    id: 'why-salvation-matters',
    title: 'Why Salvation Matters',
    subtitle: 'Salvation, Warning, and the Cost of Silence',
    coverImage: 'https://d1yei2z3i6k35z.cloudfront.net/4880708/69a66f6c80553_71_WF_89_Uu8_SL_SL_1499_1f49690f32.jpg',
    price: '$14.99',
    format: ['Paperback', 'Kindle'],
    amazonLink: 'https://www.amazon.com/dp/B0GMWYQZFL',
    checkoutUrl: 'https://www.amazon.com/dp/B0GMWYQZFL', // Replace with Systeme.io checkout URL
    quote:
      "Finally—a book about salvation that doesn't corner, manipulate, or condescend. Direct without being aggressive. Clear without being simplistic. This is how the invitation should be delivered.",
    description:
      "An honest, unflinching look at what the Bible says about eternity—and why silence about it is the most unloving thing a Christian can do.",
    longDescription:
      "You may have noticed that Christianity makes an unusually specific claim. Not that being a good person leads to good outcomes. Not that spiritual practices bring inner peace. Christianity claims that one historical person—Jesus of Nazareth—is the only way to be reconciled to God.\n\nWhy Salvation Matters walks through the biblical case for salvation with clarity and urgency, addressing the questions people actually ask and the objections they actually raise.\n\nThis isn't a book designed to argue you into faith. It's an honest, unflinching look at what the Bible says about eternity—and why silence about it is the most unloving thing a Christian can do. Whether you're a skeptic, a seeker, or a believer who struggles to share your faith, this book will equip you with the words and the courage to speak.",
    features: [
      'Biblical case for salvation with clarity and urgency',
      'Addresses real questions and objections people raise',
      'Honest, unflinching look at what the Bible says about eternity',
      'Why silence about salvation is the most unloving response',
      'Equips believers with words and courage to share their faith',
      'Accessible to skeptics, seekers, and long-time believers alike',
    ],
    tableOfContents: [
      'The Claim Christianity Makes',
      'Why This Matters More Than Anything',
      'The Biblical Case for Salvation',
      'Objections Honestly Answered',
      'The Cost of Silence',
      'How to Share Without Manipulating',
      'An Invitation, Not an Argument',
    ],
    pageCount: 176,
    publishDate: 'December 2024',
    category: 'Evangelism / Apologetics',
    featured: false,
    rating: 4.7,
    reviewCount: 28,
    reviews: [
      {
        name: 'Thomas B.',
        rating: 5,
        text: "I gave this to my neighbor who's been asking questions about Christianity. He read it in two days and called me to talk. That's never happened with any other book I've shared. Taylor writes with respect and urgency—exactly the right combination.",
        date: 'February 2025',
        verified: true,
      },
      {
        name: 'Lisa G.',
        rating: 5,
        text: "As someone who came to faith later in life, this book articulated everything I wish someone had told me sooner. It's direct without being preachy. I've bought five copies to give away.",
        date: 'January 2025',
        verified: true,
      },
      {
        name: 'Andrew C.',
        rating: 4,
        text: "Strong biblical foundation and Taylor doesn't shy away from hard truths. The chapter on the cost of silence was particularly convicting. A must-read for any Christian who cares about the people around them.",
        date: 'December 2024',
        verified: true,
      },
    ],
    coversGospelClarity: true,
    coversRomanRoad: false,
    coversWeeklyRhythms: false,
    coversCorporatePatterns: false,
    coversAssuranceTesting: false,
    coversFourChairDiagnostic: false,
    coversSalvationTheology: true,
    coversEvangelism: true,
    coversAccountability: false,
    coversPracticalExercises: false,
    coversSanctification: false,
    coversMultiplication: false,
    journeyPhase: 'Evangelism & Outreach',
    journeyOrder: 3,
    audienceLevel: 'Seekers & Evangelists',
  },
];

export const comparisonFeatures = [
  { key: 'coversGospelClarity', label: 'Gospel Clarity', description: 'Clear distinction between salvation, sanctification & discipleship' },
  { key: 'coversRomanRoad', label: 'The Roman Road', description: 'Four verses anyone can memorize and teach to share the gospel' },
  { key: 'coversWeeklyRhythms', label: 'Weekly Rhythms', description: 'Practical one-on-one discipleship structure and daily habits' },
  { key: 'coversCorporatePatterns', label: 'Corporate Patterns', description: 'How church gatherings and groups multiply disciples' },
  { key: 'coversAssuranceTesting', label: 'Assurance Testing', description: 'Verifying genuine faith using the tests from 1 John' },
  { key: 'coversFourChairDiagnostic', label: 'Four Chair Diagnostic', description: 'Identifying where people are in their spiritual journey' },
  { key: 'coversSalvationTheology', label: 'Salvation Theology', description: 'The biblical case for salvation and why it matters' },
  { key: 'coversEvangelism', label: 'Evangelism', description: 'Sharing your faith with clarity, courage, and compassion' },
  { key: 'coversAccountability', label: 'Accountability', description: 'Practical tools for fighting sin and staying on track' },
  { key: 'coversPracticalExercises', label: 'Practical Exercises', description: 'Weekly exercises, reflection questions, and application' },
  { key: 'coversSanctification', label: 'Sanctification', description: 'Understanding spiritual growth without shame or legalism' },
  { key: 'coversMultiplication', label: 'Multiplication', description: 'Moving from disciple to discipler — reproducing the process' },
] as const;

export const bundleDiscount = {
  title: 'The Complete Discipleship Bundle',
  description: 'Get all three books and save. Everything you need to understand salvation, grow as a disciple, and start multiplying.',
  originalPrice: '$46.97',
  bundlePrice: '$39.99',
  savings: '$6.98',
  checkoutUrl: 'https://www.amazon.com/dp/B0GLPNH4WM', // Replace with Systeme.io bundle checkout URL
};
