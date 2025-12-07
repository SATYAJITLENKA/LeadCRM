import React from "react";
import Image from "next/image";

export default function VideoSection() {
  const features = [
    {
      icon: "https://img.leadcrm.io/wp-content/uploads/2025/07/10113545/feature-leadcrm-4.webp",
      title: "Advanced Waterfall Enrichment",
    },
    {
      icon: "https://img.leadcrm.io/wp-content/uploads/2025/07/10113539/feature-leadcrm-5.webp",
      title: "Seamless Deal Management",
    },
    {
      icon: "https://img.leadcrm.io/wp-content/uploads/2025/07/10113540/feature-leadcrm-6.webp",
      title: "Access to 700M+ Contacts",
    },
    {
      icon: "https://img.leadcrm.io/wp-content/uploads/2025/07/10113541/feature-leadcrm-7.webp",
      title: "Advanced AI Productivity",
    },
    {
      icon: "//img.leadcrm.io/wp-content/uploads/2025/07/10113545/feature-leadcrm-4.webp",
      title: "Advanced Waterfall Enrichment",
    },
  ];

  const scrollingFeatures = [...features, ...features, ...features];

  return (
    <section className="px-6 py-10 bg-white text-gray-800">
      <div className="relative overflow-hidden w-full">
        <div className="scroll-track flex gap-10 whitespace-nowrap">
          {scrollingFeatures.map((feature, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 text-center min-w-fit"
            >
              <img
                src={feature.icon}
                alt={feature.title}
                width={40}
                height={40}
              />
              <span className="text-sm font-medium">{feature.title}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-center mt-10">
        <iframe
          width="800"
          height="450"
          src="https://www.youtube.com/embed/XhPcbBb-CTQ?si=QdfOYwNFAM1dL0UC"
          title="LeadCRM Product Intro"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded-lg shadow-lg"
        ></iframe>
      </div>
    </section>
  );
}
