"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Copy, ExternalLink, Check } from "lucide-react";

interface ContactButtonProps {
  className?: string;
  children: React.ReactNode;
}

export function ContactButton({ className, children }: ContactButtonProps) {
  const [showPopover, setShowPopover] = useState(false);
  const [copied, setCopied] = useState(false);

  const email = "support@servly.app";
  const subject = "Product Inquiry - Rekeni Hardware";
  const body = `Hi Rekeni Team,

I hope this email finds you well. I am reaching out to inquire about your next-generation hardware platform and would appreciate more information regarding:

- Hardware lineup and capabilities
- Deployment and integration options
- Deployment / installation process

I would be happy to schedule a call to discuss how Rekeni might fit our needs.

Thank you for your time and I look forward to hearing from you.

Best regards`;

  const handleContact = () => {
    setShowPopover(!showPopover);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  };

  const openGmail = () => {
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank");
    setShowPopover(false);
  };

  const openDefaultMail = () => {
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setShowPopover(false);
  };

  return (
    <div className="relative">
      <button onClick={handleContact} className={className}>
        {children}
      </button>

      {showPopover && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowPopover(false)}
          />

          {/* Popover */}
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-50 w-80 max-w-[calc(100vw-2rem)] bg-background border border-border rounded-lg shadow-lg p-4">
            {/* Arrow pointer */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-border"></div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-[-1px] w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-background"></div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Contact Us</span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 pl-4 bg-muted/50 rounded-md">
                  <span className="text-sm font-mono -pt-0.5">{email}</span>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={copyEmail}
                    className="h-8 w-8 p-0"
                  >
                    {copied ? (
                      <Check className="h-3 w-3 text-green-500" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={openGmail}
                    className="flex items-center gap-2"
                  >
                    <ExternalLink className="h-3 w-3" />
                    Gmail
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={openDefaultMail}
                    className="flex items-center gap-2"
                  >
                    <Mail className="h-3 w-3" />
                    Mail App
                  </Button>
                </div>
              </div>

              <div className="text-[11px] font-light text-muted-foreground">
                Click outside to close
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
