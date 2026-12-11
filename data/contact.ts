/**
 * Contact page content. The same lists feed the form and the API route, so a
 * choice added here is accepted by both. Edit the text; nothing else needs to change.
 */

/** "What are you looking for?" */
export const enquiryTypes = ["Website Development", "Web Application", "AI & Automation", "SEO", "Other"] as const;

/** Optional. Ranges are a placeholder in USD: change them to match how you quote. */
export const budgetRanges = [
  "Under $500",
  "$500 – $1,500",
  "$1,500 – $5,000",
  "$5,000 or more",
  "Not decided yet",
] as const;

/** Optional. */
export const timelines = ["As soon as possible", "Within 2–4 weeks", "Within 1–3 months", "Flexible"] as const;

/** Field limits, shared by the browser checks and the server checks. */
export const limits = {
  nameMin: 2,
  nameMax: 80,
  emailMax: 254,
  messageMin: 20,
  messageMax: 4000,
} as const;

/** The four coloured bubbles in the hero (position and delay come from the component). */
export const heroTags = [
  { text: "AI chatbot", color: "var(--color-green)" },
  { text: "Next.js website", color: "var(--color-blue)" },
  { text: "SEO", color: "var(--color-orange)" },
  { text: "Automation", color: "var(--color-pink)" },
] as const;

/** The two-tone headline and the line under it. */
export const heroCopy = {
  heading: "Let’s build something",
  faint: "great together.",
  text: "Tell me about your idea, your goals and what you want to build. I’ll review your requirements and get back to you with a clear plan for the next steps.",
} as const;

/** The note under the project details: how the form works, in a sentence a client wants to read. */
export const formNote = {
  title: "Fill in, send, done.",
  text: "Add your details and press Send Project Enquiry. Your brief lands straight in my inbox, you see a confirmation the moment it is delivered, and I reply to your email with clear next steps.",
} as const;

export interface NextStep {
  title: string;
  text: string;
}

export const nextSteps: NextStep[] = [
  { title: "You send your brief", text: "Your project details arrive directly in my inbox." },
  { title: "I review your idea", text: "I look through your requirements and goals." },
  { title: "We discuss the next steps", text: "I’ll respond to your submitted email address." },
];

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "What types of projects do you work on?",
    answer:
      "Business websites, web applications and dashboards, SEO work, and AI and automation projects. If your idea sits between two of these, that is fine; describe it in the form and I will tell you how I would approach it.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes. Send me the link and tell me what is not working: speed, design, search visibility or how it works on a phone. I will review it and suggest whether a refresh or a rebuild makes more sense.",
  },
  {
    question: "Can you build custom web applications?",
    answer:
      "Yes. I build custom tools, dashboards and internal systems with stored data and clear screens, designed around the task your team or customers need to complete.",
  },
  {
    question: "Do you work with AI and automation?",
    answer:
      "Yes. I build Python scripts and machine learning models that sort, predict or take over repeat work, and I connect them to a simple web interface when people need to use them.",
  },
  {
    question: "How do I send you my project details?",
    answer:
      "Use the form on this page. Share your goals, the features you need, any links for reference, and your budget and timeline if you have them. Everything arrives directly in my inbox.",
  },
  {
    question: "Do I need to create an account to contact you?",
    answer: "No. You can submit your project enquiry directly through the contact form. No account, registration or login is required.",
  },
];

/** The cookie notice above the form. The first paragraph is the wording to edit. */
export const cookieCopy = {
  text: "We use cookies and similar technologies to improve and personalize your experience, to understand website interactions (including clicks, cursor movement and screen recordings), and for marketing. Click “Decline” to decline optional cookies or “Cookie Settings” to manage individual settings. To learn more, visit our",
  noticeLink: "privacy notice",
  settingsTitle: "Cookie settings",
  settingsIntro: "Choose which optional cookies this site may use. Your choice is saved in this browser only, and you can change it at any time.",
  categories: [
    { key: "necessary", name: "Necessary", text: "Remembers your cookie choice on this device. Always on." },
    { key: "analytics", name: "Analytics", text: "Helps me understand how the site is used, such as which pages are visited. Off unless you allow it." },
    { key: "marketing", name: "Marketing", text: "Lets me measure how people find the site. Off unless you allow it." },
  ],
} as const;
