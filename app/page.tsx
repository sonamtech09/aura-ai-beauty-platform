import Navbar from "@/components/landing/Navbar";
import UploadInspiration from "@/components/upload/UploadInspiration";
import Testimonials from "@/components/testimonials/Testimonials";              
import Hero from "@/components/landing/Hero";
import InspirationUpload from "@/components/passport/InspirationUpload";
import HowItWorks from "@/components/landing/HowItWorks";
import Footer from "@/components/landing/Footer";
import BeautyAssessment from "@/components/passport/BeautyAssessment";
import SalonRecommendations from "@/components/salon/SalonRecommendations";
export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FAF7F2]">
      <Navbar />

<Hero />
<InspirationUpload />

<BeautyAssessment />
<UploadInspiration />

<SalonRecommendations />
<Testimonials />

<HowItWorks />

<Footer />
    </main>
  );
}