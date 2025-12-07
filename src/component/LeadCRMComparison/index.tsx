import Image from "next/image";
import HowItWorks from "../HowItWorks";

export default function LeadCRMComparison() {
  return (
    <section className="pt-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1b2a41] mb-16">
          Stop Letting a Broken Workflow Dictate Your Sales Results.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-10 items-stretch">
          <div className="bg-[#fff5f7] rounded-3xl border border-[#ffd9df] p-8 shadow-sm flex flex-col justify-between h-full">
            <Image
              src="/image9.png"
              width={650}
              height={400}
              alt="Without LeadCRM"
              className="rounded-xl mb-6 w-full object-cover"
            />

            <h3 className="text-2xl font-bold text-[#d64563] mb-6">
              Without LeadCRM
            </h3>

            <div className="space-y-6 text-[#333] flex-1">
              <div className="flex gap-4 items-center">
                <span className="text-[#d64563] text-3xl font-bold">✕</span>
                <div>
                  <p className="font-semibold">
                    Manual Data Entry{" "}
                    <span className="ml-2 text-[#d64563] bg-[#ffe6ea] px-2 py-0.5 rounded-md text-sm">
                      3+ Hours wasted daily
                    </span>
                  </p>
                  <p className="text-gray-600">
                    Copying LinkedIn contacts to CRM manually plus losing
                    conversation history
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <span className="text-[#d64563] text-3xl font-bold">✕</span>
                <div>
                  <p className="font-semibold">
                    Incomplete Data{" "}
                    <span className="ml-2 text-[#d64563] bg-[#ffe6ea] px-2 py-0.5 rounded-md text-sm">
                      60% Data Incomplete
                    </span>
                  </p>
                  <p className="text-gray-600">
                    LinkedIn profiles missing Email and Phones from 700M+
                    Database
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-[#d64563] text-3xl font-bold">✕</span>
                <div>
                  <p className="font-semibold">
                    No CRM Visibility{" "}
                    <span className="ml-2 text-[#d64563] bg-[#ffe6ea] px-2 py-0.5 rounded-md text-sm">
                      Zero context available
                    </span>
                  </p>
                  <p className="text-gray-600">
                    Can’t see existing CRM contacts on LinkedIn profiles
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-[#d64563] text-3xl font-bold">✕</span>
                <div>
                  <p className="font-semibold">
                    Limited Productivity{" "}
                    <span className="ml-2 text-[#d64563] bg-[#ffe6ea] px-2 py-0.5 rounded-md text-sm">
                      No smart assistance
                    </span>
                  </p>
                  <p className="text-gray-600">
                    Writing messages manually plus no AI assistant for replies
                    or invites
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center relative">
            <div className="h-full w-[2px] bg-gray-300 absolute top-0 left-1/2 -translate-x-1/2"></div>

            <div className="relative z-10 bg-white px-4 py-1 rounded-full border border-gray-300 text-gray-500 font-bold">
              VS
            </div>
          </div>

          <div className="bg-[#f3fff6] rounded-3xl border border-[#c6f5d3] p-8 shadow-sm flex flex-col justify-between h-full">
            <Image
              src="/image10.png"
              width={650}
              height={400}
              alt="With LeadCRM"
              className="rounded-xl mb-6 w-full object-cover"
            />

            <h3 className="text-2xl font-bold text-[#1a8f46] mb-6 flex items-center gap-2">
              With LeadCRM{" "}
              <span className="text-[#1a8f46] bg-[#dcffe9] px-2 py-0.5 rounded-md text-sm">
                4+ Hours/day Saved
              </span>
            </h3>

            <div className="space-y-6 text-[#333] flex-1">
              <div className="flex gap-4 items-center">
                <Image
                  src="/image16.png"
                  width={32}
                  height={32}
                  alt="sync"
                  className="rounded-md"
                />
                <div>
                  <p className="font-semibold">Complete Bi-Directional Sync</p>
                  <p className="text-gray-600">
                    Automatically sync contacts, messages, and notes in real
                    time
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <Image
                  src="/image15.png"
                  width={32}
                  height={32}
                  alt="sync"
                  className="rounded-md"
                />
                <div>
                  <p className="font-semibold">Complete Bi-Directional Sync</p>
                  <p className="text-gray-600">
                    Automatically sync contacts, messages, and notes in real
                    time
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <Image
                  src="/image17.png"
                  width={32}
                  height={32}
                  alt="sync"
                  className="rounded-md"
                />
                <div>
                  <p className="font-semibold">Complete Bi-Directional Sync</p>
                  <p className="text-gray-600">
                    Automatically sync contacts, messages, and notes in real
                    time
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <Image
                  src="/image18.png"
                  width={32}
                  height={32}
                  alt="sync"
                  className="rounded-md"
                />
                <div>
                  <p className="font-semibold">Complete Bi-Directional Sync</p>
                  <p className="text-gray-600">
                    Automatically sync contacts, messages, and notes in real
                    time
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full flex justify-center py-12">
        <div className="relative flex items-center">
          <button className="bg-[#C8FF6A] text-[#0a2e23] text-lg font-semibold px-10 py-4 rounded-2xl shadow-md hover:shadow-lg transition">
            Get a Free Account Now!
          </button>

          <img
            className="absolute hidden md:block -right-[154px]"
            src="https://img.leadcrm.io/wp-content/uploads/2025/07/08121951/Save-40-hours-every-Month-3-768x433.webp"
            height={220}
            width={220}
            alt=""
          />
        </div>
      </div>
      <HowItWorks />
    </section>
  );
}
