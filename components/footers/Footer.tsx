// components/footer/Footer.tsx
"use client";
import React from "react";
import { FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-gray-700 text-white py-8 px-4 md:px-8">
      <div className="max-w-screen-xl mx-auto p-4 md:p-8 flex md:flex-row flex-wrap gap-4 md:gap-2 justify-between">
        {/* Brand Info */}
        <div className="flex flex-col space-y-4 mb-8 md:mb-0">
          <div className="flex items-center gap-2">
            <div className="bg-gray-700 p-1 rounded-full">
              <Image
                src="/images/brand/mainlogo.png"
                width={40}
                height={40}
                alt="brand"
                className="rounded-full"
              />
            </div>
            <p className="font-bold text-lg">The Need Hub</p>
          </div>
          <p>Protect Your Phone with Premium Quality Mobile Covers</p>
          <h1>Royal eShop 15</h1>
          <div className="flex space-x-4">
            {/* <Link href="https://www.youtube.com/channel/UCGj7awcC-5osiIu67cIOqqw ">
              <FaFacebook size={30} />
            </Link> */}
            <Link href="https://www.youtube.com/channel/UCGj7awcC-5osiIu67cIOqqw ">
              <FaYoutube size={30} />
            </Link>
            <Link href="https://x.com/needhub_">
              <FaTwitter size={30} />
            </Link>
            <Link href="https://www.instagram.com/theneedhub_/">
              <FaInstagramSquare size={30} />
            </Link>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-col space-y-4">
          <h3 className="text-xl font-semibold">Categories</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/shop">Mobile Cover</Link>
            </li>
          </ul>
        </div>

        {/* Navigation */}
        <div className="flex flex-col space-y-4">
          <h3 className="text-xl font-semibold">Navigation</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About Us</Link>
            </li>
            <li>
              <Link href="/contact">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div className="flex flex-col space-y-4">
          <h3 className="text-xl font-semibold">Support</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/help">Help center</Link>
            </li>
            {/* <li>
              <Link href="/return&refunds">Returns & Refunds</Link>
            </li> */}
            <li>
              <Link href="/termscondition">Terms of Service</Link>
            </li>
            <li>
              <Link href="/ourpolicy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/shippingPolicy">Shipping Policy</Link>
            </li>
            <li>
              <Link href="/refund-policy">Cancellation & Refund Policy</Link>
            </li>
          </ul>
        </div>
      </div>

      <hr className="w-full h-[2px] bg-white" />
      <div className="text-center mt-8">
        <p>
          &copy; {new Date().getFullYear()} The Need Hub. All Rights Reserved.
        </p>
        <p>
          Designed by{" "}
          <a
            href="https://atlansian.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Atlansian
          </a>
          .
        </p>
      </div>
    </footer>
  );
};

export default Footer;
