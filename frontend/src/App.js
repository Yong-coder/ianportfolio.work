import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const Home = () => (
    <main className="bg-paper text-ink min-h-screen" data-testid="home-page">
        <Navigation />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Contact />
        <Footer />
    </main>
);

function App() {
    return (
        <div className="App">
            <Toaster
                position="bottom-right"
                toastOptions={{
                    style: {
                        background: "#111111",
                        color: "#F4F4F0",
                        border: "1px solid #002FA7",
                        borderRadius: 0,
                        fontFamily: "JetBrains Mono, monospace",
                        fontSize: "12px",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                    },
                }}
            />
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;
