"use client";
import Image from "next/image";
import React from "react";

const AboutPageTwo = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left Column: Introduction */}
        <div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Our Story
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
            At TheNeedHub, we don’t just offer electronics and gadgets — we
            bring innovation, reliability, and smart living to your fingertips.
            What started as a passion for cutting-edge technology has evolved
            into a trusted destination for modern tech enthusiasts. From daily
            essentials to the latest gadgets, every product is handpicked to
            enhance your lifestyle, simplify your routine, and reflect your
            unique sense of style.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
            Your gadgets are more than tools — they’re a part of your lifestyle.
            That’s why at TheNeedHub, we offer more than just tech — we provide
            products that combine performance, durability, and style. Whether
            into sleek minimalism, bold innovation, or anything in between,
            you’ll find the perfect tech companion to match your vibe and
            elevate your everyday.
          </p>
        </div>

        {/* Right Column: Team */}
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Team Member Card */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
              <div className="relative w-full h-[16rem]">
                <Image
                  src="/images/people/group-image.avif"
                  alt="Team Member 1"
                  className="w-full h-64 object-cover"
                  fill
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Mukat Singh
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Founder & CEO
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  +91 8441818170
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Sections */}
      <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Mission */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Our Mission
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              At TheNeedHub, our mission is to empower self-expression through
              premium mobile accessories. We aim to provide covers that offer
              unbeatable protection without sacrificing personal style. Every
              product we create is a blend of durability, design, and
              innovation—made to keep your device safe and your personality
              front and center.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Our Values
            </h2>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
              <li>Customer-Centric Design</li>
              <li>Reliable Protection with Style</li>
              <li>Innovation That Lasts</li>
              <li>Affordability Without Compromise</li>
              <li>Sustainability & Quality Craftsmanship</li>
            </ul>
          </div>
        </div>

        {/* Vision */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Our Vision
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              We envision a world where mobile accessories are more than just
              functional—they’re fashion statements. Our goal is to be a global
              leader in phone cover innovation, where every customer finds a
              product that feels custom-made. We’re committed to pushing design
              boundaries while staying true to our core: protection, quality,
              and individuality.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPageTwo;
