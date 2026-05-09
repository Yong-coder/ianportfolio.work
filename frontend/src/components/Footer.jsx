import { profile } from "../data/portfolio";
import { ArrowUpRight } from "lucide-react";

export const Footer = () => {
    const back = (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    };
    return (
        <footer
            className="bg-ink text-paper noise"
            data-testid="site-footer"
        >
            <div className="grid grid-cols-12 border-b border-paper/20">
                <div className="col-span-12 md:col-span-8 border-r border-paper/20 p-6 md:p-12">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-paper/60 mb-4">
                        /END OF DOCUMENT
                    </div>
                    <h2
                        className="font-display font-black tracking-tighter uppercase leading-[0.9]"
                        style={{ fontSize: "clamp(2rem, 7vw, 6rem)" }}
                    >
                        Let’s build<br />
                        reliable IT<span className="text-klein">.</span>
                    </h2>
                    <a
                        href={`mailto:${profile.email}`}
                        className="inline-flex items-center gap-3 mt-8 font-mono text-xs md:text-sm uppercase tracking-widest border border-paper/40 px-5 py-3 hover:bg-klein hover:border-klein transition-colors group"
                        data-testid="footer-email-cta"
                    >
                        {profile.email}
                        <ArrowUpRight
                            size={16}
                            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        />
                    </a>
                </div>
                <aside className="col-span-12 md:col-span-4 p-6 md:p-12 grid grid-rows-3">
                    <div className="border-b border-paper/20 pb-4 font-mono text-[10px] uppercase tracking-widest text-paper/60">
                        Operating Hours
                        <div className="text-paper text-base mt-2">
                            SUN — THU · 08:00–17:00 AST
                        </div>
                    </div>
                    <div className="border-b border-paper/20 py-4 font-mono text-[10px] uppercase tracking-widest text-paper/60">
                        Based in
                        <div className="text-paper text-base mt-2">
                            DOHA · QATAR
                        </div>
                    </div>
                    <div className="pt-4 font-mono text-[10px] uppercase tracking-widest text-paper/60">
                        Open to
                        <div className="text-klein text-base mt-2">
                            ON-SITE · HYBRID · CONTRACT
                        </div>
                    </div>
                </aside>
            </div>
            <div className="grid grid-cols-12 font-mono text-[10px] uppercase tracking-widest text-paper/60">
                <div className="col-span-6 md:col-span-4 px-6 md:px-12 py-4 border-r border-paper/20">
                    © 2026 — IAN L. DE GUZMAN
                </div>
                <div className="hidden md:block col-span-4 px-6 py-4 border-r border-paper/20 text-center">
                    DESIGNED & BUILT WITH SWISS PRECISION
                </div>
                <button
                    onClick={back}
                    className="col-span-6 md:col-span-4 px-6 md:px-12 py-4 text-right hover:text-klein transition-colors"
                    data-testid="back-to-top"
                >
                    BACK TO TOP ↑
                </button>
            </div>
        </footer>
    );
};

export default Footer;
