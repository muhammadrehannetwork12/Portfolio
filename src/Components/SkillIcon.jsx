import { FaHtml5, FaCss3Alt, FaJs, FaReact } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const SkillIcon = () => {
  const skills = [
    { name: "HTML", icon: <FaHtml5 className="text-orange-500 text-4xl" />, level: 90, color: "#f97316" },
    { name: "CSS", icon: <FaCss3Alt className="text-blue-500 text-4xl" />, level: 88, color: "#2563eb" },
    { name: "JavaScript", icon: <FaJs className="text-yellow-400 text-4xl" />, level: 75, color: "#facc15" },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400 text-4xl" />, level: 85, color: "#06b6d4" },
    { name: "React.js", icon: <FaReact className="text-cyan-500 text-4xl" />, level: 80, color: "#22d3ee" },
  ];

  return (
    <section className="py-16 bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          My Skills
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-10">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-900 p-6 rounded-xl shadow-lg flex flex-col items-center hover:shadow-2xl transition transform hover:-translate-y-2"
            >
              {/* Icon */}
              {skill.icon}
              <h3 className="mt-4 text-lg sm:text-xl font-semibold">
                {skill.name}
              </h3>

              {/* Circular Progress */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 mt-6">
                <CircularProgressbar
                  value={skill.level}
                  text={`${skill.level}%`}
                  styles={buildStyles({
                    pathColor: skill.color,
                    textColor: "#fff",
                    trailColor: "#374151",
                    textSize: "16px",
                  })}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillIcon;
