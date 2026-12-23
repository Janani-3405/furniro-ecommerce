import Hero from "../components/Hero";
import RangeSection from "../components/RangeSection";
import ProductsSection from "../components/ProductsSection";
import InspirationSection from "../components/InspirationSection";
import GallerySection from "../components/GallerySection";

function Home() {
    return (
        <main>
            <Hero />
            <RangeSection />
            <ProductsSection />
            <InspirationSection />
            <GallerySection />
        </main>
    );
}

export default Home;