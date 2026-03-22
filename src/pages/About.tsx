import { motion } from "motion/react";

export default function About() {
  return (
    <div className="bg-white pt-20">
      {/* Hero Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-tight"
          >
            Designing Casablanca's Future Since 1995
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-600 font-light leading-relaxed"
          >
            ARPIO is an award-winning architecture and design studio based in
            Casablanca. We believe in creating spaces that elevate the human
            experience while respecting our cultural heritage and natural
            environment.
          </motion.p>
        </div>
      </section>

      {/* Studio Image */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-24">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="aspect-[21/9] w-full overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80"
            alt="ARPIO Studio"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Our Philosophy</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                At ARPIO, we approach each project as a unique opportunity to
                explore the intersection of form, function, and context. Our
                design process is deeply rooted in understanding the specific
                needs of our clients and the unique characteristics of each
                site.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We draw inspiration from Morocco's rich architectural heritage,
                reinterpreting traditional elements through a contemporary lens
                to create spaces that are both timeless and forward-looking.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold mb-6">Sustainability</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Environmental responsibility is at the core of our practice. We
                integrate sustainable design principles from the earliest
                conceptual stages, focusing on passive design strategies, energy
                efficiency, and the use of local, sustainable materials.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our goal is to create buildings that not only minimize their
                environmental impact but also contribute positively to their
                surroundings and the well-being of their occupants.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold tracking-tighter mb-16 text-center"
        >
          Leadership Team
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Team Member 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group"
          >
            <div className="aspect-[3/4] overflow-hidden mb-6">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=987&q=80"
                alt="Karim Bennis"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className="text-2xl font-bold mb-1">Karim Bennis</h3>
            <p className="text-gray-500 mb-4">Founder & Principal Architect</p>
            <p className="text-sm text-gray-600">
              With over 30 years of experience, Karim leads the studio's design
              direction and strategic vision.
            </p>
          </motion.div>

          {/* Team Member 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="group"
          >
            <div className="aspect-[3/4] overflow-hidden mb-6">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=988&q=80"
                alt="Salma Tazi"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className="text-2xl font-bold mb-1">Salma Tazi</h3>
            <p className="text-gray-500 mb-4">
              Partner, Head of Interior Design
            </p>
            <p className="text-sm text-gray-600">
              Salma brings a refined sensibility to materials, light, and
              spatial experience in all interior projects.
            </p>
          </motion.div>

          {/* Team Member 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="group"
          >
            <div className="aspect-[3/4] overflow-hidden mb-6">
              <img
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=987&q=80"
                alt="Omar Lahlou"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className="text-2xl font-bold mb-1">Omar Lahlou</h3>
            <p className="text-gray-500 mb-4">Partner, Technical Director</p>
            <p className="text-sm text-gray-600">
              Omar oversees project execution, ensuring that our design vision
              is realized with technical precision.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
