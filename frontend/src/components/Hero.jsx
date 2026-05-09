import { ArrowDownRight, ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";
import { profile } from "../data/portfolio";

const techMarquee = [
    "WINDOWS SERVER",
    "ACTIVE DIRECTORY",
    "MICROSOFT 365",
    "AZURE AZ-104",
    "INTUNE",
    "JAMF",
    "FRESHDESK",
    "EXCHANGE",
    "DNS · DHCP · GPO",
    "LAN / WAN",
    "SLA MANAGEMENT",
    "ITSM",
];

export const Hero = () => {
    const scrollTo = (id) => (e) => {
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            id="top"
            className="relative pt-[110px] md:pt-[124px] border-b border-ink grid-paper noise"
            data-testid="hero-section"
        >
            <div className="grid grid-cols-12 border-t border-ink">
                <div className="col-span-12 md:col-span-8 border-r border-ink px-5 md:px-10 py-10 md:py-16">
                    <div className="flex items-center gap-3 mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70">
                        <span className="inline-block w-2 h-2 bg-klein" />
                        Available for new opportunities · {profile.role}
                    </div>

                    <h1
                        className="font-display font-black tracking-tighter leading-[0.88] uppercase ink"
                        style={{ fontSize: "clamp(2.6rem, 9vw, 9rem)" }}
                        data-testid="hero-name"
                    >
                        Ian
                        <br />
                        Lemuel G.
                        <br />
                        <span className="relative inline-block">
                            De Guzman
                            <span className="absolute -right-6 top-2 text-klein font-display font-light text-2xl md:text-4xl">
                                ✦
                            </span>
                        </span>
                    </h1>

                    <div className="mt-8 md:mt-10 grid grid-cols-12 gap-6">
                        <p className="col-span-12 md:col-span-7 font-mono text-sm md:text-[15px] leading-relaxed text-ink/80">
                            {profile.tagline}
                        </p>
                        <div className="col-span-12 md:col-span-5 flex md:justify-end items-end gap-3">
                            <a
                                href="#contact"
                                onClick={scrollTo("contact")}
                                className="group inline-flex items-center gap-3 bg-klein text-white px-5 py-3 font-mono text-xs uppercase tracking-widest border border-klein hover:bg-ink hover:border-ink transition-colors"
                                data-testid="hero-cta-contact"
                            >
                                Get in Touch
                                <ArrowUpRight
                                    size={16}
                                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                                />
                            </a>
                            <a
                                href="#experience"
                                onClick={scrollTo("experience")}
                                className="inline-flex items-center gap-3 px-5 py-3 font-mono text-xs uppercase tracking-widest border border-ink hover:bg-ink hover:text-paper transition-colors"
                                data-testid="hero-cta-experience"
                            >
                                Experience
                            </a>
                        </div>
                    </div>
                </div>

                <aside className="col-span-12 md:col-span-4 grid grid-rows-3">
                    <div className="row-span-2 border-b border-ink p-6 md:p-8 relative overflow-hidden bg-ink text-paper">
                        <div className="absolute inset-0 opacity-30 pointer-events-none">
                            <svg
                                width="100%"
                                height="100%"
                                viewBox="0 0 200 200"
                                preserveAspectRatio="none"
                            >
                                {Array.from({ length: 16 }).map((_, i) => (
                                    <line
                                        key={i}
                                        x1={i * 12.5}
                                        y1="0"
                                        x2={i * 12.5}
                                        y2="200"
                                        stroke="#F4F4F0"
                                        strokeWidth="0.3"
                                    />
                                ))}
                                {Array.from({ length: 16 }).map((_, i) => (
                                    <line
                                        key={`h-${i}`}
                                        x1="0"
                                        y1={i * 12.5}
                                        x2="200"
                                        y2={i * 12.5}
                                        stroke="#F4F4F0"
                                        strokeWidth="0.3"
                                    />
                                ))}
                                <circle
                                    cx="60"
                                    cy="60"
                                    r="50"
                                    stroke="#002FA7"
                                    strokeWidth="2"
                                    fill="none"
                                />
                                <circle
                                    cx="140"
                                    cy="140"
                                    r="35"
                                    stroke="#F4F4F0"
                                    strokeWidth="0.8"
                                    fill="none"
                                />
                                <rect
                                    x="100"
                                    y="20"
                                    width="60"
                                    height="60"
                                    stroke="#002FA7"
                                    strokeWidth="0.8"
                                    fill="none"
                                />
                            </svg>
                        </div>
                        <div className="relative z-10 h-full flex flex-col justify-between">
                            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest">
                                <span>SYSTEM · ID</span>
                                <span className="text-klein">●  ONLINE</span>
                            </div>
                            <div>
                                <div className="font-display font-black text-5xl md:text-6xl leading-none">
                                    07+
                                </div>
                                <div className="mt-3 font-mono text-[11px] uppercase tracking-widest text-paper/70">
                                    Years operating mission-critical IT
                                    infrastructure across schools, enterprises
                                    & toll systems.
                                </div>
                            </div>
                            <div className="grid grid-cols-3 border-t border-paper/20 pt-3 font-mono text-[10px] uppercase tracking-widest">
                                <div>
                                    <div className="text-paper/60">UPTIME</div>
                                    <div className="font-display font-bold text-base">
                                        99.9
                                    </div>
                                </div>
                                <div>
                                    <div className="text-paper/60">TICKETS</div>
                                    <div className="font-display font-bold text-base">
                                        3K+
                                    </div>
                                </div>
                                <div>
                                    <div className="text-paper/60">SLA</div>
                                    <div className="font-display font-bold text-base text-klein">
                                        100%
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row-span-1 grid grid-cols-1">
                        <a
                            href={`mailto:${profile.email}`}
                            className="flex items-center justify-between gap-3 px-6 py-4 border-b border-ink hover:bg-ink hover:text-paper transition-colors group"
                            data-testid="hero-email"
                        >
                            <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
                                <Mail size={14} /> {profile.email}
                            </span>
                            <ArrowUpRight
                                size={14}
                                className="opacity-0 group-hover:opacity-100 transition-opacity"
                            />
                        </a>
                        <a
                            href={`tel:${profile.phone}`}
                            className="flex items-center justify-between gap-3 px-6 py-4 border-b border-ink hover:bg-ink hover:text-paper transition-colors group"
                            data-testid="hero-phone"
                        >
                            <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
                                <Phone size={14} /> {profile.phone}
                            </span>
                            <ArrowUpRight
                                size={14}
                                className="opacity-0 group-hover:opacity-100 transition-opacity"
                            />
                        </a>
                        <div className="flex items-center gap-3 px-6 py-4 font-mono text-xs uppercase tracking-widest">
                            <MapPin size={14} /> {profile.location}
                        </div>
                    </div>
                </aside>
            </div>

            {/* Marquee */}
            <div className="border-t border-ink overflow-hidden bg-paper">
                <div className="flex marquee-track whitespace-nowrap py-3 font-mono text-xs md:text-sm uppercase tracking-[0.25em]">
                    {[...techMarquee, ...techMarquee].map((t, i) => (
                        <span key={i} className="flex items-center px-6">
                            <span className="text-klein mr-2">✦</span>
                            {t}
                        </span>
                    ))}
                </div>
            </div>

            <div className="border-t border-ink px-5 md:px-10 py-3 flex justify-between items-center font-mono text-[10px] uppercase tracking-widest text-ink/70">
                <a
                    href="#about"
                    onClick={scrollTo("about")}
                    className="flex items-center gap-2 hover:text-klein"
                    data-testid="scroll-down"
                >
                    Scroll · About <ArrowDownRight size={12} />
                </a>
                <span>© 2026 — IDG.PORTFOLIO</span>
            </div>
        </section>
    );
};

export default Hero;
