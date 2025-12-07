"use client";
import { useState } from "react";

const tabs = [
  {
    id: 1,
    label: "CRM Data Enrichment",
    icon: "https://img.leadcrm.io/wp-content/uploads/2025/07/11073852/tab-icon-3.webp",
  },
  {
    id: 2,
    label: "CRM Data Sync",
    icon: "https://img.leadcrm.io/wp-content/uploads/2025/07/11073853/tab-icon-4.webp",
  },
  {
    id: 3,
    label: "Bulk Export & Enrichment",
    icon: "https://img.leadcrm.io/wp-content/uploads/2025/07/11073851/tab-icon-2.webp",
  },
  {
    id: 4,
    label: "AI Productivity",
    icon: "https://img.leadcrm.io/wp-content/uploads/2025/07/11073854/tab-icon-1.webp",
  },
];

export default function Tabs() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <div className="w-full bg-white text-black px-6">
      <h1 className="text-center text-4xl">
        Complete LinkedIn Sales Solutions
      </h1>
      <p className="text-lg text-center text-[#4D4D4D] mt-4">
        Everything you need for professional LinkedIn prospecting
      </p>

      <div className="w-full flex items-center gap-8 border-b-4 border-[#F0F0F0] max-w-3xl m-auto my-12 justify-center flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex items-center gap-2 text-sm font-medium transition-all
              pb-2 cursor-pointer
              ${
                activeTab === tab.id
                  ? "text-blue-900 border-b-3 border-blue-900"
                  : "text-gray-500 hover:text-gray-800"
              }
            `}
          >
            <img src={tab.icon} alt="logo" width={32} height={32} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {activeTab === 1 && <Tab1 />}
        {activeTab === 2 && <Tab2 />}
        {activeTab === 3 && <Tab3 />}
        {activeTab === 4 && <Tab4 />}
      </div>
    </div>
  );
}

function Tab1() {
  return (
    <div className="p-6 bg-gray-50 rounded-xl">
      <div className="flex justify-center">
        <img
          src="https://img.leadcrm.io/wp-content/uploads/2025/07/09101433/CRM-Data-Enrichment-d-768x464.png"
          alt=""
        />
        <img
          src="htpps://img.leadcrm.io/wp-content/uploads/2025/07/09101012/CRM-Data-Enrichment-768x474.webp"
          alt=""
        />
      </div>
    </div>
  );
}

function Tab2() {
  return (
    <div className="p-6 bg-gray-50 rounded-xl">
      <h2 className="text-xl font-semibold">CRM Data Sync</h2>
      <p className="mt-2 text-gray-600">
        Sync LinkedIn & CRM data automatically.
      </p>
    </div>
  );
}

function Tab3() {
  return (
    <div className="p-6 bg-gray-50 rounded-xl">
      <h2 className="text-xl font-semibold">Bulk Export & Enrichment</h2>
      <p className="mt-2 text-gray-600">
        Export thousands of contacts and enrich them in one click.
      </p>
    </div>
  );
}

function Tab4() {
  return (
    <div className="p-6 bg-gray-50 rounded-xl">
      <h2 className="text-xl font-semibold">AI Productivity</h2>
      <p className="mt-2 text-gray-600">
        Use AI to automate your LinkedIn prospecting workflow.
      </p>
    </div>
  );
}
