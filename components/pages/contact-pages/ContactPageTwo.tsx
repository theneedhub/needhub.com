"use client";

import useGlobalStore from "@/app/store/useGlobalStore";
import ContactForm from "@/components/forms/ContactForm";
import React from "react";
import { SyncLoader } from "react-spinners";

const ContactPageTwo = () => {
  const { loading } = useGlobalStore();
  return (
    <>
      {loading ? (
        <div className="flex h-screen w-full justify-center items-center">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-slate-100 dark:bg-slate-900">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <ContactForm />
            {/* Contact Information */}
            <div className=" lg:col-span-1 bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
              <div className="px-6 py-8 md:px-10">
                <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300">
                      Email
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      needhub123@gmail.com
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300">
                      Contact No
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      +91 8441818170
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300">
                      Address
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      Plot No 3, Basement, Kamal Vihar Vistar, New Sanganer
                      Road, Near Ayappa Temple , Near Ayappa Temple , Jaipur,
                      Rajasthan, India, 302019
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ContactPageTwo;
