"use client";

import React from "react";

const PrivacyPolicyPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10 text-gray-800 dark:text-gray-200">
      <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-8">Effective Date: May 8, 2025</p>

      <section className="space-y-6">
        <div>
          <p>
            Welcome to <strong>TheNeedHub</strong>. We (Royal eShop 15) respect
            your privacy and are committed to protecting your personal
            information. This Privacy Policy explains how we collect, use, and
            safeguard your data when you use our website.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold">1. Information We Collect</h2>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Personal Info: name, email, address, and phone number</li>
            <li>
              Order & Payment Details (processed securely via third-party
              providers)
            </li>
            <li>
              Device & Browsing Data: IP, browser type, visit duration, pages
              visited
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold">
            2. How We Use Your Information
          </h2>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Process and deliver your orders</li>
            <li>Communicate order status and promotional offers</li>
            <li>Improve website experience and customer service</li>
            <li>Prevent fraud and ensure legal compliance</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold">
            3. Sharing Your Information
          </h2>
          <p>
            We do not sell or rent your data. We only share necessary
            information with:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Shipping and payment service providers</li>
            <li>Analytics and marketing platforms (e.g., Google Analytics)</li>
            <li>Government or law enforcement if legally required</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold">4. Cookies & Tracking</h2>
          <p>
            We use cookies to remember preferences, keep track of cart items,
            and gather analytics. You may disable cookies in your browser
            settings.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold">5. Your Rights</h2>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Access, correct, or delete your data</li>
            <li>Request data portability or limit processing</li>
            <li>Unsubscribe from marketing emails anytime</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold">6. Security</h2>
          <p>
            We use secure technologies and encryption to protect your data, but
            no system is completely foolproof.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold">7. Policy Updates</h2>
          <p>
            This policy may change. Updated versions will be posted here with a
            new effective date.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold">8. Contact Us</h2>
          <p>For questions about your data or this policy, please contact:</p>
          <p>
            <strong>Email:</strong> needhub123@gmail.com
            <br />
            <strong>Website:</strong>{" "}
            <a
              href="https://www.theneedhub.com"
              className="text-blue-500 underline"
            >
              https://www.theneedhub.com
            </a>
          </p>
          <h1>Royal eShop 15</h1>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicyPage;
