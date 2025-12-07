import Header from "@/component/common/Header";
import Footer from "@/component/Footer/page";
import { Hero } from "@/component/Hero";
import LeadCRMComparison from "@/component/LeadCRMComparison";
import Tabs from "@/component/Tab";
import VideoSection from "@/component/VideoSection";
import Image from "next/image";

export default function Home() {
  return ( 
    <div className="bg:white">
         <Header/>
      <main className="bg:white">
      <VideoSection/>
      <LeadCRMComparison/>
      <Tabs/>
      <Footer/>
       </main>
    </div>
  );
}
