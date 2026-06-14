import React from 'react'
import { motion } from 'framer-motion'
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt
} from 'react-icons/fa'

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen py-20 px-6 md:px-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto"
      >
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-purple-500">Touch</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Currently seeking opportunities as a Software Developer,
            Frontend Developer, React Developer, or Full Stack Developer.
            Feel free to connect with me.
          </p>
        </div>

        {/* Contact Card */}
        <div className="bg-dark-300/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 md:p-10">

          <div className="grid md:grid-cols-2 gap-10">

            {/* Left Side */}
            <div>
              <h3 className="text-2xl font-semibold mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">

                {/* Email */}
                <div className="flex items-center gap-4">
                  <FaEnvelope className="text-purple-500 text-xl" />

                  <a
                    href="mailto:rohitkumarsinghsingh76@gmail.com"
                    className="hover:text-purple-500 transition"
                  >
                    rohitkumarsinghsingh76@gmail.com
                  </a>
                </div>

                {/* GitHub */}
                <div className="flex items-center gap-4">
                  <FaGithub className="text-purple-500 text-xl" />

                  <a
                    href="https://github.com/rohit-dev549"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-purple-500 transition"
                  >
                    github.com/rohit-dev549
                  </a>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center gap-4">
                  <FaLinkedin className="text-purple-500 text-xl" />

                  <a
                    href="https://www.linkedin.com/in/rohitkrsingh-748120276"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-purple-500 transition"
                  >
                    linkedin.com/in/rohitkrsingh-748120276
                  </a>
                </div>
                 {/* Phone Number */}
                 <div className="flex items-center gap-4">
                    <FaPhoneAlt className="text-purple-500 text-xl" />

                       <a
                        href="tel:+917667981466"
                        className="hover:text-purple-500 transition"
                        >
                        +91 7667981466
                      </a>
                </div>
              </div>
            </div>

            {/* Right Side */}
            <div>
              <h3 className="text-2xl font-semibold mb-6">
                Career Objective
              </h3>

              <p className="text-gray-400 leading-relaxed">
                I am a BCA graduate and aspiring Full Stack Developer
                with skills in C Programming, Core Java, Java with DSA,
                MongoDB, Express.js, React.js, Node.js, JavaScript,
                and Tailwind CSS.
              </p>

              <p className="text-gray-400 mt-4 leading-relaxed">
                Currently looking for opportunities as a Software Developer,
                Frontend Developer, React Developer, or Full Stack Developer
                where I can contribute to real-world projects, enhance my
                technical skills, and grow professionally.
              </p>

              <a
                href="/Rohit_Kumar_Singh_Resume.pdf"
                download
                className="inline-block mt-6 px-6 py-3 rounded-lg
                bg-purple-600 hover:bg-purple-700 transition"
              >
                Download Resume
              </a>
            </div>

          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Contact