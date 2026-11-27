import NavBar from "../components/layout/NavBar";
import HeroSection from "../components/home/HeroSection";
import Marquee from "../components/home/Marquee";
import CategorySection from "../components/home/CategorySection";
import FeaturedProducts from "../components/home/FeaturedProducts";
import CampaignSection from "../components/home/CampaignSection";
import ShopTheLook from "../components/home/ShopTheLook";
import BrandSection from "../components/home/BrandSection";
import StoreBenefits from "../components/home/StoreBenefits";
import Footer from "../components/layout/Footer";

function Home() {
    return (
        <div>
            <NavBar />
            <HeroSection />
            <CategorySection />
            <Marquee />
            <FeaturedProducts />
            <CampaignSection />
            <ShopTheLook />
            <BrandSection />
            <StoreBenefits />
            <Footer />
        </div>
    );
}

export default Home;