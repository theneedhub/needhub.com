"use client";

import React from "react";

const ShippingPolicyPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 bg-gray-50 dark:bg-gray-900 rounded-lg shadow-lg my-5">
      <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white mb-4">
        Shipping Policy
      </h1>
      <p className="text-sm text-gray-500 mb-6 italic">
        Effective Date: May 8, 2025
      </p>

      <section className="space-y-8 text-gray-700 dark:text-gray-300">
        <div>
          <p className="leading-relaxed">
            At <strong>TheNeedHub</strong>, we are dedicated to delivering your
            orders promptly and efficiently. This Shipping Policy outlines how
            we process, ship, and handle orders placed through our website.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold border-b pb-1 mb-2">
            1. Processing Time
          </h2>
          <p>
            Orders are typically processed within 1-3 business days after
            payment is confirmed. During peak seasons, processing may take a
            little longer.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold border-b pb-1 mb-2">
            2. Shipping Methods & Costs
          </h2>
          <ul className="list-decimal pl-6 space-y-1">
            <li>
              Standard Shipping (5-7 business days) — Calculated at checkout
            </li>
            <li>
              Express Shipping (2-4 business days) — Calculated at checkout
            </li>
            <li>
              International Shipping — Rates and delivery times vary by
              destination
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold border-b pb-1 mb-2">
            3. Order Tracking
          </h2>
          <p>
            Once your order ships, you’ll receive a confirmation email with
            tracking information. You can track your package using the link
            provided.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold border-b pb-1 mb-2">
            4. Shipping Delays
          </h2>
          <p>
            While we strive to meet delivery times, occasional delays may occur
            due to factors beyond our control (e.g., weather, customs, carrier
            issues). We appreciate your patience and understanding.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold border-b pb-1 mb-2">
            5. Damaged or Lost Packages
          </h2>
          <p>
            If your package arrives damaged or gets lost in transit, please
            contact us within 7 days so we can assist you in resolving the
            issue.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold border-b pb-1 mb-2">
            6. Contact Us
          </h2>
          <p>
            For any shipping-related questions or concerns, please reach out:
          </p>
          <p>
            <strong>Email:</strong> needhub123@gmail.com
            <br />
            <strong>Website:</strong>{" "}
            <a
              href="https://www.theneedhub.com"
              className="text-blue-500 underline"
            >
              www.theneedhub.com
            </a>
          </p>
        </div>
      </section>
    </div>
  );
};

export default ShippingPolicyPage;
