"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/content/site";

const field =
  "w-full border border-black bg-field px-3 py-3 text-[17px] outline-none transition-shadow focus:shadow-[0_0_0_1px_#000]";

function Label({ htmlFor, children, small }) {
  return (
    <label htmlFor={htmlFor} className={`mb-1.5 block ${small ? "text-[15px]" : "text-[17px]"}`}>
      {children}
      <span className="ml-2 text-[14px] text-black/60">(required)</span>
    </label>
  );
}

// Forma hap programin e emailit me mesazhin te plotesuar.
// Per dergim direkt nga serveri mund te lidhet me Resend / Formspree me vone.
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = `Message from ${d.get("firstName")} ${d.get("lastName")}`;
    const body = `${d.get("message")}\n\n— ${d.get("firstName")} ${d.get("lastName")} (${d.get("email")})`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.p
          key="thanks"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-base"
        >
          Thank you! Your email app should now open with the message ready to send.
        </motion.p>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0 }} className="space-y-6">
          <fieldset>
            <legend className="mb-3 text-[17px]">Name</legend>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-[10px]">
              <div>
                <Label htmlFor="firstName" small>First Name</Label>
                <input id="firstName" name="firstName" required autoComplete="given-name" className={field} />
              </div>
              <div>
                <Label htmlFor="lastName" small>Last Name</Label>
                <input id="lastName" name="lastName" required autoComplete="family-name" className={field} />
              </div>
            </div>
          </fieldset>
          <div>
            <Label htmlFor="email">Email</Label>
            <input id="email" name="email" type="email" required autoComplete="email" className={field} />
          </div>
          <div>
            <Label htmlFor="message">Message</Label>
            <textarea id="message" name="message" required rows={4} className={`${field} min-h-[100px] resize-y`} />
          </div>
          <motion.button
            type="submit"
            whileHover={{ opacity: 0.8 }}
            whileTap={{ scale: 0.97 }}
            className="bg-black px-8 py-4 text-[17px] text-white"
          >
            Send
          </motion.button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
