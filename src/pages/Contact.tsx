import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Camera } from "lucide-react";
import { motion } from "motion/react";
import { SITE_CONTACT } from "../data/site";

type ContactFormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function Contact() {
  const [form, setForm] = useState<ContactFormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFieldChange = (field: keyof ContactFormState, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    if (isSubmitted) {
      setIsSubmitted(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name || !form.email || !form.subject || !form.message) {
      return;
    }

    setIsSubmitted(true);
    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Left Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            <div className="flex flex-col gap-3">
              <h1 className="text-slate-900 text-4xl md:text-5xl font-black leading-tight tracking-tight">
                Start a Conversation
              </h1>
              <p className="text-slate-600 text-lg font-normal leading-normal">
                We'd love to hear about your project in Casablanca or beyond.
              </p>
            </div>
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="flex flex-col flex-1">
                  <span className="text-slate-900 text-sm font-medium leading-normal pb-2 uppercase tracking-wide">
                    Name
                  </span>
                  <input
                    value={form.name}
                    onChange={(event) =>
                      handleFieldChange("name", event.target.value)
                    }
                    className="flex w-full rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-black/20 border border-slate-300 bg-white focus:border-black h-14 placeholder:text-slate-400 px-4 text-base transition-all"
                    placeholder="Your full name"
                    name="name"
                    autoComplete="name"
                    required
                  />
                </label>
                <label className="flex flex-col flex-1">
                  <span className="text-slate-900 text-sm font-medium leading-normal pb-2 uppercase tracking-wide">
                    Email
                  </span>
                  <input
                    value={form.email}
                    onChange={(event) =>
                      handleFieldChange("email", event.target.value)
                    }
                    className="flex w-full rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-black/20 border border-slate-300 bg-white focus:border-black h-14 placeholder:text-slate-400 px-4 text-base transition-all"
                    placeholder="Your email address"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>
              <label className="flex flex-col flex-1">
                <span className="text-slate-900 text-sm font-medium leading-normal pb-2 uppercase tracking-wide">
                  Subject
                </span>
                <input
                  value={form.subject}
                  onChange={(event) =>
                    handleFieldChange("subject", event.target.value)
                  }
                  className="flex w-full rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-black/20 border border-slate-300 bg-white focus:border-black h-14 placeholder:text-slate-400 px-4 text-base transition-all"
                  placeholder="Project inquiry"
                  name="subject"
                  required
                />
              </label>
              <label className="flex flex-col flex-1">
                <span className="text-slate-900 text-sm font-medium leading-normal pb-2 uppercase tracking-wide">
                  Message
                </span>
                <textarea
                  value={form.message}
                  onChange={(event) =>
                    handleFieldChange("message", event.target.value)
                  }
                  className="flex w-full rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-black/20 border border-slate-300 bg-white focus:border-black min-h-[160px] placeholder:text-slate-400 p-4 text-base transition-all resize-y"
                  placeholder="Tell us about your project details..."
                  name="message"
                  required
                ></textarea>
              </label>
              <button
                className="mt-2 w-full md:w-auto self-start flex items-center justify-center rounded-lg h-12 px-8 bg-black text-white text-base font-bold tracking-wide hover:bg-slate-800 shadow-md hover:shadow-lg transition-all"
                type="submit"
              >
                Send Message
              </button>
              {isSubmitted && (
                <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-3">
                  Thanks! Your message is queued. You can also reach us directly
                  at{" "}
                  <a
                    href={`mailto:${SITE_CONTACT.email}`}
                    className="underline font-medium"
                  >
                    {SITE_CONTACT.email}
                  </a>
                  .
                </p>
              )}
            </form>
          </motion.div>

          {/* Right Column: Info & Map Context */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center gap-10 lg:pl-10 lg:border-l lg:border-slate-200"
          >
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-slate-900">
                Contact Information
              </h3>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/10 text-black">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-slate-900">
                    Office Address
                  </h4>
                  <p className="mt-1 text-base text-slate-600">
                    {SITE_CONTACT.addressLines[0]}
                    <br />
                    {SITE_CONTACT.addressLines[1]}
                    <br />
                    {SITE_CONTACT.addressLines[2]}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/10 text-black">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-slate-900">
                    Phone
                  </h4>
                  <a
                    href={`tel:${SITE_CONTACT.phoneLink}`}
                    className="mt-1 block text-base text-slate-900 hover:underline"
                  >
                    {SITE_CONTACT.phoneDisplay}
                  </a>
                  <p className="text-sm text-slate-600 mt-1">
                    {SITE_CONTACT.officeHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/10 text-black">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-slate-900">
                    Email
                  </h4>
                  <a
                    className="mt-1 text-base text-slate-900 hover:underline"
                    href={`mailto:${SITE_CONTACT.email}`}
                  >
                    {SITE_CONTACT.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Mini map preview or decorative image */}
            <div className="w-full h-64 rounded-xl overflow-hidden shadow-sm relative group bg-slate-100">
              <img
                alt="Casablanca HQ"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 grayscale hover:grayscale-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8BFogm7Vcc8NQaXJZtD-nRBTV2rRH6PfOAr3N1Cc-NArUAYna6AsobxTnkhjsEUgH64Il_nzQ3OtL7UzxeNPptXV4hB_geCQTQkt_O4pRJq9y0vzgN-YoN_Vw4HQCWIGT89kJ9H6w5AEjh6OVL843lam7-4ORkKo9PVNaaAZDYxfRNsdoHuUrMGljENZVPh_j6lKN09_1IGZq_8tK3Gqtn8nlM_uOmGAlxqTn0qV-Fb64oNQY8bIOAUNKQEQIkN8SwMcoACWYtS0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <span className="text-white font-medium flex items-center gap-2">
                  <Camera className="w-5 h-5" />
                  Casablanca HQ
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full Width Map Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="w-full h-[450px] bg-slate-200 relative overflow-hidden"
      >
        <img
          alt="Map of Casablanca"
          className="w-full h-full object-cover grayscale opacity-60"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA45MxXjgntccOGN141__BGdENu_N12AA_yASdDe6HukTfXvWI2nQTvALqjwA2hd9R4PRm7J1dFeNYetejQw9YmoSyM1VMSEQDIpAPCaizfbFSe1VSW5mqEDM46hM56KoCRVAvjDVFVcc8rayRZjmAWHOTQ-DMLatMCQtJvyHlo90_Q3M-aiPthr2_tvyL30tDDJP02LRv9POqQ3f3Um3PU1qga80FcW1Xp_o-ogOsGwF_DzzGYDd_to2Z203-lpZUvz1vR7kFpnnA"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative flex flex-col items-center">
            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center shadow-xl">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <div className="mt-2 bg-white px-4 py-2 rounded-lg shadow-lg">
              <p className="font-bold text-sm text-slate-900">
                ARPIO Architects
              </p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
