import { motion } from 'framer-motion'

const ingredients = [
  {
    name: 'Fear-Free Certified',
    title: 'Gentle, Stress-Free Handling',
    desc: 'Certified Fear-Free groomers who put your pet’s comfort and trust first.',
    src: 'https://images.unsplash.com/photo-1552053738261-2105067597d7?auto=format&fit=crop&q=80&w=600',
    color: '#FF6B6B'
  },
  {
    name: 'Hypoallergenic Products',
    title: 'Premium, Safe Products',
    desc: 'Hypoallergenic shampoos and gentle products for your pet’s skin and coat.',
    src: 'https://images.unsplash.com/photo-1596695505730-3602d9739761?auto=format&fit=crop&q=80&w=600',
    color: '#4ECDC4'
  },
  {
    name: '1-on-1 Attention',
    title: 'Personalized Care',
    desc: 'No cages or crowded salons—your pet gets calm, personalized care start to finish.',
    src: 'https://images.unsplash.com/photo-1583511655458-319e0701237d?auto=format&fit=crop&q=80&w=600',
    color: '#FFE66D'
  },
  {
    name: 'By Appointment',
    title: 'Unhurried, Dedicated Time',
    desc: 'Grooming by appointment so every pet gets the full, unhurried session they deserve.',
    src: 'https://images.unsplash.com/photo-1551963753-eb9937e96537?auto=format&fit=crop&q=80&w=600',
    color: '#1A1A1A'
  }
]

export default function IngredientsSection() {
  return (
    <section id="ingredients" className="bg-[#1A1A1A] overflow-hidden text-white">
      <div className="max-w-[1400px] mx-auto px-8 mb-16 md:mb-24">
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end gap-10 md:gap-12">
          <div className="space-y-6 text-center lg:text-left">
            <span className="inline-block px-4 py-1 bg-white/10 text-white font-extrabold text-[10px] tracking-[4px] rounded-full uppercase">
              Our Commitment
            </span>
            <h2 className="text-4xl md:text-8xl font-black leading-[0.9] uppercase font-['Outfit']">
              Fear-Free <br /> <span className="text-[#FF6B6B]">Pet Care.</span>
            </h2>
          </div>
          <p className="text-base md:text-xl text-white/50 max-w-md font-medium leading-relaxed text-center lg:text-left">
            Fear-Free Certified grooming and pet supplies in Fremont, Seattle.
          </p>
        </div>
      </div>

      <div className="flex overflow-x-auto gap-6 md:gap-8 px-6 md:px-[10vw] pb-16 no-scrollbar items-stretch">
        {ingredients.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="flex-shrink-0 w-[280px] md:w-[450px] aspect-[4/5] bg-white/5 rounded-[3rem] border border-white/5 backdrop-blur-3xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 z-0">
              <img 
                src={item.src} 
                alt={item.name}
                className="w-full h-full object-cover opacity-20 transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            
            <div className="relative z-10 h-full p-8 md:p-12 flex flex-col justify-end">
              <div 
                className="w-12 md:w-16 h-1 bg-[--color] rounded-full mb-6 shadow-[0_0_15px_var(--color)]" 
                style={{ "--color": item.color } as any}
              />
              <span className="text-[10px] font-black uppercase tracking-[3px] opacity-40 mb-2 md:mb-4">{item.name}</span>
              <h3 className="text-2xl md:text-3xl font-black mb-3 md:mb-4 uppercase leading-tight font-['Outfit']">{item.title}</h3>
              <p className="text-sm md:text-lg text-white/50 font-medium leading-relaxed">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

