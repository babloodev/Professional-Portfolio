import { Mail, Download, Calendar, Clock, Zap, ShieldCheck } from "lucide-react";
import { profile, mailtoUrl } from "@/data/profile";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { socialLinks } from "@/data/social-links";

const taglines = [
  {
    icon: <Zap className="w-4 h-4" />,
    text: "Fixed-price scopes agreed in writing",
  },
  {
    icon: <ShieldCheck className="w-4 h-4" />,
    text: "Tested before handover",
  },
  {
    icon: <Clock className="w-4 h-4" />,
    text: profile.availability,
  },
];

export function Contact() {
  return (
    <>
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 via-sky-600 to-blue-700" />

      {/* Moving gradient blobs */}
      <motion.div
        aria-hidden
        className="absolute top-0 -left-20 w-[32rem] h-[32rem] rounded-full bg-cyan-300/50 blur-3xl"
        animate={{
          x: [0, 80, 0],
          y: [0, 40, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute bottom-0 -right-20 w-[32rem] h-[32rem] rounded-full bg-blue-400/50 blur-3xl"
        animate={{
          x: [0, -80, 0],
          y: [0, -40, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute top-1/2 left-1/2 w-[28rem] h-[28rem] rounded-full bg-sky-200/30 blur-3xl"
        animate={{
          x: [-100, 100, -100],
          y: [-50, 50, -50],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Subtle grid overlay for depth */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 drop-shadow">
            Let's Connect
          </h2>
          <p className="text-white/90 text-lg leading-relaxed">
            Founders, small businesses and agencies: tell me what you need
            built, fixed or tested. I reply with a clear plan and a{" "}
            <span className="font-semibold text-white">fixed quote</span>{" "}
            for{" "}
            <span className="font-semibold text-white">
              AI automation, integrations, full-stack apps and test automation
            </span>
            .
          </p>
          <p className="text-white/80 mt-3">
            Freelance, fixed-price, part-time contract and white-label work for
            agencies. {profile.capacity}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {taglines.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.4 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 text-white text-xs sm:text-sm font-medium"
              >
                {t.icon}
                <span>{t.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="p-6 transform hover:scale-[1.01] transition-all duration-200 bg-card/95 backdrop-blur-sm">
            <h3 className="text-xl font-semibold mb-4">Professional Networks</h3>
            <div className="grid grid-cols-2 gap-4">
              {socialLinks.map((link) => (
                <Button
                  key={link.name}
                  variant="outline"
                  className="w-full justify-start gap-2 hover:scale-105 transition-transform"
                  onClick={() => window.open(link.url, "_blank", "noopener,noreferrer")}
                >
                  {link.icon}
                  {link.name}
                </Button>
              ))}
            </div>
          </Card>

          <Card className="p-6 transform hover:scale-[1.01] transition-all duration-200 bg-card/95 backdrop-blur-sm">
            <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-4">
              <Button
                className="w-full justify-start gap-2 bg-gradient-to-r from-cyan-400 to-blue-600 hover:opacity-90"
                onClick={() =>
                  window.open(profile.calendly, "_blank", "noopener,noreferrer")
                }
              >
                <Calendar className="w-5 h-5" />
                Schedule a Call
              </Button>

              <Button
                variant="outline"
                className="w-full justify-start gap-2 hover:scale-105 transition-transform"
                onClick={() =>
                  window.open(profile.resumeUrl, "_blank", "noopener,noreferrer")
                }
              >
                <Download className="w-5 h-5" />
                Download Resume
              </Button>

              <Button
                variant="outline"
                className="w-full justify-start gap-2 hover:scale-105 transition-transform"
                onClick={() => {
                  window.location.href = mailtoUrl("Project enquiry");
                }}
              >
                <Mail className="w-5 h-5" />
                Email {profile.email}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
