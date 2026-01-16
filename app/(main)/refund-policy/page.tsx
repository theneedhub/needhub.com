"use client";

import React from "react";

const CancellationRefundPolicyPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 bg-gray-50 dark:bg-gray-900 rounded-lg shadow-lg my-5">
      <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white mb-4">
        Cancellation & Refund Policy
      </h1>
      <p className="text-sm text-gray-500 mb-6 italic">
        Effective Date: May 8, 2025
      </p>

      <section className="space-y-8 text-gray-700 dark:text-gray-300">
        <div>
          <p className="leading-relaxed">
            At <strong>TheNeedHub</strong>, customer satisfaction is our top
            priority. This Cancellation & Refund Policy outlines the terms and
            conditions under which you may cancel an order or request a refund.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold border-b pb-1 mb-2">
            1. Order Cancellation
          </h2>
          <p>
            You may cancel your order within 12 hours of placing it, provided it
            has not yet been shipped. Once an order is shipped, it cannot be
            canceled.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold border-b pb-1 mb-2">
            2. Refund Eligibility
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              Items must be unused, in original packaging, and returned within 7
              days of delivery.
            </li>
            <li>
              Refunds are not applicable for items marked “Final Sale” or
              “Non-Returnable.”
            </li>
            <li>
              Damaged or defective products must be reported within 3 days of
              receipt.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold border-b pb-1 mb-2">
            3. Refund Process
          </h2>
          <p>
            Once your returned item is received and inspected, we will notify
            you via email about the status of your refund. If approved, your
            refund will be processed within 5–7 business days to your original
            payment method.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold border-b pb-1 mb-2">
            4. Return Shipping
          </h2>
          <p>
            Customers are responsible for return shipping costs unless the
            return is due to our error (e.g., incorrect or defective item).
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold border-b pb-1 mb-2">
            5. Exchanges
          </h2>
          <p>
            At this time, we do not offer direct exchanges. If you need a
            different item, please return the original and place a new order.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold border-b pb-1 mb-2">
            6. Contact Us
          </h2>
          <p>
            For any questions regarding cancellations or refunds, please reach
            out:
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
export default CancellationRefundPolicyPage;
