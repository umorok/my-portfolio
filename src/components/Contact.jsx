import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { FaGithub, FaLinkedin, FaEnvelope, FaXTwitter } from "react-icons/fa6";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSending(true);

    try {
      await emailjs.send(
        "service_f8p6xaf",
        "template_73d2h58",
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        "PjkdmgWYz7vKPhnjl",
      );

      alert("Message sent successfully!");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.log("EMAILJS ERROR:", error);
      console.log("STATUS:", error.status);
      console.log("TEXT:", error.text);

      alert(`Failed: ${error.text}`);
    }

    setSending(false);
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mx-auto max-w-4xl px-6 py-32"
    >
      <div className="mb-12 text-center">
        <h2 className="text-5xl font-bold">Get In Touch</h2>

        <p className="mt-4 text-gray-400">
          Have a project idea or opportunity? Send me a message.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="rounded-xl border border-white/10 bg-transparent p-4 outline-none focus:border-blue-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="rounded-xl border border-white/10 bg-transparent p-4 outline-none focus:border-blue-500"
          />
        </div>

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full rounded-xl border border-white/10 bg-transparent p-4 outline-none focus:border-blue-500"
        />

        <textarea
          rows="6"
          name="message"
          placeholder="Message"
          value={formData.message}
          onChange={handleChange}
          required
          className="w-full rounded-xl border border-white/10 bg-transparent p-4 outline-none focus:border-blue-500"
        />

        <button
          type="submit"
          disabled={sending}
          className="w-full rounded-xl bg-white px-6 py-4 font-medium text-black transition hover:scale-[1.02]"
        >
          {sending ? "Sending..." : "Send Message"}
        </button>
      </form>

      <div className="mt-12 flex justify-center gap-6">
        <a
          href="mailto:umorokubong172@gmail.com"
          className="rounded-2xl border border-white/10 p-4 text-xl transition hover:-translate-y-1 hover:border-white"
        >
          <FaEnvelope />
        </a>

        <a
          href="https://github.com/umorok"
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl border border-white/10 p-4 text-xl transition hover:-translate-y-1 hover:border-white"
        >
          <FaGithub />
        </a>

        <a
          href="https://linkedin.com/in/ubongumorok"
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl border border-white/10 p-4 text-xl transition hover:-translate-y-1 hover:border-white"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://x.com/real_sketch01"
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl border border-white/10 p-4 text-xl transition hover:-translate-y-1 hover:border-white"
        >
          <FaXTwitter />
        </a>
      </div>
    </motion.section>
  );
}

export default Contact;
