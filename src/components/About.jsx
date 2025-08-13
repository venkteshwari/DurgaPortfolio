import React, { useState, useEffect } from "react";
import './About.css';
import { Phone, Mail, MapPin, Laptop, GraduationCap, Calendar, Briefcase, Award, Code } from "lucide-react";

const sections = [
  {
    title: "CONTACT",
    content: [
      { icon: <Phone size={20} />, text: "+19 9975177901" },
      { icon: <Mail size={20} />, text: "durgadimple1995@gmail.com" },
      { icon: <MapPin size={20} />, text: "India" },
      { icon: <Laptop size={20} />, text: "Open to Remote, Open to Hybrid" },
    ]
  },
  {
    title: "EDUCATION",
    content: [
      { icon: <GraduationCap size={20} />, text: "Bacholer of Computer Application, Yashwantrao Chavan Maharashtra Open University" },
      { icon: <Calendar size={20} />, text: "Jun '14 — Jul '16" },
      { icon: <MapPin size={20} />, text: "Mumbai, India" }
    ]
  },
  {
    title: "EXPERIENCE",
    content: [
      { icon: <Award size={20} />, text: "7+ years of experience in technology" },
      { icon: <Code size={20} />, text: "Used ASP.NET Core MVC, C#, SQL, MySQL, Web API" },
      { icon: <Briefcase size={20} />, text: "Senior Software Developer, Prosares Solution Pvt Ltd" },
      { icon: <Calendar size={20} />, text: "May '19 — Present" },
      { icon: <MapPin size={20} />, text: "Mumbai, India" }
    ]
  },
  {
    title: "SKILLS",
    content: [
      { icon: <Code size={20} />, text: "C#" },
      { icon: <Code size={20} />, text: "ASP.NET MVC" },
      { icon: <Code size={20} />, text: "ASP.NET Core" },
      { icon: <Code size={20} />, text: "ASP.NET (WebAPI)" },
      { icon: <Code size={20} />, text: "Azure App Services" },
      { icon: <Code size={20} />, text: "SQL" },
      { icon: <Code size={20} />, text: "MySQL" },
      { icon: <Code size={20} />, text: "AngularJS" },
      { icon: <Code size={20} />, text: "ReactJS" },
      { icon: <Code size={20} />, text: "JQuery" },
      { icon: <Code size={20} />, text: "JSON" },
      { icon: <Code size={20} />, text: "AJAX" },
      { icon: <Code size={20} />, text: "JavaScript" },
      { icon: <Code size={20} />, text: "HTML" },
      { icon: <Code size={20} />, text: "CSS" },
      { icon: <Code size={20} />, text: "Bootstrap" }
    ]
  }
];

const About = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % sections.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="py-20 bg-white text-gray-900 font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 px-6">

        {/* Left Side */}
        <div className="md:w-1/2">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 leading-tight animated-text font-heading">
            <span className="text-gray-500">Experienced</span>{" "}
            <span className="text-black">Software Developer</span>
          </h1>
          <p className="text-md sm:text-md md:text-lg mb-4 leading-relaxed">
            I am a software developer with 7+ years of experience building and working on multiple projects using ASP.NET Core MVC, C#, SQL, MySQL, and Web API. I am passionate about creating efficient, scalable, and user-friendly software solutions.
          </p>
          <p className="text-md sm:text-md md:text-lg leading-relaxed">
            My approach combines strong technical skills with a commitment to delivering high-quality projects, collaborating with teams, and continuously learning new technologies.
          </p>
        </div>

        {/* Right Side */}
        <div className="md:w-1/2 relative h-auto sm:h-96 md:h-full flex flex-col items-center justify-center text-center md:text-left mt-8 md:mt-0">
          {sections.map((section, index) => (
            <div
              key={index}
              className={`transition-opacity duration-700 w-full ${
                index === current ? "opacity-100 relative" : "opacity-0 pointer-events-none absolute top-0 left-0"
              }`}
            >
              <h3 className="font-semibold text-2xl sm:text-3xl md:text-3xl lg:text-4xl mb-4 font-heading">
                {section.title}
              </h3>

              {section.title === "SKILLS" ? (
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2 justify-start md:justify-start">
                  {section.content.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm sm:text-base md:text-lg lg:text-xl justify-start md:justify-start">
                      {item.icon} <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-2 text-sm sm:text-base md:text-lg lg:text-xl items-start md:items-start">
                  {section.content.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 justify-start md:justify-start">
                      {item.icon} <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
