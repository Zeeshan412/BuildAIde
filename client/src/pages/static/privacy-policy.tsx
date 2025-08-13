import SharedHero from "@/sections/shared-hero/shared-hero";
import about from "@/assets/image/about.jpg";
import EarlyAccess from "@/sections/home-new/early-access";
import Footer from "@/sections/home-new/footer";
import PrivacyPolicy from "@/components/privacy-policy";
export default function () {
  return (
    <div>
      <div>
        <SharedHero image={about} title="Privacy Policy" path="Home / Privacy Policy" />
        <PrivacyPolicy/>
        <EarlyAccess />
        <Footer />
      </div>
    </div>
  );
}