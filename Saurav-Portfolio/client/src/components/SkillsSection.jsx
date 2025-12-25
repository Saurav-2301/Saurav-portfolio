import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import htmlIcon from "@/assets/icons/html.png";
import cssIcon from "@/assets/icons/css.png";
import jsIcon from "@/assets/icons/javascript.png";
import reactIcon from "@/assets/icons/react.png";
import nodejsIcon from "@/assets/icons/nodejs.png";
import expressIcon from "@/assets/icons/express.png";
import mongodbIcon from "@/assets/icons/mongodb.png";
import gitIcon from "@/assets/icons/git.png";
import githubIcon from "@/assets/icons/github.png";
import vscodeIcon from "@/assets/icons/vscode.png";
import sqlIcon from "@/assets/icons/sql.png";
import mysqlIcon from "@/assets/icons/mysql.png";
import tailwindcssIcon from "@/assets/icons/tailwindcss.png";


const skills = [
  // ----- Frontend -----
  { name: "HTML5", level: 90, category: "frontend", icon: "html" },
  { name: "CSS3", level: 85, category: "frontend", icon: "css" },
  {name: "tailwindcss", level: 75, category: "frontend", icon: "tailwindcss"},
  { name: "JavaScript", level: 75, category: "frontend", icon: "javascript" },
  { name: "React.js", level: 70, category: "frontend", icon: "react" },

  // ----- Backend -----
  { name: "Node.js", level: 60, category: "backend", icon: "nodejs" },
  { name: "Express.js", level: 55, category: "backend", icon: "express" },
  { name: "MongoDB", level: 50, category: "backend", icon: "mongodb" },

  // ----- Tools -----
  { name: "Git", level: 70, category: "tools", icon: "git" },
  { name: "GitHub", level: 75, category: "tools", icon: "github" },
  { name: "VS Code", level: 90, category: "tools", icon: "vscode" },
  { name: "MySQL", level: 60, category: "tools", icon: "mysql" },
  { name: "SQL", level: 55, category: "tools", icon: "sql" },
];

// -------------------------------
const categories = [
  { id: "all", label: "All Skills", color: "bg-gradient-to-r from-purple-500 to-pink-500" },
  { id: "frontend", label: "Frontend", color: "bg-gradient-to-r from-blue-500 to-cyan-500" },
  { id: "backend", label: "Backend", color: "bg-gradient-to-r from-green-500 to-emerald-500" },
  { id: "tools", label: "Tools", color: "bg-gradient-to-r from-orange-500 to-yellow-500" },
];

// -------------------------------
const iconImages = {
  html: htmlIcon,
  css: cssIcon,
  javascript: jsIcon,
  react: reactIcon,
  nodejs: nodejsIcon,
  express: expressIcon,
  mongodb: mongodbIcon,
  git: gitIcon,
  github: githubIcon,
  vscode: vscodeIcon,
  sql: sqlIcon,
  mysql: mysqlIcon,
  tailwindcss: tailwindcssIcon,
};

// -------------------------------
const SkillBar = ({ level }) => (
  <div className="w-full h-3 bg-secondary/20 rounded-full overflow-hidden">
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: `${level}%` }}
      transition={{ duration: 1.5 }}
      className={`h-full rounded-full ${
        level >= 75
          ? "bg-gradient-to-r from-green-400 to-emerald-500"
          : level >= 50
          ? "bg-gradient-to-r from-amber-400 to-yellow-500"
          : "bg-gradient-to-r from-pink-500 to-red-500"
      }`}
    />
  </div>
);

// -------------------------------
export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  // Ensures perfect ordered display
  const orderedSkills = skills.sort((a, b) => {
    const order = ["frontend", "backend", "tools"];
    return order.indexOf(a.category) - order.indexOf(b.category);
  });

  const filteredSkills =
    activeCategory === "all"
      ? orderedSkills
      : orderedSkills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-24 px-4 bg-gradient-to-br from-background via-secondary/5 to-background">
      <div className="container mx-auto max-w-6xl">

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/80 mb-3">
            My Skills
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Technologies I work with and improve every day.
          </p>
        </motion.div>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeCategory === category.id
                  ? `${category.color} text-white shadow-lg scale-105`
                  : "bg-secondary/40 hover:bg-secondary/60 text-foreground"
              }`}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.label}
            </motion.button>
          ))}
        </div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                className="bg-card p-6 rounded-2xl border border-border/20 hover:border-primary/60 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img src={iconImages[skill.icon]} className="w-10 h-10" alt={skill.name} />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{skill.name}</h3>
                    <p className="text-sm text-muted-foreground">{skill.level}% proficiency</p>
                  </div>
                </div>

                <SkillBar level={skill.level} />

                <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>Basic</span>
                  <span>Intermediate</span>
                  <span>Expert</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
