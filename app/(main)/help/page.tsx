import ContactForm from "@/components/forms/ContactForm";
import React from "react";

const HelpPage = () => {
  return (
    <div className="px-4 py-8 lg:px-16 lg:py-12 bg-gray-100 dark:bg-gray-800">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white mb-8">
          Help Center
        </h1>

        <ContactForm />
      </div>
    </div>
  );
};

export default HelpPage;
