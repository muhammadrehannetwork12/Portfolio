import NikeImg from "../assets/nike.png";
import MovieImg from "../assets/Movie.png";
import CalcImg from "../assets/clacul.png";
import Todo from '../assets/Todo.png'
import Web from '../assets/web.png'
import Port from '../assets/Port.png'
import React from "react";

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce",
      img: NikeImg,
      desc: "A simple Ecommerce website using React and Tailwind CSS.",
      link: "#",
    },
    {
      title: "Movie",
      img: MovieImg,
      desc: "A Simple Movie Website using HTML and CSS.",
      link: "#",
    },
    {
      title: "Calculator",
      img: CalcImg,
      desc: "A Simple and Modern Calculator built with HTML , CSS, JS",
      link: "#",
    },
      {
      title: "ToDo App",
      img: Todo,
      desc: "A Simple Todo app using React and Tailwind CSS",
      link: "#",
    },
      {
      title: "Portfolio",
      img: Port,
      desc: "A Simple and Modern Portfolio built with HTML , CSS, JS",
      link: "#",
    },
      {
      title: "Website",
      img: Web,
      desc: "A Simple and Modern Website built with React js and Tailwind CSS",
      link: "#",
    },
  ];
  return (
    <>
     <section className="bg-slate-950 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-12">
          Featured Projects
        </h2>

        {/* Project Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition"
            >
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.desc}</p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-md border border-gray-500 transition"
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>

       
      
      </div>
    </section>
    </>
  );
};

export default Projects;
