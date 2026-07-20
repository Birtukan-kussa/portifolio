"use client";
import React from 'react';
import Link from "next/link"; // ✅ lowercase 'link'
import Image from "next/image";

const EmailSection = () => {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      email: e.target.email.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
    }

    const JSONdata = JSON.stringify(data);
    const endpoint = '/api/send';

    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSONdata,
    };
    const response = await fetch(endpoint, options);
    const result = await response.json();
    if (response.status === 200) {
      console.log('email sent successfully');
    }
  }
  return (
    <section className="grid md:grid-cols-2 my-12 md:my-12 py-24 gap-4 relative">
      <div className="absolute  rounded-full h-80 w-80 blur-3xl z-0 bg-[radial-gradient(ellipse_at_center,_#6B21A8_0%,_transparent_100%)] top-full -left-4 transform -translate-x-1/2 -translate-y-1/2"></div>
      <div className="z-10">
        <h5 className="text-xl font-bold text-white my-2">Let's Connect</h5>
        <p className="text-[#ADB7BE] mb-4 max-w-md">
          I'm open to discussing new projects, creative ideas,
          or opportunities to be part of your visions. Feel free to reach out to me through the form, and
          I'll get back to you as soon as possible.
        </p>

        <div className="socials flex flex-row gap-4">
          <Link href="https://github.com" target="_blank">
            <Image
              src="/github.svg"   // ✅ direct from /public
              alt="Github Icon"
              width={30}
              height={30}
              className="hover:opacity-70 text-white fill-black"
            />
          </Link>

          <Link href="https://linkedin.com" target="_blank">
            <Image
              src="/linkedin.svg" // ✅ direct from /public
              alt="Linkedin Icon"
              width={30}
              height={30}
              className="hover:opacity-70 text-white fill-black"
            />
          </Link>
        </div>
      </div>

      <div>
        <form className="flex flex-col" onSubmit={handleSubmit}>
          <div className="mb-6">
          <label htmlFor="email" className="text-white block mb-2 text-sm font-medium ">Your Email</label> 
          <input
            name = "email"
            id="email"
            type="email"
            placeholder="bkkk@gmail.com"
            className="p-2 rounded-lg border border-[#33353F] bg-[#18191E] text-gray-100 text-sm placeholder-[#9CA2A9] block"

          />
          </div>

          <div className="">
          <label htmlFor="Subject" className="text-white block mb-2 text-sm font-medium ">Subject</label> 
          <input
            name="subject"
            id="Subject"
            type="text"
            placeholder="Just want to say hi!"
            className="p-2 rounded-lg border border-[#33353F] bg-[#18191E] text-gray-100 text-sm placeholder-[#9CA2A9] block"

          />
          </div>

          <div className="mb-6">
          <label htmlFor="message" className="text-white block mb-2 text-sm font-medium ">Message</label> 
          <textarea
            name="message"
            id="message"
            className="p-2 rounded-lg border border-[#33353F] bg-[#18191E] text-gray-100 text-sm placeholder-[#9CA2A9] block w-full h-32"
            placeholder="Write your message here..."
          />
          </div> 
          <button 
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2.5 px-5 rounded-lg w-full transition duration-300">Send Message</button>

        </form>
      </div>
    </section>
  );
};

export default EmailSection;
