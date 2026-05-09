import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { profile } from "../data/portfolio";
import SectionHeader from "./SectionHeader";
import { useReveal } from "../hooks/useReveal";

export const Contact = () => {
    const ref = useReveal();
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [sending, setSending] = useState(false);

    const handleChange = (e) =>
        setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.message) {
            toast.error("Please fill in name, email and message.");
            return;
        }
        setSending(true);
        // Frontend-only simulation per user choice
        await new Promise((r) => setTimeout(r, 700));
        toast.success("Message captured locally — Ian will reach out soon.");
        setForm({ name: "", email: "", subject: "", message: "" });
        setSending(false);
    };

    const fields = [
        { name: "name", label: "Your Name", placeholder: "JANE DOE" },
        {
            name: "email",
            label: "Email",
            placeholder: "JANE@COMPANY.COM",
            type: "email",
        },
        {
            name: "subject",
            label: "Subject",
            placeholder: "INFRA SUPPORT INQUIRY",
        },
    ];

    return (
        <section
            id="contact"
            className="border-b border-ink"
            data-testid="contact-section"
        >
            <SectionHeader
                index="05"
                kicker="DISPATCH"
                title={
                    <>
                        Get in<br />
                        Touch<span className="text-klein">.</span>
                    </>
                }
                lead="Looking for a steady pair of hands on your IT operations? Send a transmission — I read everything."
            />

            <div ref={ref} className="reveal-up grid grid-cols-12">
                {/* Form */}
                <form
                    onSubmit={handleSubmit}
                    className="col-span-12 lg:col-span-8 border-r border-ink p-5 md:p-10"
                    data-testid="contact-form"
                >
                    <div className="font-mono text-[10px] uppercase tracking-widest text-ink/60 mb-6">
                        ◌ TRANSMISSION FORM · FRONTEND ONLY
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-ink">
                        {fields.map((f, i) => (
                            <div
                                key={f.name}
                                className={`p-4 md:p-5 border-ink ${
                                    i === 0
                                        ? "md:border-r border-b"
                                        : i === 1
                                          ? "border-b"
                                          : "md:col-span-2 border-b"
                                }`}
                            >
                                <label
                                    htmlFor={f.name}
                                    className="block font-mono text-[10px] uppercase tracking-widest text-ink/60 mb-2"
                                >
                                    {f.label}
                                </label>
                                <input
                                    id={f.name}
                                    name={f.name}
                                    type={f.type || "text"}
                                    placeholder={f.placeholder}
                                    value={form[f.name]}
                                    onChange={handleChange}
                                    className="w-full bg-transparent border-0 outline-none font-mono text-base placeholder:text-ink/30 ink py-1"
                                    data-testid={`contact-input-${f.name}`}
                                />
                            </div>
                        ))}
                        <div className="p-4 md:p-5 md:col-span-2">
                            <label
                                htmlFor="message"
                                className="block font-mono text-[10px] uppercase tracking-widest text-ink/60 mb-2"
                            >
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                placeholder="TYPE YOUR MESSAGE HERE..."
                                value={form.message}
                                onChange={handleChange}
                                className="w-full bg-transparent border-0 outline-none font-mono text-base placeholder:text-ink/30 ink resize-none"
                                data-testid="contact-input-message"
                            />
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                            * No data leaves this browser.
                        </span>
                        <button
                            type="submit"
                            disabled={sending}
                            className="group inline-flex items-center justify-center gap-3 bg-klein text-white px-6 py-4 font-mono text-xs uppercase tracking-widest border border-klein hover:bg-ink hover:border-ink transition-colors disabled:opacity-60"
                            data-testid="contact-submit-button"
                        >
                            {sending ? "Transmitting…" : "Send Transmission"}
                            <ArrowUpRight
                                size={16}
                                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                            />
                        </button>
                    </div>
                </form>

                {/* Direct contact */}
                <aside className="col-span-12 lg:col-span-4">
                    {[
                        {
                            icon: Mail,
                            label: "Email",
                            value: profile.email,
                            href: `mailto:${profile.email}`,
                            test: "contact-email",
                        },
                        {
                            icon: Phone,
                            label: "Phone",
                            value: profile.phone,
                            href: `tel:${profile.phone}`,
                            test: "contact-phone",
                        },
                        {
                            icon: MapPin,
                            label: "Location",
                            value: profile.location,
                            href: null,
                            test: "contact-location",
                        },
                    ].map(({ icon: Icon, label, value, href, test }, i) => {
                        const inner = (
                            <div className="p-5 md:p-8 border-b border-ink last:border-b-0 group hover:bg-ink hover:text-paper transition-colors h-full flex flex-col justify-between min-h-[160px]">
                                <div className="flex items-center justify-between">
                                    <Icon size={20} />
                                    <span className="font-mono text-[10px] uppercase tracking-widest opacity-60">
                                        /{String(i + 1).padStart(2, "0")}
                                    </span>
                                </div>
                                <div>
                                    <div className="font-mono text-[10px] uppercase tracking-widest opacity-60 mb-2">
                                        {label}
                                    </div>
                                    <div className="font-display font-bold text-lg md:text-xl break-all">
                                        {value}
                                    </div>
                                </div>
                            </div>
                        );
                        return href ? (
                            <a
                                key={label}
                                href={href}
                                data-testid={test}
                                className="block"
                            >
                                {inner}
                            </a>
                        ) : (
                            <div key={label} data-testid={test}>
                                {inner}
                            </div>
                        );
                    })}
                </aside>
            </div>
        </section>
    );
};

export default Contact;
