import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Time Tracking Management",
    aim: "Maintain Projects & Resource Allocations, Resource Timesheet, Budget Allocation.",
    role: "Development, Deployments (UAT/Prod), Testing, Productionize",
    dev: "Timesheet Screen, Resource Allocation Screen, Budget Allocation Screen, Tables & Procedures Creation, Utility Creation to Trigger Mail, Teams Management",
    tech: ["ASP.NET Core", "AJAX", "JSON", "MySQL", "Azure Services"],
    img: "https://leapmax.ai/wp-content/uploads/2024/02/Time-Tracking-Significance.webp",
    live: "#",
    github: "#",
  },
  {
    title: "Quality Inspection",
    aim: "Digitize the physical process for real-time tracking and reporting.",
    role: "Development, Deployments (UAT/Prod), Testing, Productionize",
    dev: "Dashboard with Filters, Reports with Filters, Transaction Approval Flows, Utility to Sync User Data via SAP, Tables & Procedures Creation, Teams Management",
    tech: ["ASP.NET MVC", "AJAX", "jQuery", "JSON", "SQL", "Azure Services"],
    img: "https://www.qualitymag.com/ext/resources/Issues/2023/March/Vision-and-Sensors/System-Integration/VS0323-System-Integration-AI-based-Quality-Inspection.webp?1678551028",
    live: "#",
    github: "#",
  },
  {
    title: "Bid Request Management",
    aim: "Implement BID Management in Vendor Portal for POs and Invoice Processing with SAP integration.",
    role: "Development, Deployments (UAT), Testing",
    dev: "Dashboard with Filters, Reports with Filters, Transaction Approval Flows, Utility for Mailing, Tables & Procedures Creation, Teams Management",
    tech: ["ASP.NET MVC", "AJAX", "JSON", "jQuery", "SQL"],
    img: "https://headerbidding.co/wp-content/uploads/2023/11/image-768x492.webp",
    live: "#",
    github: "#",
  },
  {
    title: "Performance App",
    aim: "Rating and KRA forms with dynamic role-based questions and response capturing.",
    role: "Development, Deployments (UAT/Prod), Testing, Productionize",
    dev: "Dashboard with Filters, Reports with Filters, Transaction Approval Flows, Master Pages, Tables & Procedures Creation",
    tech: ["ASP.NET Core", "jQuery", "AJAX", "SQL"],
    img: "https://eu-images.contentstack.com/v3/assets/blt69509c9116440be8/blte8f8a8129417ae63/66858b615afb538c2405f830/application_performance-ArtemisDiana-alamy.jpg?width=1280&auto=webp&quality=80&format=jpg&disable=upscale",
    live: "#",
    github: "#",
  },
  {
    title: "Application Framework",
    aim: "Build common structure to create dynamic form controls directly from database.",
    role: "Development, Testing",
    dev: "Dynamic form controls generation",
    tech: ["ReactJS", "ASP.NET Core (WebAPI)", "SQL"],
    img: "https://infostride.com/wp-content/uploads/2021/09/Top-7-Web-Development-Frameworks-in-2023-1.png",
    live: "#",
    github: "#",
  },
  {
    title: "File Storage",
    aim: "Achieve file transfer in 3 stages via SAP and track files using barcodes.",
    role: "Development, Deployments (UAT), Testing",
    dev: "Dashboard with Filters, Reports with Filters, Barcode Creation & Scanning, Transaction Approval Flows, Utility to Sync File Data via SAP, Tables & Procedures Creation",
    tech: ["ASP.NET Core", "AJAX", "jQuery", "JSON", "SQL"],
    img: "https://media.geeksforgeeks.org/wp-content/uploads/20250422160331865422/Cloud-Storage.webp",
    live: "#",
    github: "#",
  },
  {
    title: "Compliance Management System",
    aim: "Maintain records and generate compliance reports every financial year.",
    role: "Development, Deployments (UAT/Prod), Testing, Productionize",
    dev: "Dashboard with Filters, Reports with Filters, Transaction Approval Flows, Tables & Procedures Creation",
    tech: ["ASP.NET MVC", "Entity Framework", "jQuery", "AJAX", "SQL", "JSON"],
    img: "https://mlfk3cv5yvnx.i.optimole.com/cb:HA53.300ea/w:1200/h:627/q:mauto/f:best/https://www.ninjaone.com/wp-content/uploads/2025/06/How-to-Change-When-Typing-into-List-View-Action-in-Windows-10-File-Explorer.png",
    live: "#",
    github: "#",
  },
  {
    title: "Procurement",
    aim: "Procurement portal with request and approval process.",
    role: "Development, Testing",
    dev: "Dashboard with Filters, Reports with Filters, Transaction Approval Flows, Tables & Procedures Creation",
    tech: ["ASP.NET MVC", "AJAX", "jQuery", "ASP.NET WebAPI", "MySQL"],
    img: "https://cdn.prod.website-files.com/6679a7c1c840dbf41883f4aa/6734c8573025943219d0b4ed_Procurement.webp",
    live: "#",
    github: "#",
  },
  {
    title: "ATR",
    aim: "Generate reports for every financial year and track audits and timesheets.",
    role: "Development, Testing",
    dev: "Dashboard with Filters, Reports with Filters, Transaction Approval Flows, Tables & Procedures Creation",
    tech: ["ASP.NET Core", "AJAX", "Azure Database", "SQL (Dynamic Queries)"],
    img: "https://www.atr-aircraft.com/wp-content/uploads/2024/08/Option-4.png",
    live: "#",
    github: "#",
  },
  {
    title: "Dealer Incentives",
    aim: "Users at dealer level initiate incentive-related spends in the system.",
    role: "Development, Deployments (UAT/Prod), Testing, Productionize",
    dev: "Dashboard with Filters, Transaction Approval Flows, Tables & Procedures Creation",
    tech: ["ASP.NET Core", "jQuery", "AJAX", "SQL"],
    img: "https://cdn.prod.website-files.com/666fdec617b81d256ca8f1e5/68417ec8667101948bac3910_sales_incentives_common_pitfalls_and_how_to_avoid_them.webp",
    live: "#",
    github: "#",
  },
  {
    title: "WSW",
    aim: "Covid Status tracking – employees health status daily update.",
    role: "Development, Testing",
    dev: "Dashboard with Filters, Reports with Filters, Master Pages, Tables & Procedures Creation",
    tech: ["ASP.NET MVC", "jQuery", "AJAX", "SQL"],
    img: "https://www.sedus.com/fileadmin/_processed_/1/3/csm_Referenz_WSW-Software_08_eca4704b0e.jpg",
    live: "#",
    github: "#",
  },
  {
    title: "Annual Compliance",
    aim: "Compliance against questionnaires to managers via employees and generate reports.",
    role: "Development, Deployments (UAT/Prod), Testing, Productionize",
    dev: "Reports trigger via Mail, Transaction Approval Flows, Tables & Procedures Creation",
    tech: ["ASP.NET MVC", "SQL", "ASP.NET WebAPI"],
    img: "https://corpbiz.io/learning/wp-content/uploads/2020/01/Annual-Compliance-for-Public-Limited-Company.jpg",
    live: "#",
    github: "#",
  },
  {
    title: "Canteen Management System",
    aim: "Booking/order food online, maintaining daily orders and report creation.",
    role: "Development, Testing",
    dev: "Dashboard with Filters, Reports with Filters, Tables & Procedures Creation",
    tech: ["ASP.NET Core", "AJAX", "JSON", "jQuery", "SQL"],
    img: "https://www.atss.in/wp-content/uploads/2020/11/canteen-management-system.webp",
    live: "#",
    github: "#",
  },
  {
    title: "Raw Material Inventory",
    aim: "Manage Raw Material, Inventory & Finished Goods flow.",
    role: "Development, Testing",
    dev: "Dashboard with Filters, Reports with Filters, Transaction Approval Flows, Tables & Procedures Creation",
    tech: ["ASP.NET Core", "AJAX", "jQuery", "ASP.NET API", "SQL"],
    img: "https://t4.ftcdn.net/jpg/06/92/75/29/360_F_692752958_SwuOB79oUQn3DGB2qObxX14wqd1G1JU8.jpg",
    live: "#",
    github: "#",
  },
  {
    title: "Vendor Portal",
    aim: "Verify vendors' data using government API services and approve vendors.",
    role: "Development, Testing",
    dev: "Dashboard with Filters, Transaction Approval Flows, Tables & Procedures Creation",
    tech: ["ASP.NET MVC", "jQuery", "Azure Services"],
    img: "https://www.convergentis.com/hubfs/Key%20Features%20in%20Procure%20to%20Pay%20Vendor%20Portal-1.webp",
    live: "#",
    github: "#",
  },
  {
    title: "Mechaniq (Motor System Analyzer)",
    aim: "Third-party client tools scan car motors and list all spare parts in the portal.",
    role: "Development, Testing",
    dev: "Transaction Screen",
    tech: ["AngularJS", "ASP.NET (WebAPI)", "SQL"],
    img: "https://www.shutterstock.com/image-photo/auto-mechanic-checking-ecu-engine-600nw-2315271179.jpg",
    live: "#",
    github: "#",
  },
];

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const p = projects[currentIndex];

  const nextProject = () =>
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  const prevProject = () =>
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);

  return (
    <section
      id="projects"
      className="py-20 bg-gray-100 flex flex-col justify-center items-center min-h-screen scroll-smooth"
    >
      {/* Counter for Desktop/Tablet */}
      <div className="hidden md:block mb-6 text-gray-500 font-medium text-lg">
        Project {currentIndex + 1}/{projects.length}
      </div>

      <div className="relative w-full max-w-4xl flex flex-col md:flex-row items-center">

        {/* Left Arrow (Desktop/Tablet) */}
        <button
          onClick={prevProject}
          className="hidden md:flex absolute left-0 z-20 p-3 bg-gray-800 text-white rounded-full hover:bg-gray-900 transition-colors"
        >
          <FaArrowLeft size={20} />
        </button>

        {/* Project Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={p.title}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-xl w-full p-6 mx-4"
          >
            <img
              src={p.img}
              alt={p.title}
              className="rounded-xl w-full h-64 object-cover mb-6"
            />
            <h2 className="text-3xl font-bold text-yellow-500 mb-4">{p.title}</h2>
            <p className="mb-2"><strong>Aim:</strong> {p.aim}</p>
            <p className="mb-2"><strong>Role:</strong> {p.role}</p>
            <p className="mb-2"><strong>Development:</strong> {p.dev}</p>
            <div className="flex flex-wrap mt-2 mb-4">
              {p.tech.map((t, idx) => (
                <span
                  key={idx}
                  className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm mr-2 mb-2"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap md:flex-nowrap space-x-0 md:space-x-4 gap-2">
              <a
                href={p.live}
                className="flex items-center space-x-2 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
              >
                <FaExternalLinkAlt /> <span>Live Demo</span>
              </a>
              <a
                href={p.github}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
              >
                <FaGithub /> <span>GitHub</span>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Right Arrow (Desktop/Tablet) */}
        <button
          onClick={nextProject}
          className="hidden md:flex absolute right-0 z-20 p-3 bg-gray-800 text-white rounded-full hover:bg-gray-900 transition-colors"
        >
          <FaArrowRight size={20} />
        </button>

        {/* Mobile Counter & Arrows (Below Card) */}
        <div className="flex md:hidden flex-col items-center mt-6 w-full">
          <div className="mb-4 text-gray-500 font-medium text-lg">
            Project {currentIndex + 1}/{projects.length}
          </div>
          <div className="flex justify-between w-full px-16">
            <button
              onClick={prevProject}
              className="p-3 bg-gray-800 text-white rounded-full hover:bg-gray-900 transition-colors"
            >
              <FaArrowLeft size={20} />
            </button>
            <button
              onClick={nextProject}
              className="p-3 bg-gray-800 text-white rounded-full hover:bg-gray-900 transition-colors"
            >
              <FaArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
