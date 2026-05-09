import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { experience } from "../data/portfolio";
import SectionHeader from "./SectionHeader";
import { useReveal } from "../hooks/useReveal";

const Row = ({ job, n, defaultOpen }) => {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <div
            className="border-b border-ink last:border-b-0"
            data-testid={`experience-row-${n}`}
        >
            <button
                onClick={() => setOpen((v) => !v)}
                className="w-full grid grid-cols-12 items-center text-left group"
                data-testid={`experience-toggle-${n}`}
            >
                <div className="col-span-2 md:col-span-1 border-r border-ink p-4 md:p-6 font-mono text-xs md:text-sm text-ink/50">
                    {String(n).padStart(2, "0")}
                </div>
                <div className="col-span-10 md:col-span-3 border-r border-ink p-4 md:p-6 font-mono text-[11px] md:text-xs uppercase tracking-widest text-ink/70">
                    {job.period}
                </div>
                <div className="col-span-12 md:col-span-6 p-4 md:p-6 border-t md:border-t-0 border-ink">
                    <div className="font-display font-black uppercase tracking-tighter text-2xl md:text-3xl leading-tight group-hover:text-klein transition-colors">
                        {job.title}
                    </div>
                    <div className="font-mono text-xs uppercase tracking-widest text-ink/70 mt-1">
                        {job.company} — {job.location}
                    </div>
                </div>
                <div className="col-span-12 md:col-span-2 p-4 md:p-6 border-t md:border-t-0 md:border-l border-ink flex md:justify-end items-center gap-2 font-mono text-[10px] uppercase tracking-widest">
                    <span className="text-ink/60">
                        {open ? "Collapse" : "Expand"}
                    </span>
                    <ChevronDown
                        size={16}
                        className={`transition-transform ${open ? "rotate-180" : ""}`}
                    />
                </div>
            </button>
            {open && (
                <div
                    className="grid grid-cols-12 border-t border-ink/20 bg-paper"
                    data-testid={`experience-details-${n}`}
                >
                    <div className="hidden md:block col-span-1 border-r border-ink/20" />
                    <div className="hidden md:block col-span-3 border-r border-ink/20 p-6 font-mono text-[10px] uppercase tracking-widest text-ink/50">
                        Responsibilities
                    </div>
                    <ul className="col-span-12 md:col-span-8 p-5 md:p-8 space-y-3">
                        {job.bullets.map((b, i) => (
                            <li
                                key={i}
                                className="font-mono text-[13px] md:text-sm leading-relaxed text-ink flex gap-3"
                            >
                                <span className="text-klein font-bold shrink-0">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <span>{b}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export const Experience = () => {
    const ref = useReveal();
    return (
        <section
            id="experience"
            className="border-b border-ink"
            data-testid="experience-section"
        >
            <SectionHeader
                index="03"
                kicker="CAREER"
                title={
                    <>
                        Professional<br />
                        Experience<span className="text-klein">.</span>
                    </>
                }
                lead="Five organizations. Two countries. One philosophy: keep things running."
            />
            <div ref={ref} className="reveal-up">
                <div className="grid grid-cols-12 border-b border-ink bg-ink text-paper font-mono text-[10px] uppercase tracking-widest">
                    <div className="col-span-1 p-3 md:p-4 border-r border-paper/15">
                        N°
                    </div>
                    <div className="col-span-3 p-3 md:p-4 border-r border-paper/15">
                        Period
                    </div>
                    <div className="col-span-6 p-3 md:p-4 border-r border-paper/15">
                        Role · Organization
                    </div>
                    <div className="col-span-2 p-3 md:p-4 text-right">
                        Detail
                    </div>
                </div>
                <div>
                    {experience.map((j, i) => (
                        <Row
                            key={j.title + j.period}
                            job={j}
                            n={i + 1}
                            defaultOpen={i === 0}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
