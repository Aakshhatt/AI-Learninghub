import React, { useState } from "react";

// ⚠️ Apna email yahan daal do
const CONTACT_EMAIL = "your-email@example.com";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    const subject = encodeURIComponent(`Message from ${form.name} — AI Learning Hub`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-3xl mx-auto px-6">

        <div className="text-center max-w-2xl mx-auto -mt-25">
          <span className="eyebrow-badge">
            <span>✦</span> Get In Touch
          </span>

          <h2 className="section-heading mt-5">
            Have a question? Contact us.
          </h2>

          <p className="section-subtext mt-4">
            Fill out the form and it'll open in your email app, ready to send directly to us.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="glass-card mt-12 p-6 md:p-9">

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="text-sm font-semibold text-gray-200 block mb-2">
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Ankit Yadav"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 transition"
              />
            </div>

            <div>
              <label htmlFor="email" className="text-sm font-semibold text-gray-200 block mb-2">
                Your Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 transition"
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="message" className="text-sm font-semibold text-gray-200 block mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              placeholder="How can we help you?"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 outline-none resize-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 transition"
            />
          </div>

          <button
            type="submit"
            className="mt-7 w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r bg-blue-500 hover:brightness-110 transition shadow-lg shadow-purple-500/20"
          >
            Send Message →
          </button>

          {sent && (
            <p className="mt-4 text-sm text-center text-green-400">
              Opening your email app to send this message…
            </p>
          )}
        </form>

      </div>
    </section>
  );
};

export default ContactSection;