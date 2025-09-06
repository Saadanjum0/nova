// Mock data with personality and authenticity
// No corporate BS - just real talk about what our AI actually does

export const services = [
  {
    id: 1,
    title: "Social Media Automation",
    description: "Your posts, perfectly timed. Your engagement, actually engaging. Your sanity, intact. Stop wrestling with social media chaos.",
    features: [
      "Content that doesn't sound like a robot wrote it",
      "Posts at 3am when your audience is actually awake", 
      "Engagement monitoring that catches every mention",
      "Analytics that actually make sense (not just vanity metrics)"
    ],
    icon: "📱",
    stats: "127% average engagement increase",
    demo: "Watch our AI create a week's worth of content in 12 minutes"
  },
  {
    id: 2,
    title: "AI Voice Agents (Inbound)",
    description: "Phone calls that convert leads while you're having lunch. Inbound support that never gets cranky, even on Mondays.",
    features: [
      "Conversations so natural, customers ask for the AI's name",
      "24/7 availability (no sick days, no vacation requests)",
      "Lead qualification that actually qualifies leads",
      "Supports 12 languages (including frustrated customer)"
    ],
    icon: "🎙️",
    stats: "2,847 calls handled last week",
    demo: "Listen to a 5-minute call that closed a $10K deal"
  },
  {
    id: 3,
    title: "AI Voice Agents (Outbound)", 
    description: "Proactive AI that makes calls for sales and follow-ups. Like having a sales team that never needs coffee breaks.",
    features: [
      "Sales calls that don't sound like telemarketing spam",
      "Follow-ups that actually follow up (imagine that)",
      "Calendar booking without the back-and-forth email dance",
      "CRM updates that happen automatically (finally)"
    ],
    icon: "📞",
    stats: "68% appointment booking rate",
    demo: "Hear how we booked 47 demos in one afternoon"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    title: "CEO, TechFlow",
    content: "Our engagement went from 'crickets chirping' to 'holy crap, where did all these leads come from?' in 3 months. NOVA's AI doesn't just post content—it creates conversations.",
    avatar: "SC",
    company: "B2B SaaS, 50 employees",
    result: "400% engagement increase, 156 qualified leads"
  },
  {
    id: 2,  
    name: "Marcus Rodriguez",
    title: "Marketing Director, GrowthLab",
    content: "I was skeptical about AI customer service until our AI agent handled 80% of our support tickets better than our human team. Don't tell them I said that.",
    avatar: "MR", 
    company: "Digital Agency, 25 employees",
    result: "80% ticket reduction, 95% customer satisfaction"
  },
  {
    id: 3,
    name: "Emily Watson", 
    title: "Founder, StartupX",
    content: "Their outbound AI booked more qualified meetings in one week than our entire sales team did in a month. I'm either impressed or terrified. Maybe both.",
    avatar: "EW",
    company: "Early-stage startup",
    result: "47 demos booked, $250K pipeline created"
  }
];

export const conversationFlows = {
  inbound: [
    { speaker: "customer", text: "Hi, I'm interested in your pricing plans" },
    { speaker: "ai", text: "Great! I'd love to help you find the perfect plan. Can you tell me a bit about your team size and main goals?" },
    { speaker: "customer", text: "We're a 20-person marketing agency looking to streamline our social media processes" },
    { speaker: "ai", text: "Perfect! For agencies your size, most clients see immediate ROI with our Professional plan. It handles content creation, scheduling, and client reporting. Would you like me to show you exactly how it works for agencies like yours?" }
  ],
  outbound: [
    { speaker: "ai", text: "Hi Sarah, this is Nova from NOVA AI. I noticed your company just raised Series A - congratulations! I have a 2-minute solution that could save your team 15 hours per week on social media. Worth a quick chat?" },
    { speaker: "prospect", text: "Actually yes, we're drowning in content creation. What's your solution?" },
    { speaker: "ai", text: "I figured! Most Series A companies hit this exact problem. Our AI handles everything from content strategy to posting, plus it learns your brand voice. Your team gets their time back, your metrics improve. I can show you exactly how in 15 minutes - what does your Tuesday look like?" }
  ]
};

export const contactInfo = {
  email: "info@nova-ai.com", 
  phone: "+1 (555) AI-NOVA",
  phoneNumber: "+1 (555) 245-6682",
  location: "Global AI Solutions",
  socialMedia: {
    linkedin: "https://linkedin.com/company/nova-ai",
    twitter: "https://twitter.com/nova_ai"
  }
};

// Loading messages with personality
export const loadingMessages = [
  "Teaching AI to be less robotic...",
  "Optimizing neural pathways...", 
  "Caffeinating the algorithms...",
  "Training AI to understand sarcasm...",
  "Installing personality module...",
  "Debugging the humans..."
];

// Performance metrics - specific, not generic
export const realMetrics = {
  contentCreationTime: "4 minutes (down from 4 hours)",
  callsHandledLastWeek: "2,847",
  avgEngagementIncrease: "127%",
  appointmentBookingRate: "68%",
  customerSatisfaction: "95%",
  responseTime: "0.3 seconds",
  languagesSupported: 12,
  coffeeBreaksTaken: 0
};