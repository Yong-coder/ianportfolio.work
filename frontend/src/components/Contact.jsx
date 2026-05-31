import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { profile } from "../data/portfolio";
import SectionHeader from "./SectionHeader";
import { useReveal } from "../hooks/useReveal";

export const Contact = () => {
    const ref = useReveal();
    const [form, setForm] = useState({ name: "", email: "", message: "" });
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
        await new Promise((r) => setTimeout(r, 700));
        toast.success("Message sent — Ian will get back to you soon.");
        setForm({ name: "", email: "", message: "" });
        setSending(false);
    };

    const items = [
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
    ];

    return (
        <section
            id="contact"
            className="relative py-24 md:py-32 bg-navy"
            data-testid="contact-section"
        >
            <div className="max-w-6xl mx-auto px-6 md:px-10">
                <SectionHeader
                    kicker="Get In Touch"
                    title="Contact Me"
                    lead="Interested in working together? Feel free to reach out!"
                />

                <div ref={ref} className="reveal-up grid lg:grid-cols-5 gap-8">
                    {/* Left: Contact info */}
                    <div className="lg:col-span-2 space-y-4">
                        {items.map(({ icon: Icon, label, value, href, test }) => {
                            const inner = (
                                <div className="rounded-2xl border border-navy-border bg-navy-card p-5 md:p-6 hover:border-cyan/50 transition-colors flex items-center gap-5">
                                    <div className="w-12 h-12 rounded-xl bg-cyan/10 border border-cyan/30 flex items-center justify-center shrink-0">
                                        <Icon
                                            size={20}
                                            className="text-cyan"
                                            strokeWidth={2.2}
                                        />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-xs uppercase tracking-widest text-slate-400 mb-1">
                                            {label}
                                        </div>
                                        <div className="text-white font-medium truncate">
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
                    </div>

                    {/* Right: Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="lg:col-span-3 rounded-2xl border border-navy-border bg-navy-card p-7 md:p-9"
                        data-testid="contact-form"
                    >
                        <h3 className="font-display font-bold text-white text-xl mb-2">
                            Send Message
                        </h3>
                        <div className="h-px bg-gradient-to-r from-cyan/60 via-cyan/20 to-transparent mb-6" />

                        <div className="grid sm:grid-cols-2 gap-5 mb-5">
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block text-xs uppercase tracking-widest text-slate-400 mb-2"
                                >
                                    Your Name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={form.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl bg-navy/60 border border-navy-border text-white placeholder:text-slate-500 transition-colors"
                                    placeholder="Jane Doe"
                                    data-testid="contact-input-name"
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-xs uppercase tracking-widest text-slate-400 mb-2"
                                >
                                    Email
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl bg-navy/60 border border-navy-border text-white placeholder:text-slate-500 transition-colors"
                                    placeholder="jane@company.com"
                                    data-testid="contact-input-email"
                                />
                            </div>
                        </div>
                        <div className="mb-6">
                            <label
                                htmlFor="message"
                                className="block text-xs uppercase tracking-widest text-slate-400 mb-2"
                            >
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                rows={6}
                                value={form.message}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl bg-navy/60 border border-navy-border text-white placeholder:text-slate-500 transition-colors resize-none"
                                placeholder="Tell me about your project or how I can help..."
                                data-testid="contact-input-message"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={sending}
                            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-cyan text-navy font-semibold text-sm hover:bg-cyan-glow transition-all hover:shadow-[0_0_32px_rgba(0,191,255,0.55)] hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
                            data-testid="contact-submit-button"
                        >
                            {sending ? "Sending..." : "Send Message"}
                            <Send size={15} />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
