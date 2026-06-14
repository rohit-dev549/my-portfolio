import React from 'react'
import { motion } from 'framer-motion'

const Experience = () => {

  const journey = [
    {
      year: "2021 - 2024",
      title: "Bachelor of Computer Applications (BCA)",
      description:
        "Completed BCA with a strong foundation in programming, database management systems, computer networks, and software development."
    },
    {
      year: "2024",
      title: "Programming Fundamentals",
      description:
        "Learned C Programming and Core Java. Developed a strong understanding of programming logic, functions, arrays, object-oriented programming, and problem-solving."
    },
    {
      year: "2024 - 2025",
      title: "Java with Data Structures & Algorithms",
      description:
        "Practiced DSA using Java including Arrays, Strings, Linked Lists, Stacks, Queues, Trees, Sorting, Searching, and Time Complexity analysis."
    },
    {
      year: "2025",
      title: "MERN Stack Development",
      description:
        "Learned MongoDB, Express.js, React.js, and Node.js. Built responsive full-stack web applications with REST APIs and database integration."
    },
    {
      year: "2025 - Present",
      title: "Projects & Portfolio Development",
      description:
        "Developed personal projects and modern web applications using React, Tailwind CSS, JavaScript, and GitHub. Focused on clean UI design and responsive development."
    },
    {
  year: "2026",
  title: "Open to Work",
  description:
    "Currently looking for opportunities as a Software Developer, Frontend Developer, React Developer, or Full Stack Developer. Skilled in C, Core Java, Java with DSA, MongoDB, Express.js, React.js, Node.js, and modern web technologies."
}
  ]

  return (
    <section
      id="experience"
      className="min-h-screen py-20 px-6 md:px-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Experience &{" "}
            <span className="text-purple-500">
              Learning Journey
            </span>
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
            My journey from learning programming fundamentals to building
            full-stack web applications using modern technologies and
            continuously improving my development and problem-solving skills.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">

          {/* Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 h-full w-1 bg-purple-500/30 transform md:-translate-x-1/2"></div>

          {journey.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={`relative mb-12 flex items-center ${
                index % 2 === 0
                  ? "md:justify-start"
                  : "md:justify-end"
              }`}
            >

              {/* Timeline Dot */}
              <div className="absolute left-4 md:left-1/2 w-5 h-5 bg-purple-500 rounded-full border-4 border-dark-100 transform -translate-x-1/2 z-10"></div>

              {/* Card */}
              <div
                className={`ml-12 md:ml-0 w-full md:w-[45%] bg-dark-300/60 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 shadow-lg hover:border-purple-500 transition duration-300`}
              >
                <span className="text-purple-400 text-sm font-semibold">
                  {item.year}
                </span>

                <h3 className="text-xl font-bold mt-2 mb-3 text-white">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </motion.div>
    </section>
  )
}

export default Experience