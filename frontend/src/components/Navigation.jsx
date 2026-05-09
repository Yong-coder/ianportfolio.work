import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "../data/portfolio";

export const Navigation = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [time, setTime] = useState("");

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const tick = () => {
            const d = new Date();
            const opts = {
                timeZone: "Asia/Qatar",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
            };
            setTime(d.toLocaleTimeString("en-GB", opts) + " AST");
        };
        tick();
        const id = setInterval(tick, 30000);
        return () => clearInterval(id);
    }, []);

    const handleClick = (id) => (e) => {
        e.preventDefault();
        setOpen(false);
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 bg-paper border-b border-ink transition-shadow ${
                scrolled ? "shadow-[0_1px_0_0_#111]" : ""
            }`}
            data-testid="main-navigation"
        >
            <div className="grid grid-cols-12 border-b border-ink/10 text-[10px] font-mono uppercase tracking-widest">
                <div className="col-span-6 px-4 md:px-8 py-2 border-r border-ink/10">
                    <span className="text-ink/60">N° </span>
                    <span className="text-ink">001 / PORTFOLIO</span>
                </div>
                <div className="col-span-3 px-4 py-2 border-r border-ink/10 hidden md:block text-ink/60">
                    DOHA — QATAR
                </div>
                <div className="col-span-6 md:col-span-3 px-4 md:px-8 py-2 text-right text-ink/60">
                    <span className="inline-block w-1.5 h-1.5 bg-klein mr-2 align-middle blink" />
                    {time || "—"}
                </div>
            </div>
            <nav className="grid grid-cols-12 items-center px-4 md:px-8">
                <a
                    href="#top"
                    onClick={handleClick("top")}
                    className="col-span-8 md:col-span-4 py-5 font-display font-black text-xl tracking-tighter ink"
                    data-testid="nav-logo"
                >
                    {profile.nameShort.toUpperCase()}
                    <span className="text-klein">.</span>
                </a>
                <ul className="hidden md:flex col-span-6 justify-center gap-8 font-mono text-xs uppercase tracking-widest">
                    {navLinks.map((l, i) => (
                        <li key={l.id} className="relative">
                            <a
                                href={`#${l.id}`}
                                onClick={handleClick(l.id)}
                                className="ink hover:text-klein transition-colors"
                                data-testid={`nav-link-${l.id}`}
                            >
                                <span className="text-ink/40 mr-1">
                                    0{i + 1}
                                </span>
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="col-span-4 md:col-span-2 flex justify-end items-center">
                    <a
                        href="#contact"
                        onClick={handleClick("contact")}
                        className="hidden md:inline-block font-mono text-xs uppercase tracking-widest border border-ink px-4 py-2 hover:bg-ink hover:text-paper transition-colors"
                        data-testid="nav-cta"
                    >
                        Hire Me →
                    </a>
                    <button
                        className="md:hidden p-2"
                        onClick={() => setOpen((v) => !v)}
                        aria-label="Toggle menu"
                        data-testid="nav-toggle"
                    >
                        {open ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </nav>
            {open && (
                <div className="md:hidden border-t border-ink bg-paper">
                    {navLinks.map((l, i) => (
                        <a
                            key={l.id}
                            href={`#${l.id}`}
                            onClick={handleClick(l.id)}
                            className="block px-4 py-4 font-mono uppercase text-sm tracking-widest border-b border-ink/15"
                            data-testid={`mobile-nav-${l.id}`}
                        >
                            <span className="text-ink/40 mr-2">0{i + 1}</span>
                            {l.label}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        onClick={handleClick("contact")}
                        className="block px-4 py-4 font-mono uppercase text-sm tracking-widest bg-ink text-paper"
                        data-testid="mobile-nav-cta"
                    >
                        Hire Me →
                    </a>
                </div>
            )}
        </header>
    );
};

export default Navigation;
