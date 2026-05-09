import { skillCategories, otherTech } from "../data/portfolio";
import SectionHeader from "./SectionHeader";
import { useReveal } from "../hooks/useReveal";

export const Skills = () => {
    const ref = useReveal();
    return (
        <section
            id="skills"
            className="border-b border-ink"
            data-testid="skills-section"
        >
            <SectionHeader
                index="02"
                kicker="STACK"
                title={
                    <>
                        Skills &<br />
                        Tech.
                    </>
                }
                lead="A working toolkit refined over seven years on the floor — from blade servers to broken projectors."
            />

            <div ref={ref} className="reveal-up grid grid-cols-12">
                {skillCategories.map((cat, i) => (
                    <div
                        key={cat.code}
                        className={`col-span-12 md:col-span-6 lg:col-span-3 p-5 md:p-8 border-ink ${
                            i < skillCategories.length - 1
                                ? "border-b lg:border-b-0 lg:border-r"
                                : ""
                        } ${i === 1 ? "md:border-l-0 lg:border-l" : ""}`}
                        data-testid={`skill-category-${cat.title.toLowerCase()}`}
                    >
                        <div className="flex items-baseline justify-between mb-6">
                            <span className="font-mono text-[10px] uppercase tracking-widest text-klein">
                                /{cat.code}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-widest text-ink/40">
                                {String(cat.items.length).padStart(2, "0")} items
                            </span>
                        </div>
                        <h3 className="font-display font-black uppercase tracking-tighter text-3xl md:text-4xl mb-6">
                            {cat.title}
                        </h3>
                        <ul className="space-y-3">
                            {cat.items.map((it) => (
                                <li
                                    key={it}
                                    className="font-mono text-[13px] uppercase tracking-wider text-ink flex items-start gap-3 border-t border-ink/15 pt-3"
                                >
                                    <span className="text-klein mt-[2px]">→</span>
                                    <span>{it}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}

                {/* Other Tech */}
                <div className="col-span-12 border-t border-ink p-5 md:p-8 bg-ink text-paper">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div>
                            <div className="font-mono text-[10px] uppercase tracking-widest text-paper/60">
                                /05 — APPENDIX
                            </div>
                            <h4 className="font-display font-black uppercase tracking-tighter text-2xl md:text-3xl mt-2">
                                Other Technologies
                            </h4>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {otherTech.map((t) => (
                                <span
                                    key={t}
                                    className="font-mono text-[11px] uppercase tracking-widest border border-paper/40 px-3 py-2 hover:border-klein hover:text-klein transition-colors"
                                >
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
