import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "motion/react";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { id } = useParams();

  const projectIndex = projects.findIndex((p) => p.id === id);
  const project = projects[projectIndex];

  if (!project) {
    return <Navigate to="/404" replace />;
  }

  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <div className="bg-white pt-20">
      {/* Project Hero */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12">
        <div className="mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold tracking-tighter mb-6"
          >
            {project.title}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap gap-8 text-sm uppercase tracking-widest text-gray-500"
          >
            <div>
              <span className="block font-bold text-black mb-1">Location</span>
              {project.location}
            </div>
            <div>
              <span className="block font-bold text-black mb-1">Year</span>
              {project.year}
            </div>
            <div>
              <span className="block font-bold text-black mb-1">Category</span>
              {project.category}
            </div>
            <div>
              <span className="block font-bold text-black mb-1">Area</span>
              {project.area}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Image */}
      <section className="w-full mb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="aspect-[21/9] w-full overflow-hidden"
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </section>

      {/* Project Description */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              {project.challenge}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-8 lg:col-start-5"
          >
            <h2 className="text-3xl font-bold mb-6">Our Approach</h2>
            {project.approach.map((paragraph, index) => (
              <p
                key={index}
                className={`text-gray-600 leading-relaxed text-lg ${index < project.approach.length - 1 ? "mb-6" : ""}`}
              >
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {project.gallery.slice(0, 2).map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="aspect-[4/5] overflow-hidden"
            >
              <img
                src={img}
                alt={`${project.title} detail ${index + 1}`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
        {project.gallery.length > 2 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="aspect-[21/9] w-full overflow-hidden"
          >
            <img
              src={project.gallery[2]}
              alt={`${project.title} wide view`}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </section>

      {/* Next Project Navigation */}
      <section className="border-t border-gray-200 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="flex items-center justify-between mb-8">
            <span className="text-sm uppercase tracking-widest text-gray-500">
              Next Project
            </span>
            <Link
              to="/projects"
              className="text-sm uppercase tracking-widest font-bold border-b border-black pb-1 hover:text-gray-600 transition-colors"
            >
              All Projects
            </Link>
          </div>

          <Link
            to={`/projects/${nextProject.id}`}
            className="group block border border-gray-200 bg-white hover:border-black/30 transition-colors"
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative aspect-[4/3] md:aspect-auto md:h-full overflow-hidden">
                <img
                  src={nextProject.image}
                  alt={nextProject.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 md:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-4">
                    {nextProject.category} · {nextProject.year}
                  </p>
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter mb-4 group-hover:text-gray-700 transition-colors">
                    {nextProject.title}
                  </h3>
                  <p className="text-gray-600 text-lg">
                    {nextProject.location}
                  </p>
                </div>

                <span className="inline-block mt-8 text-sm uppercase tracking-widest font-bold border-b border-black pb-1 w-fit">
                  View Project
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
