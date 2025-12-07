import { Hero } from "../Hero";
import Image from "next/image";
export default function HeroSection() {
  const companies = [
    {
      name: "Pipedrive",
      logo: "https://img.leadcrm.io/wp-content/uploads/2025/01/24122946/Pipedrive.webp",
    },
    {
      name: "Zoho",
      logo: "https://img.leadcrm.io/wp-content/uploads/2025/11/11130738/zoho-crm-png.webp",
    },
    {
      name: "Google",
      logo: "https://img.leadcrm.io/wp-content/uploads/2025/07/30091727/google-sheets-logo.webp",
    },
    {
      name: "Salesforce",
      logo: "https://img.leadcrm.io/wp-content/uploads/2025/01/24122947/Salesforce.webp",
    },
    {
      name: "HubSpot",
      logo: "https://img.leadcrm.io/wp-content/uploads/2025/01/24122951/HubSpot.webp",
    },
  ];
  const scrollingList = [...companies, ...companies];
  return (
    <>
      <Hero />
      <section className="px-6 bg-white pt-32 text-center mx-auto relative">
        <div className="border border-[#9ACCFF] rounded-full px-6 py-2 inline-flex items-center gap-2 text-black-900 shadow-sm mb-6">
          🚀{" "}
          <span className="font-medium text-black">
            Stop Juggling Tabs. Start Closing Deals.{" "}
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl md:text-6xl font-bold leading-tight text-gray-900">
          LinkedIn Leads, Instantly
          <span className="text-[#1a3e62] block relative w-fit mx-auto text-[#2D96BC]">
            Synced.
            <img
              src="https://img.leadcrm.io/wp-content/uploads/2025/07/08050121/line-1.webp"
              alt="line"
              width={220}
              height={20}
              className="mx-auto mt-2"
            />
          </span>
        </h1>
        <p className="mt-4 text-[#363636] max-w-2xl mx-auto text-lg font-bold">
          LeadCRM embeds your CRM directly into LinkedIn, automating prospect
          syncing and data enrichment in one click.
        </p>
        <div className="mt-12 bg-gradient-to-r from-purple-600 to-purple-700 p-3 rounded-2xl max-w-4xl mx-auto shadow-xl crm-animation-wrapper">
          <span className="crm-text">Works with</span>
          <div className="bg-white/30 backdrop-blur-md rounded-xl py-6 px-10 flex items-center justify-between text-white font-semibold overflow-hidden crm-animate-container">
            <div className="h-14 overflow-hidden relative">
              <div className="marquee-vertical">
                {scrollingList.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center gap-6 text-base font-bold bg-transparent text-white px-4 py-2 rounded-lg text-center my-1"
                  >
                    <img src={item.logo} alt="logo" width={32} height={32} />
                    {item.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <span className="crm-text">& more</span>
        </div>

        {/* Ratings */}
        <div className="mt-10 flex justify-center gap-10">
          <div className="flex flex-col items-center gap-1 bg-white p-3 rounded-xl shadow-lg border border-gray-100">
            <Image src="/image7.png" width={340} height={40} alt="Chrome" />
          </div>
        </div>

        <div className="mt-12 flex flex-col md:flex-row justify-center gap-4">
          <button className="flex items-center gap-3 bg-gray-800 text-white px-6 py-3 rounded-xl font-medium shadow-xl hover:bg-gray-900 mx-auto md:mx-0">
            <div className="flex flex-col items-start">
              <span className="text-xs"> Available in</span>
              <b>Chrome Web Store</b>
            </div>

            <Image
              src="/image8.png"
              alt="Chrome"
              width={20}
              height={20}
              className="filter invert bg:white"
            />
          </button>
          <button className="bg-lime-400 text-gray-900 font-semibold px-8 py-3 rounded-xl shadow-xl hover:bg-lime-500 mx-auto md:mx-0">
            Get a free Trial Now!
          </button>
        </div>
      </section>
    </>
  );
}
