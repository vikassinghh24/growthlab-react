import { useState } from "react";

export default function Contact() {
  const [msg, setMsg] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setMsg("Message sent successfully!");
  }

  return (
    <section id="contact" className="py-20 px-8 text-center bg-gray-100">
      <h2 className="text-3xl font-bold mb-6">Contact Us</h2>

      <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col gap-4">
        <input className="p-3" placeholder="Name" required />
        <input className="p-3" type="email" placeholder="Email" required />
        <textarea className="p-3" placeholder="Message"></textarea>

        <button className="bg-slate-900 text-white py-3">
          Send Message
        </button>

        {msg && <p className="text-green-600">{msg}</p>}
      </form>
    </section>
  );
}
