"use client";
import React from 'react'
import Image from 'next/image'
import { TypeAnimation } from 'react-type-animation';


const HeroSection = () => {
  return (
    <section>
     <div className="grid grid-cols-1 sm:grid-cols-12">
        <div className="col-span-7 place-self-center text-center sm:text-left">
            <h1 className="text-white mb-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-pink-600">
                 Hello, I'm {""} 
              </span>
              <br/>
              <TypeAnimation
                sequence={[
                  'Birtukan',
                  1000,
                  'web developer',
                  1000,
                  'Mobile developer',
                  1000,
                  'UI/UX designer',
                  1000
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              /> 
            </h1>
            <p className="text-[#ADB7BE] text-base sm:text-lg mb-6 lg:text-xl ">A passionate software developer specializing in
             building exceptional digital experiences.
            </p>
            <div>
              <a
                href="/BekiCoverLetter.pdf"
                download
                className="px-6 py-3 w-full sm:w-fit rounded-full mr-4 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 hover:bg-slate-200 text-white inline-block text-center"
              >
                Hire Me
              </a>

              <a
                href="/BekiCV.pdf"
                download
                className="px-1 py-1 w-full sm:w-fit rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 hover:bg-slate-800 text-white border mt-3 inline-block"
              >
                <span className="block bg-[#121212] hover:bg-slate-800 rounded-full px-5 py-2 text-center"> Download CV</span>
              </a>
            </div>
        </div>
        <div className="col-span-5 place-self-center mt-4 lg:mt-0 ">
          <div className="rounded-full bg-[#181818] w-[300px] h-[300px] flex justify-center items-center overflow-hidden relative">
            <Image 
             src="/images/profile.jpg"
             alt="hero-image" 
             width={300} 
             height={300} 
             className="object-cover"
             />
          </div>
        </div>
     </div>
    </section>
  )
}

export default HeroSection