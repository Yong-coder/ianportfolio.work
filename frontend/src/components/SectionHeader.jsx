export const SectionHeader = ({ index, kicker, title, lead }) => {
    return (
        <div className="grid grid-cols-12 border-b border-ink">
            <div className="col-span-12 md:col-span-3 border-r border-ink p-5 md:p-8 flex flex-col justify-between gap-6">
                <div className="font-mono text-[10px] uppercase tracking-widest text-ink/60">
                    Section {index}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-klein">
                    /{kicker}
                </div>
            </div>
            <div className="col-span-12 md:col-span-9 p-5 md:p-10">
                <h2
                    className="font-display font-black tracking-tighter leading-[0.92] uppercase"
                    style={{ fontSize: "clamp(2.2rem, 6vw, 5.5rem)" }}
                >
                    {title}
                </h2>
                {lead && (
                    <p className="mt-5 font-mono text-sm md:text-base max-w-2xl text-ink/75">
                        {lead}
                    </p>
                )}
            </div>
        </div>
    );
};

export default SectionHeader;
