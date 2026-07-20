"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "./TabButton";

const TAB_DATA = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <ul className="list-disc pl-4 space-y-1">
        <li>Laravel</li>
        <li>React.js</li>
        <li>Next.js</li>
        <li>Tailwind CSS</li>
        <li>JavaScript</li>
        <li>Flutter</li>
        <li>Figma UI/UX</li>
        <li>CapCut</li>
        <li>MySQL</li>
        <li>MongoDB</li>
        <li>Git & GitHub</li>
        <li>C++</li>
        <li>Java</li>
        <li>Firebase</li>
        <li>Vercel</li>
      </ul>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <ul className="list-disc pl-4 space-y-1">
        <li>
          UI/UX design training with RDX Company (Ethiopia) and Empowering Her.
        </li>
        <li>Video editing with CapCut (YouTube self-learning).</li>
        <li>
          Bachelor of Science in Software Engineering (Expected graduation:
          2026) — Addis Ababa Science and Technology University, Ethiopia.
        </li>
        <li>
          Digital skills and job application essentials with IBM and STEMpower.
        </li>
      </ul>
    ),
  },
  {
    title: "Certifications",
    id: "certifications",
    content: (
      <ul className="list-disc pl-4 space-y-1">
        <li>Full-stack Web Development</li>
        <li>Mobile App Development with Flutter</li>
        <li>
          UI/UX Design Skills with RDX Company (Ethiopia) and Empowering Her
        </li>
        <li>Video Editing with CapCut</li>
      </ul>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState("skills");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (newTab) => {
    startTransition(() => {
      setTab(newTab);
    });
  };

  return (
    <section id="about" className="text-white">
      <div className="md:grid md:grid-cols-2 gap-8 items-center py-12 px-6 xl:gap-16 sm:py-20 xl:px-20">
        {/* Left side: image */}
        <Image
          src="/images/aboutImg.jpeg"
          alt="About me profile photo"
          height={500}
          width={500}
          className="rounded-lg shadow-lg"
        />

        {/* Right side: content */}
        <div className="mt-6 md:mt-0 text-left flex flex-col h-full">
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-base lg:text-lg leading-relaxed">
            I am a passionate Full-Stack Web Developer, Mobile App Designer,
            and UI/UX Designer with a strong focus on creating intuitive,
            user-friendly, and visually appealing digital experiences. I enjoy
            building modern web applications, crafting seamless mobile
            interfaces, and designing engaging user journeys that balance
            functionality with aesthetics. My goal is to combine technical
            expertise with creative problem-solving to deliver products that
            not only work flawlessly but also delight users.
          </p>

          {/* Tab buttons */}
          <div className="flex flex-row justify-start mt-8 space-x-4">
            <TabButton
              active={tab === "skills"}
              selectTab={() => handleTabChange("skills")}
            >
              Skills
            </TabButton>

            <TabButton
              active={tab === "education"}
              selectTab={() => handleTabChange("education")}
            >
              Education
            </TabButton>

            <TabButton
              active={tab === "certifications"}
              selectTab={() => handleTabChange("certifications")}
            >
              Certifications
            </TabButton>
          </div>

          {/* Tab content */}
          <div className="mt-8">
            {TAB_DATA.find((t) => t.id === tab).content}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
