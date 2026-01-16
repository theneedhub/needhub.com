"use client";

import React from "react";

const TermsAndConditionsPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 text-black bg-white">
      <h1 className="text-4xl font-extrabold mb-4 text-center">
        Terms & Conditions
      </h1>
      <p className="text-center text-sm text-gray-600 mb-10">
        Last Updated: <span className="font-medium">May 8, 2025</span>
      </p>

      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-bold mb-3">1. Acceptance of Terms</h2>
          <p className="leading-relaxed">
            By accessing or using TheNeedHub, you agree to comply with and be
            bound by these Terms and Conditions. If you disagree with any part
            of the terms, please do not use our website.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3">2. Eligibility</h2>
          <ul className="list-disc pl-6 space-y-1 text-[16px]">
            <li>You must be at least 13 years old to use our platform.</li>
            <li>
              You are responsible for maintaining your account credentials.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3">
            3. Product Information & Pricing
          </h2>
          <p className="leading-relaxed">
            While we strive for accuracy, we are not responsible for
            typographical errors or price inaccuracies. Prices may change at any
            time without prior notice.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3">4. Orders & Payments</h2>
          <ul className="list-disc pl-6 space-y-1 text-[16px]">
            <li>All orders are subject to availability and confirmation.</li>
            <li>Payments must be made through our secure checkout system.</li>
            <li>We do not store any of your payment details on our servers.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3">5. Shipping & Delivery</h2>
          <p className="leading-relaxed">
            Delivery timelines are estimates and may vary due to location or
            logistics issues. We strive to dispatch items promptly.
          </p>
        </section>

        {/* <section>
          <h2 className="text-2xl font-bold mb-3">6. Returns & Refunds</h2>
          <p className="leading-relaxed">
            We offer no return window for most products. To initiate a
            return, please read our{" "}
            <a href="/return-policy" className="underline">
              Return Policy
            </a>
            .
          </p>
        </section> */}

        <section>
          <h2 className="text-2xl font-bold mb-3">6. Intellectual Property</h2>
          <p className="leading-relaxed">
            All content on TheNeedHub, including images, designs, and text, is
            our intellectual property. Unauthorized use is strictly prohibited.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3">
            7. Limitation of Liability
          </h2>
          <p className="leading-relaxed">
            We shall not be liable for any indirect, incidental, or
            consequential damages arising out of or in connection with your use
            of the site.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3">8. Modifications to Terms</h2>
          <p className="leading-relaxed">
            We may update these terms at any time. Continued use of the site
            means you accept any changes made.
          </p>
        </section>

        <section>
          <div>
            <h2 className="text-2xl font-semibold">9. Contact Us</h2>
            <p>For questions about your data or this policy, please contact:</p>
            <p>
              <strong>Email:</strong> needhub123@gmail.com
              <br />
              <strong>Website:</strong>{" "}
              <a
                href="https://theneedhub.com"
                className="text-blue-500 underline"
              >
                https://www.theneedhub.com
              </a>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default TermsAndConditionsPage;
