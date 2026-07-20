"use client";
import React from "react";
import { FaGithub, FaTelegram, FaInstagram, FaFacebook, FaEnvelope, FaPhone } from "react-icons/fa";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 text-white">
      <h2 className="text-3xl font-bold mb-6">Contact Me</h2>

      <div className="flex gap-4 mt-4">
        <a href="https://github.com/Birtukan-kussa" target="_blank" rel="noopener noreferrer">
          <FaGithub size={28} className="text-[#ADB7BE] hover:text-white transition-colors" />
        </a>
        <a href="https://t.me/your-telegram-handle" target="_blank" rel="noopener noreferrer">
          <FaTelegram size={28} className="text-[#ADB7BE] hover:text-white transition-colors" />
        </a>
        <a href="https://instagram.com/your-instagram-handle" target="_blank" rel="noopener noreferrer">
          <FaInstagram size={28} className="text-[#ADB7BE] hover:text-white transition-colors" />
        </a>
        <a href="https://facebook.com/your-facebook-handle" target="_blank" rel="noopener noreferrer">
          <FaFacebook size={28} className="text-[#ADB7BE] hover:text-white transition-colors" />
        </a>
        <a href="mailto:birtukankussa@gmail.com">
          <FaEnvelope size={28} className="text-[#ADB7BE] hover:text-white transition-colors" />
        </a>
        <a href="tel:+251905043657">
          <FaPhone size={28} className="text-[#ADB7BE] hover:text-white transition-colors" />
        </a>
      </div>
    </section>
  );
};

export default ContactSection;