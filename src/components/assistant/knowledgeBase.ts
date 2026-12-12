import type { KnowledgeEntry, LanguageConfig } from './types'

export const LANGUAGES: LanguageConfig[] = [
  { code: 'en', name: 'English', nativeName: 'English', ttsCode: 'en-US' },
]

export const knowledgeBase: KnowledgeEntry[] = [
  {
    topic: 'petapoluza_overview',
    keywords: ['petapoluza', 'about', 'company', 'brand', 'who', 'what is', 'grooming', 'fremont', 'seattle'],
    content: 'Petapoluza is a pet supply and grooming shop in Fremont, Seattle, WA. We offer Fear-Free Certified grooming and pet supplies. Grooming is by appointment, and you can book online through MoeGo. Visit us at 112 N 36th St, Seattle, WA 98103.',
    page: '/',
  },
  {
    topic: 'services_overview',
    keywords: ['services', 'grooming', 'service', 'offer', 'what do you offer', 'packages'],
    content: 'We offer Fear-Free Certified grooming services in Fremont, Seattle: Bath & Brush, Spa / Quick Clean, Full Groom, Full Groom without Bath, Puppy First Groom, and Maintenance Trim. Transparent pricing with zero hidden add-ons. Book online via MoeGo.',
    page: '/#services',
    action: 'navigate:/#services',
  },
  {
    topic: 'contact',
    keywords: ['contact', 'address', 'location', 'phone', 'email', 'book', 'appointment', 'reach'],
    content: 'You can contact Petapoluza at: Address - 112 N 36th St, Seattle, WA 98103. Email - petapoluza@adogsdreamseattle.com. Phone - 206-489-8631. Retail hours: Tue–Wed 10–6, Thu–Sun 10–7. Closed Monday. Grooming by appointment. Book online via MoeGo.',
    page: '/#contact',
    action: 'navigate:/#contact',
  },
  {
    topic: 'pricing',
    keywords: ['price', 'cost', 'how much', 'rates', 'fee', 'charge'],
    content: 'Our grooming services start at $35. Bath & Brush $45, Spa / Quick Clean $35, Full Groom $65, Full Groom without Bath $45, Puppy First Groom $35, Maintenance Trim $35. Book online via MoeGo.',
    page: '/#services',
    action: 'navigate:/#services',
  },
  {
    topic: 'hours',
    keywords: ['hours', 'open', 'closed', 'when', 'time'],
    content: 'Petapoluza retail hours are Tue–Wed 10–6 and Thu–Sun 10–7. We are closed Monday. Grooming is by appointment only.',
    page: '/#contact',
  },
  {
    topic: 'booking',
    keywords: ['book', 'appointment', 'schedule', 'reserve', 'slot', 'time'],
    content: 'Book a grooming appointment with Petapoluza online via MoeGo or call us at 206-489-8631. Grooming is by appointment.',
    page: '/#contact',
    action: 'navigate:/#contact',
  },
  {
    topic: 'testimonials',
    keywords: ['review', 'testimonial', 'feedback', 'customer', 'story', 'pet owner'],
    content: 'Seattle pet parents love Petapoluza for calm, Fear-Free grooming. Visit our Wall of Love to read real customer stories.',
    page: '/#community',
    action: 'navigate:/#community',
  },
  {
    topic: 'greeting',
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening'],
    content: 'Woof! Hello there! I am Barkley, your Petapoluza assistant! I know everything about our Fear-Free grooming services in Fremont, Seattle. How can I help you today?',
  },
  {
    topic: 'thanks',
    keywords: ['thank', 'thanks', 'thank you', 'appreciate'],
    content: 'Woof woof! You are welcome! I am always here to help you and your furry friends. Is there anything else you would like to know about Petapoluza?',
  },
  {
    topic: 'goodbye',
    keywords: ['bye', 'goodbye', 'see you', 'later', 'quit', 'close'],
    content: 'Woof! It was great chatting with you! Remember, at Petapoluza, your pet\'s well-being is our priority. Come back anytime you need help with grooming services. Bye bye!',
  },
  {
    topic: 'who_are_you',
    keywords: ['who are you', 'your name', 'what are you', 'bot', 'ai', 'assistant', 'barkley'],
    content: 'I am Barkley, the Petapoluza talking dog assistant! I am here to help you navigate our website, answer questions about our grooming services, and guide you to find the perfect service for your furry companions. Just ask me anything!',
  },
]

export const GREETING_MESSAGES = [
  "Woof! I'm Barkley, your Petapoluza guide! Ask me anything about our grooming services!",
  "Hey there! I'm Barkley! I know everything about Petapoluza grooming. What would you like to know?",
  "Welcome to Petapoluza! I'm Barkley, your friendly assistant. How can I help you and your pet today?",
]

export const FALLBACK_RESPONSES = [
  "Hmm, I'm not quite sure about that, but I'd love to help! Try asking me about our grooming services, prices, booking, or Petapoluza's location!",
  "Woof! That's a tricky one. I know all about Petapoluza grooming services, prices, and booking. What specific topic interests you?",
  "I'd love to help with that! I'm best at answering questions about our pet grooming services, prices, appointment booking, and company info. What would you like to know?",
]
