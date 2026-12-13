import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { whatsappUrl } from "@/data/profile";
import { WHATSAPP_SERVICES, buildWhatsAppMessage } from "@/data/whatsapp";

export function WhatsAppChat() {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState<string>(WHATSAPP_SERVICES[0]);
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");
  const message = buildWhatsAppMessage(service, name, details);

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            aria-label={open ? "Close WhatsApp chat form" : "Chat on WhatsApp"}
            className="flex items-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-lg px-4 py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
          >
            {open ? <X className="w-5 h-5" aria-hidden /> : <MessageCircle className="w-5 h-5" aria-hidden />}
            <span className="hidden sm:inline">{open ? "Close" : "Chat on WhatsApp"}</span>
          </button>
        </PopoverTrigger>
        <PopoverContent side="top" align="end" className="w-[min(92vw,22rem)] p-4" aria-label="WhatsApp message form">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="space-y-3"
          >
            <p className="font-semibold">Message me on WhatsApp</p>
            <p className="text-xs text-muted-foreground">
              Pick what you need; your message is filled in for you. Nothing is sent until you press Send in WhatsApp.
            </p>
            <div className="space-y-1.5">
              <Label htmlFor="wa-service">I need help with</Label>
              <select
                id="wa-service"
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {WHATSAPP_SERVICES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="wa-name">Your name (optional)</Label>
              <Input id="wa-name" name="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="wa-details">Project details (optional)</Label>
              <Textarea
                id="wa-details"
                name="details"
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="What should it do, which tools, by when?"
              />
            </div>
            <a
              href={whatsappUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="wa-open"
              onClick={() => setOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm px-4 py-2.5 transition-colors"
            >
              <Send className="w-4 h-4" aria-hidden />
              Open WhatsApp
            </a>
          </form>
        </PopoverContent>
      </Popover>
    </div>
  );
}
