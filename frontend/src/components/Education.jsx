import { education } from "../data/portfolio";
import SectionHeader from "./SectionHeader";
import { useReveal } from "../hooks/useReveal";
import { GraduationCap } from "lucide-react";

export const Education = () => {
    const ref = useReveal();
    return (
        <section
            id="education"
            className="border-b border-ink"
            data-testid="education-section"
        >
            <SectionHeader
                index="04"
                kicker="ACADEMY"
                title={
                    <>
                        Education<span className="text-klein">.</span>
                    </>
                }
                lead="Foundational training in Information Technology — the start of the loop."
            />
            <div ref={ref} className="reveal-up grid grid-cols-12">
                {education.map((ed) => (
                    <article
                        key={ed.degree}
                        className="col-span-12 lg:col-span-8 border-r border-ink p-5 md:p-10"
                        data-testid="education-item"
                    >
                        <div className="flex items-start gap-5">
                            <div className="border border-ink p-4 shrink-0 bg-paper">
                                <GraduationCap
                                    size={28}
                                    className="text-klein"
                                />
                            </div>
                            <div className="flex-1">
                                <div className="font-mono text-[10px] uppercase tracking-widest text-ink/60 mb-2">
                                    {ed.period}
                                </div>
                                <h3 className="font-display font-black uppercase tracking-tighter text-3xl md:text-4xl leading-tight">
                                    {ed.degree}
                                </h3>
                                <div className="mt-3 font-mono text-xs md:text-sm uppercase tracking-widest text-ink/80">
                                    {ed.school} — {ed.location}
                                </div>
                                <div className="mt-6 grid grid-cols-3 border border-ink/20">
                                    <div className="p-3 md:p-4 border-r border-ink/20">
                                        <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                                            FIELD
                                        </div>
                                        <div className="font-display font-bold mt-1">
                                            IT
                                        </div>
                                    </div>
                                    <div className="p-3 md:p-4 border-r border-ink/20">
                                        <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                                            DURATION
                                        </div>
                                        <div className="font-display font-bold mt-1">
                                            ~3 YR
                                        </div>
                                    </div>
                                    <div className="p-3 md:p-4">
                                        <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                                            STATUS
                                        </div>
                                        <div className="font-display font-bold mt-1 text-klein">
                                            COMPLETED
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
                <aside className="col-span-12 lg:col-span-4 p-5 md:p-10 bg-paper">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-ink/60 mb-4">
                        /CERTIFICATION TRACK
                    </div>
                    <ul className="space-y-3">
                        {[
                            { code: "AZ-900", label: "Azure Fundamentals" },
                            { code: "AZ-104", label: "Azure Administrator" },
                            { code: "MS-365", label: "Modern Workplace" },
                        ].map((c) => (
                            <li
                                key={c.code}
                                className="grid grid-cols-12 border border-ink/30 hover:border-klein transition-colors"
                            >
                                <span className="col-span-4 px-4 py-3 border-r border-ink/30 font-display font-black text-sm bg-ink text-paper">
                                    {c.code}
                                </span>
                                <span className="col-span-8 px-4 py-3 font-mono text-xs uppercase tracking-widest">
                                    {c.label}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-8 border-t border-ink pt-6 font-mono text-[11px] uppercase tracking-widest text-ink/60">
                        “Continuously learning. Currently exploring identity
                        management & zero-trust networking.”
                    </div>
                </aside>
            </div>
        </section>
    );
};

export default Education;
