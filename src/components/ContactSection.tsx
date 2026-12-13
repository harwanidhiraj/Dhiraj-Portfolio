import { useState } from "react";
import SectionBlock from "./SectionBlock";
import {
  Mail,
  Copy,
  Check,
  MessageCircle,
  Phone,
  Clock,
  Download,
  Send,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { SOCIAL_LINKS, PERSONAL_INFO, PROJECT_INQUIRY_TYPES } from "@/constants";
import SocialLinks from "./common/SocialLinks";
import FloatingInput from "./common/FloatingInput";
import FiverrIcon from "./common/FiverrIcon";

type DeliveryChannel = "email" | "whatsapp";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [inquiryType, setInquiryType] = useState<string>(PROJECT_INQUIRY_TYPES[0]);
  const [channel, setChannel] = useState<DeliveryChannel>("email");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (channel === "email") {
      const subject = encodeURIComponent(
        `[${inquiryType}] Inquiry from ${form.name}`,
      );
      const body = encodeURIComponent(
        `Inquiry Type: ${inquiryType}\nName: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`,
      );
      toast.info("Opening your email client...", {
        description: `Drafting email to ${PERSONAL_INFO.email}`,
      });
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
      return;
    }

    const text = `Inquiry Type: ${inquiryType}\nName: ${form.name}\nEmail: ${form.email}\nMessage: ${form.message}`;
    const encodedText = encodeURIComponent(text);
    const phone = PERSONAL_INFO.phone.replace("+", "");
    toast.info("Redirecting to WhatsApp...", {
      description: `Sending message from ${form.name}`,
    });
    window.open(
      `https://wa.me/${phone}?text=${encodedText}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const copyValue = (field: "email" | "phone", value: string, label: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    toast.success(`${label} copied to clipboard!`, {
      description: value,
    });
    setTimeout(() => setCopiedField(null), 2000);
  };

  const connectLinks = SOCIAL_LINKS.filter(
    (l) => l.label !== "Email" && l.label !== "WhatsApp",
  );

  return (
    <SectionBlock id="contact" title="Get in touch">
      <div className="grid md:grid-cols-2 gap-8 md:gap-16 lg:gap-20">
        <div className="space-y-6 sm:space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-black/20 dark:border-white/25 bg-black/5 dark:bg-white/5 text-[11px] font-mono uppercase tracking-wider text-foreground">
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span>
                {PERSONAL_INFO.availability} · {PERSONAL_INFO.timezone}
              </span>
            </div>

            <p className="body-text text-base sm:text-lg">
              I'm always interested in hearing about new projects and
              opportunities. Whether you have a question or just want to say hi,
              feel free to reach out directly by email, phone, or the form.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <div className="group flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 border border-foreground/15 bg-white/60 dark:bg-zinc-900/70 hover:border-black dark:hover:border-white transition-colors duration-300">
              <div className="p-2.5 sm:p-3 bg-black dark:bg-white text-white dark:text-black shrink-0">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-foreground/50 mb-0.5">
                  Direct Email
                </p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="font-mono text-xs sm:text-sm break-all font-semibold text-foreground hover:underline"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() => copyValue("email", PERSONAL_INFO.email, "Email")}
                className="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors shrink-0"
                title="Copy email"
                aria-label="Copy email address"
              >
                {copiedField === "email" ? (
                  <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                ) : (
                  <Copy className="w-4 h-4 text-foreground/40" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 border border-foreground/15 bg-white/60 dark:bg-zinc-900/70 hover:border-black dark:hover:border-white transition-colors duration-300">
              <div className="p-2.5 sm:p-3 bg-black dark:bg-white text-white dark:text-black shrink-0">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-foreground/50 mb-0.5">
                  Phone / WhatsApp
                </p>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="font-mono text-xs sm:text-sm font-semibold break-all text-foreground hover:underline"
                >
                  {PERSONAL_INFO.phone}
                </a>
              </div>
              <button
                type="button"
                onClick={() =>
                  copyValue("phone", PERSONAL_INFO.phone, "Phone number")
                }
                className="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors shrink-0"
                title="Copy phone number"
                aria-label="Copy phone number"
              >
                {copiedField === "phone" ? (
                  <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                ) : (
                  <Copy className="w-4 h-4 text-foreground/40" />
                )}
              </button>
            </div>

            <a
              href={PERSONAL_INFO.fiverrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 border border-foreground/15 bg-white/60 dark:bg-zinc-900/70 hover:border-black dark:hover:border-white transition-colors duration-300"
            >
              <div className="p-2.5 sm:p-3 bg-black dark:bg-white text-white dark:text-black shrink-0">
                <FiverrIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-foreground/50 mb-0.5">
                  Hire on Fiverr
                </p>
                <p className="font-mono text-xs sm:text-sm font-semibold break-all text-foreground group-hover:underline">
                  {PERSONAL_INFO.fiverrUrl.replace("https://www.", "")}
                </p>
              </div>
              <ExternalLink className="w-4 h-4 text-foreground/40 group-hover:text-foreground transition-colors shrink-0" />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div>
              <p className="text-xs uppercase tracking-widest text-foreground/50 mb-3 font-mono">
                Socials & Freelance
              </p>
              <SocialLinks links={connectLinks} variant="minimal" />
            </div>

            <a
              href={PERSONAL_INFO.resumeUrl}
              download={PERSONAL_INFO.resumeFileName}
              onClick={() => {
                toast.success("Resume download started!", {
                  description: `Thank you for reviewing ${PERSONAL_INFO.name}'s resume.`,
                });
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-black dark:border-white/80 bg-white dark:bg-zinc-900 text-black dark:text-white font-mono text-xs uppercase tracking-wider font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.4)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-200 self-start sm:self-end"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          <div
            className="grid grid-cols-2 border-2 border-black dark:border-white/80 bg-white dark:bg-zinc-900"
            role="group"
            aria-label="Preferred contact method"
          >
            <button
              type="button"
              onClick={() => setChannel("email")}
              aria-pressed={channel === "email"}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 font-mono text-xs uppercase tracking-wider font-bold transition-colors ${
                channel === "email"
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "text-foreground/70 hover:text-foreground"
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </button>
            <button
              type="button"
              onClick={() => setChannel("whatsapp")}
              aria-pressed={channel === "whatsapp"}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 font-mono text-xs uppercase tracking-wider font-bold border-l-2 border-black dark:border-white/80 transition-colors ${
                channel === "whatsapp"
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "text-foreground/70 hover:text-foreground"
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </button>
          </div>

          <div>
            <p className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-foreground/55 mb-2">
              What do you need help with?
            </p>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Project inquiry type"
            >
              {PROJECT_INQUIRY_TYPES.map((type) => {
                const selected = inquiryType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setInquiryType(type)}
                    aria-pressed={selected}
                    className={`px-2.5 py-1.5 border text-[11px] font-mono transition-colors ${
                      selected
                        ? "border-black dark:border-white bg-black text-white dark:bg-white dark:text-black font-bold"
                        : "border-foreground/20 text-foreground/75 hover:border-black dark:hover:border-white"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          <FloatingInput
            label="Your Name"
            value={form.name}
            onChange={(name) => setForm({ ...form, name })}
            required
          />
          <FloatingInput
            label="Email Address"
            type="email"
            value={form.email}
            onChange={(email) => setForm({ ...form, email })}
            required
          />
          <FloatingInput
            label="Message"
            value={form.message}
            onChange={(message) => setForm({ ...form, message })}
            multiline
            rows={5}
            required
          />

          <button
            type="submit"
            className="w-full group relative flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-black dark:bg-white text-white dark:text-black font-mono text-xs sm:text-sm uppercase tracking-widest overflow-hidden transition-all duration-300 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,0.5)] hover:-translate-y-1 active:translate-y-0 active:shadow-none"
          >
            <span className="relative z-10 font-bold">
              {channel === "email" ? "Send via Email" : "Send via WhatsApp"}
            </span>
            {channel === "email" ? (
              <Send className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            ) : (
              <MessageCircle className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            )}
            <div
              className={`absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ${
                channel === "email"
                  ? "bg-zinc-800 dark:bg-zinc-200"
                  : "bg-green-600"
              }`}
            />
          </button>

          {channel === "email" && (
            <p className="text-[11px] font-mono text-foreground/50 text-center">
              Opens your default email app. No mail app configured?{" "}
              <button
                type="button"
                onClick={() =>
                  copyValue("email", PERSONAL_INFO.email, "Email")
                }
                className="underline font-semibold text-foreground hover:opacity-80"
              >
                Copy email instead
              </button>
              .
            </p>
          )}
        </form>
      </div>
    </SectionBlock>
  );
};

export default ContactSection;
