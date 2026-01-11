import React from 'react';

const About = () => {
  const skills = [
    { name: 'Website Design', level: 90, color: 'from-purple-500 to-pink-600' },
    { name: 'JavaScript', level: 85, color: 'from-yellow-500 to-amber-600' },
    { name: 'HTML/CSS', level: 90, color: 'from-orange-500 to-red-600' },
    { name: 'PHP', level: 80, color: 'from-amber-500 to-orange-600' },
    { name: 'AI Development', level: 70, color: 'from-blue-500 to-indigo-600' },
    { name: 'Machine Learning', level: 65, color: 'from-green-500 to-teal-600' }
  ];

  return (
    <section id="about" className="py-20 bg-amber-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-amber-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-600 to-orange-700 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-amber-900 mb-6 text-center">
              I'm Daniel Kabe, a 3rd Year Computer Science Student with a Passion for AI Development
            </h3>
            
            <p className="text-amber-800 text-lg leading-relaxed text-center mb-6">
              I was born in Oromia, West Shewa Zone (Ambo), Jeldu Woreda. My educational journey began at 
              Abebe Kolu Elementary School where I completed grades 1-8, followed by Regasa Bulto Secondary 
              School for grades 9-12. I successfully completed my 12th grade examination at Tikur Anbessa in 2014.
            </p>
            
            <p className="text-amber-800 text-lg leading-relaxed text-center mb-6">
              I'm currently pursuing my Bachelor's degree in Computer Science at Madda Walabu University. 
              I have a deep passion for <strong>website design</strong> and have learned web development technologies 
              including JavaScript, PHP, HTML, and CSS. My ultimate goal is to become an <strong>Artificial Intelligence (AI) Developer</strong>.
            </p>
            
            <p className="text-amber-800 text-lg leading-relaxed text-center mb-6">
              I love creating beautiful, user-friendly websites and I'm fascinated by the potential of AI to 
              transform how we interact with technology. I believe the combination of web design skills and 
              AI development will allow me to create intelligent, responsive web applications that can truly 
              understand and serve users' needs.
            </p>
            
            <p className="text-amber-800 text-lg leading-relaxed text-center">
              In my free time, I study AI concepts, work on web design projects, explore machine learning 
              algorithms, and stay updated with the latest trends in both web development and artificial intelligence.
            </p>

            <div className="flex flex-wrap gap-3 mt-8 justify-center">
              {['Website Design', 'JavaScript', 'PHP', 'HTML/CSS', 'React', 'AI Development', 'Machine Learning', 'Problem Solving'].map((skill, index) => (
                <span
                  key={index}
                  className="bg-gradient-to-r from-amber-600 to-orange-700 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex gap-4 mt-8 justify-center">
              <a
                href="/resume.pdf"
                className="bg-gradient-to-r from-amber-600 to-orange-700 text-white px-6 py-3 rounded-lg hover:from-amber-700 hover:to-orange-800 transition duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Download CV
              </a>
              <a
                href="#contact"
                className="border-2 border-amber-600 text-amber-700 px-6 py-3 rounded-lg hover:bg-amber-600 hover:text-white transition duration-300 font-semibold"
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>

        {/* Career Goals */}
        <div className="mt-16 bg-gradient-to-r from-amber-100 to-orange-100 p-8 rounded-2xl">
          <h3 className="text-2xl font-bold text-amber-900 mb-6 text-center">Career Goals & Aspirations</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-amber-900 mb-2">Website Design Passion</h4>
              <p className="text-amber-700 text-sm">
                I love creating beautiful, user-friendly websites that provide exceptional user experiences. 
                Design is where creativity meets functionality.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-amber-900 mb-2">AI Developer Goal</h4>
              <p className="text-amber-700 text-sm">
                My ultimate goal is to become an Artificial Intelligence Developer, creating intelligent 
                systems that can solve complex problems and improve people's lives.
              </p>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-amber-800 font-medium">
              "Combining beautiful web design with intelligent AI to create the future of digital experiences"
            </p>
          </div>
        </div>

        {/* Education Timeline */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-amber-900 mb-8 text-center">Educational Background</h3>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {/* Current Education */}
              <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-amber-600">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h4 className="text-lg font-semibold text-amber-900">Bachelor's Degree in Computer Science</h4>
                    <p className="text-amber-700 font-medium">Madda Walabu University</p>
                    <p className="text-amber-600 text-sm">3rd Year Student</p>
                  </div>
                  <div className="mt-2 md:mt-0">
                    <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">
                      Current
                    </span>
                  </div>
                </div>
              </div>

              {/* High School */}
              <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-orange-500">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h4 className="text-lg font-semibold text-amber-900">Secondary Education (Grade 9-12)</h4>
                    <p className="text-amber-700 font-medium">Regasa Bulto Secondary School</p>
                    <p className="text-amber-600 text-sm">12th Grade Exam at Tikur Anbessa</p>
                  </div>
                  <div className="mt-2 md:mt-0">
                    <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                      2014
                    </span>
                  </div>
                </div>
              </div>

              {/* Elementary School */}
              <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-yellow-500">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h4 className="text-lg font-semibold text-amber-900">Elementary Education (Grade 1-8)</h4>
                    <p className="text-amber-700 font-medium">Abebe Kolu Elementary School</p>
                    <p className="text-amber-600 text-sm">Oromia, West Shewa Zone (Ambo), Jeldu Woreda</p>
                  </div>
                  <div className="mt-2 md:mt-0">
                    <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                      Foundation
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Progress Bars */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-amber-900 mb-8 text-center">Technical Skills</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 border border-amber-100">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-amber-800 font-semibold">{skill.name}</span>
                  <span className="text-amber-600 text-sm">{skill.level}%</span>
                </div>
                <div className="w-full bg-amber-100 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;