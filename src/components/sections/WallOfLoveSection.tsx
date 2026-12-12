import { motion } from 'framer-motion'
import { Quote, Heart } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Jamie L.',
    pet: 'Ruby (Labrador)',
    text: "Ruby used to tremble at traditional salons, but Petapoluza made her completely relaxed. Her coat came out silky soft and smelling wonderful!",
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    color: '#FF6B6B'
  },
  {
    id: 2,
    name: 'Alex R.',
    pet: 'Milo (Shih Tzu)',
    text: "Super punctual, hygienic, and gentle around Milo’s eyes and paws. Worth every dollar.",
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    color: '#4ECDC4'
  },
  {
    id: 3,
    name: 'Taylor S.',
    pet: 'Bruno (Beagle)',
    text: "The de-shedding treatment made a huge difference. No cages, no rush, and Bruno wagged his tail throughout the blow-dry!",
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
    color: '#FFE66D'
  },
  {
    id: 4,
    name: 'Casey M.',
    pet: 'Luna (Siamese Cat)',
    text: "Fear-Free handling made all the difference for our nervous cat. Highly recommend.",
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    color: '#FF6B6B'
  },
  {
    id: 5,
    name: 'Jordan P.',
    pet: 'Oakley (French Bulldog)',
    text: "Friendly, professional, and our dog actually looks forward to grooming day. A total game changer.",
    img: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&q=80&w=200',
    color: '#4ECDC4'
  }
]

export default function WallOfLoveSection() {
  return (
    <section id="community" className="py-40 bg-[#F0F1EE] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="text-center space-y-8 mb-24">
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-[1px] bg-black/10" />
            <Heart className="text-[var(--primary)]" size={24} fill="currentColor" />
            <div className="w-12 h-[1px] bg-black/10" />
          </div>
          <h2 className="text-5xl md:text-8xl font-black text-[#1A1A1A] leading-[0.9] uppercase font-['Outfit']">
            Wall <br /> <span className="text-[var(--primary)] italic">Of Love.</span>
          </h2>
          <p className="text-xl text-gray-500 max-w-xl mx-auto font-medium">
            Seattle pet parents trust Petapoluza for calm, Fear-Free grooming.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="break-inside-avoid bg-white p-12 rounded-[3rem] border border-black/5 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group"
            >
              <div className="relative mb-10">
                <Quote className="text-[var(--primary)]/20 absolute -top-4 -left-4" size={56} />
                <p className="text-xl font-bold text-[#1A1A1A] italic leading-relaxed relative z-10">
                  "{item.text}"
                </p>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-3xl overflow-hidden border-2 border-white shadow-lg flex-shrink-0">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-black text-[#1A1A1A] leading-tight">{item.name}</h4>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" />
                    <span className="text-xs font-black text-gray-400 uppercase tracking-widest">{item.pet}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
