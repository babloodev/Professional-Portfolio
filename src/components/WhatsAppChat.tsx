import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";
import * as Popover from "@radix-ui/react-popover";
import { whatsappUrl } from "@/data/profile";
import { WHATSAPP_INQUIRIES, buildWhatsAppMessage, type InquiryId } from "@/data/whatsapp";
import { BrandMark } from "@/components/brand/BrandMark";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function WhatsAppChat() {
  const [open, setOpen] = useState(false);
  const [inquiry, setInquiry] = useState<InquiryId>("ai");
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");
  const message = buildWhatsAppMessage(inquiry, name, details);

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 sm:right-5">
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger asChild>
          <motion.button
            type="button"
            aria-label={open ? "Close WhatsApp chat form" : "Chat on WhatsApp"}
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.2, ease }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
              "relative flex h-14 items-center gap-2 rounded-full bg-emerald-700 font-semibold text-white shadow-[0_12px_30px_-10px_rgba(16,185,129,0.8)] outline-none transition-[background-color,padding] duration-300 hover:bg-emerald-800 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              !open && "wa-ripple",
              // Icon-only below sm so the launcher never covers buttons or text on phones.
              "w-14 justify-center px-0 sm:w-auto sm:px-5"
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "x" : "chat"}
                initial={{ rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 45, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex"
              >
                {open ? <X className="h-5 w-5" aria-hidden /> : <MessageCircle className="h-5 w-5" aria-hidden />}
              </motion.span>
            </AnimatePresence>
            <span className="hidden sm:inline">{open ? "Close" : "Chat on WhatsApp"}</span>
          </motion.button>
        </Popover.Trigger>
        <AnimatePresence>
          {open && (
            <Popover.Portal forceMount>
              <Popover.Content
                forceMount
                asChild
                side="top"
                align="end"
                sideOffset={12}
                collisionPadding={12}
                aria-label="WhatsApp message form"
              >
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.28, ease }}
                  className="glass z-50 w-[min(92vw,23rem)] origin-bottom-right rounded-3xl p-4 text-foreground outline-none"
                >
                  <form onSubmit={(e) => e.preventDefault()} className="space-y-3.5">
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-background/80">
                        <BrandMark className="h-7 w-7" animated={false} />
                      </span>
                      <div>
                        <p className="font-semibold">Hi, I'm Babloo 👋</p>
                        <p className="text-sm text-muted-foreground">
                          Pick a topic and WhatsApp opens with your message ready. Nothing is sent until you press Send there.
                        </p>
                      </div>
                    </div>

                    <fieldset>
                      <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">I need help with</legend>
                      <div className="flex flex-wrap gap-1.5" role="radiogroup">
                        {WHATSAPP_INQUIRIES.map((q) => {
                          const on = inquiry === q.id;
                          return (
                            <label
                              key={q.id}
                              className={cn(
                                "cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-emerald-500",
                                on
                                  ? "border-emerald-700 bg-emerald-700 text-white"
                                  : "border-foreground/15 bg-background/60 hover:border-emerald-500/60"
                              )}
                            >
                              <input
                                type="radio"
                                name="wa-inquiry"
                                value={q.id}
                                checked={on}
                                onChange={() => setInquiry(q.id)}
                                className="sr-only"
                              />
                              {q.label}
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="grid gap-2">
                      <label className="sr-only" htmlFor="wa-name">Your name (optional)</label>
                      <input
                        id="wa-name"
                        name="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                        placeholder="Your name (optional)"
                        className="w-full rounded-xl border border-foreground/15 bg-background/70 px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                      />
                      <label className="sr-only" htmlFor="wa-details">Project details (optional)</label>
                      <textarea
                        id="wa-details"
                        name="details"
                        rows={3}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="Project details (optional): what should it do, which tools, by when?"
                        className="w-full resize-none rounded-xl border border-foreground/15 bg-background/70 px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                      />
                    </div>

                    <a
                      href={whatsappUrl(message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="wa-open"
                      onClick={() => setOpen(false)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                    >
                      <Send className="h-4 w-4" aria-hidden />
                      Open WhatsApp
                    </a>
                    <p className="text-center text-[11px] text-muted-foreground">Working hours: 2 PM – 10 PM IST.</p>
                  </form>
                </motion.div>
              </Popover.Content>
            </Popover.Portal>
          )}
        </AnimatePresence>
      </Popover.Root>
    </div>
  );
}
