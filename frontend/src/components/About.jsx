import { profile } from "../data/portfolio";
import SectionHeader from "./SectionHeader";
import { useReveal } from "../hooks/useReveal";

export const About = () => {
    const ref = useReveal();
    return (
        <section
            id="about"
            className="border-b border-ink bg-paper"
            data-testid="about-section"
        >
            <SectionHeader
                index="01"
                kicker="PROFILE"
                title={
                    <>
                        About<span className="text-klein">.</span>
                    </>
                }
                lead="A practitioner of quiet, reliable IT — operating the systems people forget to thank, until something breaks."
            />

            <div ref={ref} className="reveal-up grid grid-cols-12">
                {/* LEFT — Summary */}
                <div className="col-span-12 lg:col-span-7 border-r border-ink p-5 md:p-10">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-ink/60 mb-6">
                        ¶ Manifest
                    </div>
                    <div className="space-y-6">
                        {profile.summary.map((p, i) => (
                            <p
                                key={i}
                                className="font-mono text-[15px] md:text-base leading-[1.75] text-ink"
                            >
                                <span className="text-klein font-bold mr-2">
                                    {String(i + 1).padStart(2, "0")}.
                                </span>
                                {p}
                            </p>
                        ))}
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 mt-10 border border-ink">
                        {profile.stats.map((s, i) => (
                            <div
                                key={s.label}
                                className={`p-5 md:p-8 ${
                                    i < 2 ? "border-r border-ink" : ""
                                }`}
                            >
                                <div className="font-display font-black tracking-tighter leading-none text-4xl md:text-6xl text-klein">
                                    {s.value}
                                </div>
                                <div className="mt-3 font-mono text-[10px] uppercase tracking-widest text-ink/70">
                                    {s.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT — Personal */}
                <aside className="col-span-12 lg:col-span-5 p-5 md:p-10 bg-paper">
                    <div className="border border-ink">
                        <div className="flex items-center justify-between px-5 py-3 border-b border-ink bg-ink text-paper">
                            <span className="font-mono text-[11px] uppercase tracking-widest">
                                · Personal Details
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-widest text-paper/60">
                                READ.ONLY
                            </span>
                        </div>
                        <ul>
                            {profile.personal.map((p, i) => (
                                <li
                                    key={p.label}
                                    className={`grid grid-cols-12 px-5 py-3 font-mono text-xs uppercase tracking-widest ${
                                        i < profile.personal.length - 1
                                            ? "border-b border-ink/20"
                                            : ""
                                    }`}
                                    data-testid={`personal-${p.label.toLowerCase().replace(/\s+/g, "-")}`}
                                >
                                    <span className="col-span-5 text-ink/60">
                                        {p.label}
                                    </span>
                                    <span className="col-span-7 text-right text-ink truncate">
                                        {p.value}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Decorative diagram */}
                    <div className="mt-6 border border-ink p-5">
                        <div className="font-mono text-[10px] uppercase tracking-widest text-ink/60 mb-4">
                            FIG. 01 — OPERATIONS LOOP
                        </div>
                        <svg
                            viewBox="0 0 320 140"
                            className="w-full h-auto"
                            stroke="#111"
                            fill="none"
                        >
                            <rect
                                x="6"
                                y="40"
                                width="70"
                                height="60"
                                strokeWidth="1"
                            />
                            <rect
                                x="125"
                                y="20"
                                width="70"
                                height="100"
                                strokeWidth="1"
                            />
                            <rect
                                x="244"
                                y="40"
                                width="70"
                                height="60"
                                stroke="#002FA7"
                                strokeWidth="2"
                            />
                            <line
                                x1="76"
                                y1="70"
                                x2="125"
                                y2="70"
                                strokeWidth="1"
                            />
                            <line
                                x1="195"
                                y1="70"
                                x2="244"
                                y2="70"
                                strokeWidth="1"
                            />
                            <text
                                x="41"
                                y="74"
                                textAnchor="middle"
                                fill="#111"
                                fontSize="9"
                                fontFamily="JetBrains Mono"
                            >
                                INPUT
                            </text>
                            <text
                                x="160"
                                y="74"
                                textAnchor="middle"
                                fill="#111"
                                fontSize="9"
                                fontFamily="JetBrains Mono"
                            >
                                TRIAGE
                            </text>
                            <text
                                x="279"
                                y="74"
                                textAnchor="middle"
                                fill="#002FA7"
                                fontSize="9"
                                fontFamily="JetBrains Mono"
                            >
                                RESOLVE
                            </text>
                        </svg>
                    </div>
                </aside>
            </div>
        </section>
    );
};

export default About;
