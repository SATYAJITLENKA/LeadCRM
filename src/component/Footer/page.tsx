import Image from "next/image";
import React from "react";

export default function Footer() {
  const footerData = {
    brand: {
      name: "MyCompany",
      description:
        "LeadCRM helps sales teams connect their LinkedIn prospecting with their CRM workflow, saving time and increasing revenue through better data management and enrichment.",
    },

    sections: [
      {
        title: "Integrations",
        links: ["HubSpot", "Salesforce", "Pipedrive", "Close.io" , "Insightly"],
      },
      {
        title: "Alternative",
        links: ["Sure VS LeadCRM", "Linkmatch Alternative"],
      },
      {
        title: "Legal",
        links: ["Privacy Policy" , "Terms of Use"],
      },
        {
        title: "Contact Us",
        links: ["Support@leadcrm.io" , "Help center"],
      }
    ],
  };

  return (
    <footer className="bg-[#C7EEF6] text-black py-10 px-6">
      <div className="mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 ">
        <div>
          <h2 className="text-xl font-semibold text-white mb-3">
            <Image
              src="/image1.png"
              alt="LeadCRM.io Logo"
              width={160}
              height={60}
              className="mr-2"
            />
          </h2>
          <p className="text-sm">{footerData.brand.description}</p>
        </div>


        {footerData.sections.map((section, index) => (
          <div key={index}>
            <h3 className="text-lg font-medium text-[#090F4E] mb-3">
              {section.title}
            </h3>

            {section.links && (
              <ul className="space-y-2 text-sm">
                {section.links.map((link, i) => (
                  <li key={i} className="hover:text-[#01B2D8] cursor-pointer">
                    {link}
                  </li>
                ))}
              </ul>
            )}

          </div>
        ))}
      </div>

      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} LeadCRM. All rights
        reserved.
      </div>
    </footer>
  );
}
