import Image from "next/image";
import Testimonials from "../Testimonials";

export default function HowItWorks() {
  return (
    <section className="w-full bg-[#F4F7FB] pt-20">
      <div className="max-w-7xl mx-auto px-6 pb-8">
        <h2 className="text-3xl font-bold text-[#1a3e62]">How it Works</h2>
        <p className="text-gray-600 mt-2">
          From setup to success in{" "}
          <span className="font-semibold">4 simple steps</span>
        </p>

        <div className="relative mt-12 flex flex-col md:flex-row justify-between gap-8">
          <div className="hidden md:block absolute top-[85px] left-0 right-0 h-[4px] bg-[#0EA5E9]/40 z-0"></div>

          <div className="bg-white rounded-2xl shadow-md p-8 w-full md:w-1/4 relative z-10">
            <h3 className="text-5xl font-bold text-[#0EA5E9]">1</h3>
            <h4 className="mt-4 text-xl font-semibold text-[#1a3e62]">
              Install the Extension
            </h4>
            <p className="text-gray-600 mt-2">
              Add LeadCRM to Chrome and connect your CRM in 2 minutes—secure and
              seamless.
            </p>
            <div className="mt-6">
              <Image
                src="/image11.png"
                alt="Install Extension"
                width={280}
                height={200}
                className="rounded-lg"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-8 w-full md:w-1/4 relative z-10">
            <h3 className="text-5xl font-bold text-[#0EA5E9]">2</h3>
            <h4 className="mt-4 text-xl font-semibold text-[#1a3e62]">
              Browse LinkedIn
            </h4>
            <p className="text-gray-600 mt-2">
              Use LinkedIn normally, our extension auto-captures data and
              reveals CRM contacts instantly.
            </p>
            <div className="mt-6">
              <Image
                src="/image12.png"
                alt="Browse LinkedIn"
                width={280}
                height={200}
                className="rounded-lg"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-8 w-full md:w-1/4 relative z-10">
            <h3 className="text-5xl font-bold text-[#0EA5E9]">3</h3>
            <h4 className="mt-4 text-xl font-semibold text-[#1a3e62]">
              Get Enriched Data
            </h4>
            <p className="text-gray-600 mt-2">
              Enrich profiles with verified emails, phones, and company data
              with 95%+ accuracy guaranteed.
            </p>
            <div className="mt-6">
              <Image
                src="/image13.png"
                alt="Enriched Data"
                width={280}
                height={200}
                className="rounded-lg"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-8 w-full md:w-1/4 relative z-10">
            <h3 className="text-5xl font-bold text-[#0EA5E9]">4</h3>
            <h4 className="mt-4 text-xl font-semibold text-[#1a3e62]">
              Sync to CRM Instantly
            </h4>
            <p className="text-gray-600 mt-2">
              Prospect data syncs to your CRM instantly with history, tracking,
              and AI insights for follow-ups.
            </p>
            <div className="mt-6">
              <Image
                src="/image14.png"
                alt="Sync CRM"
                width={280}
                height={200}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-12">
          <button className="bg-[#C8FF6A] text-[#1a3e62] text-lg font-semibold px-10 py-4 rounded-xl shadow-md hover:shadow-lg transition flex items-center gap-2">
            Try LeadCRM Now
            <span className="text-xl">→</span>
          </button>
        </div>
      </div>
      <Testimonials />
    </section>
  );
}
