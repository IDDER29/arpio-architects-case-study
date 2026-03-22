import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { projects } from "../data/projects";

export default function Home() {
  const featuredProjects = projects.slice(0, 2);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Modern Architecture"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tighter"
          >
            Architecture for the Future
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-light"
          >
            Award-winning design studio based in Casablanca, creating
            sustainable and visionary spaces since 1995.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link
              to="/projects"
              className="bg-white text-black px-8 py-4 text-sm uppercase tracking-widest font-bold hover:bg-gray-100 transition-colors"
            >
              View Our Work
            </Link>
            <Link
              to="/about"
              className="border border-white text-white px-8 py-4 text-sm uppercase tracking-widest font-bold hover:bg-white/10 transition-colors"
            >
              Our Studio
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-end mb-16"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
              Selected Works
            </h2>
            <p className="text-gray-600 max-w-xl">
              A curated selection of our most recent and impactful architectural
              projects across residential, commercial, and cultural sectors.
            </p>
          </div>
          <Link
            to="/projects"
            className="hidden md:inline-block border-b border-black pb-1 text-sm uppercase tracking-widest font-bold hover:text-gray-600 transition-colors"
          >
            All Projects
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.2 }}
            >
              <Link to={`/projects/${project.id}`} className={`group block ${index === 1 ? 'md:mt-24' : ''}`}>
                <div className="relative overflow-hidden aspect-[4/3] mb-6">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600">{project.location}</p>
                  </div>
                  <span className="text-sm text-gray-500">{project.year}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Expertise Section */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8">
                Our Expertise
              </h2>
              <div className="space-y-8">
                <div className="border-t border-gray-200 pt-8">
                  <h3 className="text-2xl font-bold mb-4">Architecture</h3>
                  <p className="text-gray-600">
                    From concept to completion, we design buildings that respond
                    to their context, climate, and culture, creating spaces that
                    inspire and endure.
                  </p>
                </div>
                <div className="border-t border-gray-200 pt-8">
                  <h3 className="text-2xl font-bold mb-4">Interior Design</h3>
                  <p className="text-gray-600">
                    We craft interior environments that seamlessly integrate
                    with the architectural vision, focusing on materiality,
                    light, and human experience.
                  </p>
                </div>
                <div className="border-t border-gray-200 pt-8">
                  <h3 className="text-2xl font-bold mb-4">Urban Planning</h3>
                  <p className="text-gray-600">
                    Our masterplanning approach considers the broader urban
                    fabric, creating sustainable communities and vibrant public
                    spaces.
                  </p>
                </div>
                <div className="border-t border-gray-200 pt-8">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold">Strategic Consulting</h3>
                    <Link to="/conseil" className="text-sm font-bold uppercase tracking-widest text-blue-600 hover:text-blue-800">Explore &rarr;</Link>
                  </div>
                  <p className="text-gray-600">
                    Technical audits, sustainability modeling, and regulatory mastery to de-risk projects and optimize asset value in complex environments.
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-[600px] lg:h-[800px]"
            >
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Architectural details"
                className="w-full h-full object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted Partners Section */}
      <section className="py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-sm font-bold tracking-[0.3em] uppercase text-gray-400 mb-12"
          >
            Trusted by Industry Leaders
          </motion.h3>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
          >
            <span className="text-2xl font-black tracking-tighter">AL-MADA</span>
            <span className="text-2xl font-black tracking-tighter">CDG Capital</span>
            <span className="text-2xl font-black tracking-tighter">Attijariwafa</span>
            <span className="text-2xl font-black tracking-tighter">ONCF</span>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-black text-white py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-8"
          >
            Ready to start your next project?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-400 mb-12 font-light"
          >
            Partner with us to bring your architectural vision to life with precision, sustainability, and excellence.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              to="/contact"
              className="inline-block bg-white text-black px-10 py-5 text-sm uppercase tracking-widest font-bold hover:bg-gray-200 transition-colors"
            >
              Contact Our Studio
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
