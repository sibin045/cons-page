"use client";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-8">
        Contact Us
      </h2>

      <form className="max-w-md mx-auto flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="p-3 rounded bg-black/40 border border-blue-500/20"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="p-3 rounded bg-black/40 border border-blue-500/20"
        />
        <textarea
          placeholder="Message"
          className="p-3 rounded bg-black/40 border border-blue-500/20"
        />
        <button className="bg-blue-600 py-3 rounded-full">
          Send Message
        </button>
      </form>
    </section>
  );
}