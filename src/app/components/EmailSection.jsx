"use client";
import React, { useState } from 'react';
import Link from "next/link";
import { FaGithub, FaLinkedin, FaTelegram, FaInstagram, FaFacebook, FaEnvelope, FaPhone } from "react-icons/fa";

const EmailSection = () => {
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setError(false);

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

    try {
      const response = await fetch(endpoint, options);
      const result = await response.json();
      if (response.status === 200) {
        console.log('email sent successfully');
        setEmailSubmitted(true);
        e.target.reset();
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section id="contact" className="grid md:grid-cols-2 my-12 md:my-12 py-24 gap-4 relative">
      <div className="absolute  rounded-full h-80 w-80 blur-3xl z-0 bg-[radial-gradient(ellipse_at_center,_#6B21A8_0%,_transparent_100%)] top-full -left-4 transform -translate-x-1/2 -translate-y-1/2"></div>
      <div className="z-10">
        <h5 className="text-xl font-bold text-white my-2">Let's Connect</h5>
        <p className="text-[#ADB7BE] mb-4 max-w-md">
          I'm open to discussing new projects, creative ideas,
          or opportunities to be part of your visions. Feel free to reach out to me through the form, and
          I'll get back to you as soon as possible.
        </p>

        <div className="socials flex flex-col gap-4">
          <Link
            href="tel:+251905043657"
            className="flex items-center gap-3 text-[#ADB7BE] hover:text-white transition-colors"
          >
            <FaPhone size={22} />
            <span>+251 905 043 657</span>
          </Link>

          <Link
            href="mailto:birtukankussa@gmail.com"
            className="flex items-center gap-3 text-[#ADB7BE] hover:text-white transition-colors"
          >
            <FaEnvelope size={22} />
            <span>birtukankussa@gmail.com</span>
          </Link>

          <Link
            href="https://t.me/CHIIRRO"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[#ADB7BE] hover:text-white transition-colors"
          >
            <FaTelegram size={22} />
            <span>https://t.me/CHIIRRO</span>
          </Link>

          <Link
            href="https://github.com/Birtukan-kussa"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[#ADB7BE] hover:text-white transition-colors"
          >
            <FaGithub size={22} />
            <span>Birtukan-kussa</span>
          </Link>

          <Link
            href="https://www.linkedin.com/in/bertukan-kussa-b662123a2"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[#ADB7BE] hover:text-white transition-colors"
          >
            <FaLinkedin size={22} />
            <span>Bertukan Kussa</span>
          </Link>

          <Link
            href="https://instagram.com/_chirro57"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[#ADB7BE] hover:text-white transition-colors"
          >
            <FaInstagram size={22} />
            <span>_chirro57</span>
          </Link>

          <Link
            href="https://facebook.com/BK-Chirro"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[#ADB7BE] hover:text-white transition-colors"
          >
            <FaFacebook size={22} />
            <span>BK Chirro</span>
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
            required
            placeholder="bkkk@gmail.com"
            className="p-2 rounded-lg border border-[#33353F] bg-[#18191E] text-gray-100 text-sm placeholder-[#9CA2A9] block"

          />
          </div>

          <div className="mb-6">
          <label htmlFor="Subject" className="text-white block mb-2 text-sm font-medium ">Subject</label> 
          <input
            name="subject"
            id="Subject"
            type="text"
            required
            placeholder="Just want to say hi!"
            className="p-2 rounded-lg border border-[#33353F] bg-[#18191E] text-gray-100 text-sm placeholder-[#9CA2A9] block"

          />
          </div>

          <div className="mb-6">
          <label htmlFor="message" className="text-white block mb-2 text-sm font-medium ">Message</label> 
          <textarea
            name="message"
            id="message"
            required
            className="p-2 rounded-lg border border-[#33353F] bg-[#18191E] text-gray-100 text-sm placeholder-[#9CA2A9] block w-full h-32"
            placeholder="Write your message here..."
          />
          </div> 

          <button
            type="submit"
            disabled={isSending}
            className={`font-medium py-2.5 px-5 rounded-lg w-full transition duration-300 text-white
              ${isSending ? "bg-gray-500 cursor-not-allowed" : ""}
              ${!isSending && emailSubmitted ? "bg-green-600 hover:bg-green-700" : ""}
              ${!isSending && error ? "bg-red-600 hover:bg-red-700" : ""}
              ${!isSending && !emailSubmitted && !error ? "bg-purple-600 hover:bg-purple-700" : ""}
            `}
          >
            {isSending
              ? "Sending..."
              : emailSubmitted
              ? "Message Sent ✓"
              : error
              ? "Failed — Try Again"
              : "Send Message"}
          </button>

        </form>
      </div>
    </section>
  );
};

export default EmailSection;