"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/content/site";

const field =
  "w-full border border-black bg-field px-3 py-3 text-base outline-none transition-shadow focus:shadow-[0_0_0_1px_#000]";

function Label({ htmlFor, children, small }) {
  return (
    <label htmlFor={htmlFor} className={`mb-1.5 block ${small ? "text-[14px]" : "text-base"}`}>
      {children}
      <span className="ml-2 text-[13px] text-black/60">(required)</span>
    </label>
  );
}

// Mesazhet dergohen direkt te emaili ne content/site.js permes FormSubmit (falas, pa llogari).
// Hera e pare: FormSubmit dergon nje email aktivizimi ne ate adrese — kliko "Activate Form".
export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    if (d.get("_honey")) return; // bot
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Website message from ${d.get("firstName")} ${d.get("lastName")}`,
          _template: "table",
          _captcha: "false",
          _replyto: d.get("email"),
          Name: `${d.get("firstName")} ${d.get("lastName")}`,
          Email: d.get("email"),
          Message: d.get("message"),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) === "false") throw new Error(json.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === "sent" ? (
        <motion.p
          key="thanks"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-base"
        >
          Thank you! Your message has been sent.
        </motion.p>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0 }} className="space-y-6">
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <fieldset>
            <legend className="mb-3 text-base">Name</legend>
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
            disabled={status === "sending"}
            whileHover={{ opacity: 0.8 }}
            whileTap={{ scale: 0.97 }}
            className="bg-black px-8 py-4 text-base text-white disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send"}
          </motion.button>
          {status === "error" && (
            <p role="alert" className="text-[14px]">
              Sorry, the message could not be sent. Please try again or write to{" "}
              <a href={`mailto:${site.email}`} className="prose-link">{site.email}</a>.
            </p>
          )}
        </motion.form>
      )}
    </AnimatePresence>
  );
}
