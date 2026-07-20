"use client";
import React, { useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";

const projectsData = [
  {
    id: 1,
    title: "Travel Website",
    description: "A travel website built with React and Tailwind CSS.",
    image: "/images/travel.png",
    tag: ["All", "Web"],
    gitUrl: "/",
    previewUrl: "/",
  },
  {
    id: 2,
    title: "Restaurant Website",
    description: "A restaurant website built with React and Tailwind CSS.",
    image: "/images/DeliveryKichen.png",
    tag: ["All", "Web"],
    gitUrl: "/",
    previewUrl: "/",
  },
  {
    id: 3,
    title: "Food Finder Website",
    description: "A food finder website built with React and Tailwind CSS.",
    image: "/images/foodFinder.png",
    tag: ["All", "Web"],
    gitUrl: "/",
    previewUrl: "/",
  },
  {
    id: 4,
    title: "Eye Care Website",
    description: "An eye care website built with React and Tailwind CSS.",
    image: "/images/AboutUs.png",
    tag: ["All", "Web"],
    gitUrl: "/",
    previewUrl: "/",
  },
  {
    id: 5,
    title: "E-Commerce Clothing Store",
    description: "An e-commerce site built with Dart, C++ and Tailwind CSS.",
    image: "/images/Ecommerce.png",
    tag: ["All", "Web"],
    gitUrl: "/",
    previewUrl: "/",
  },
  {
    id: 6,
    title: "Uni-mate App",
    description: "A Uni-Mate app (LMS-like) built with Dart, C++ and Tailwind CSS.",
    image: "/images/Unimate.png",
    tag: ["All", "Web"],
    gitUrl: "/",
    previewUrl: "/",
  },
];

const ProjectSection = () => {
  const [tag, setTag] = useState("All");

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  return (
    <section id="projects" className="py-10">
      <h2 className="text-3xl font-bold text-white mb-6">My Projects</h2>

      {/* Tag Buttons */}
      <div className="text-white flex flex-row justify-center items-center gap-2 py-3">
        {["All", "Web", "Mobile", "UI/UX"].map((tagName) => (
          <ProjectTag
            key={tagName}
            onClick={handleTagChange}
            name={tagName}
            isSelected={tag === tagName}
          />
        ))}
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            imgUrl={project.image}
            gitUrl={project.gitUrl}
            previewUrl={project.previewUrl}
          />
        ))}
      </div>
    </section>
  );
};

export default ProjectSection;
