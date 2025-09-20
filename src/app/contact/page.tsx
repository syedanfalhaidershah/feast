export default function ContactPage() {
  return (
    <section className="max-w-lg mx-auto space-y-6">
      <h2 className="text-3xl font-bold text-yellow-400">Contact Us</h2>
      <p className="text-gray-300">We’d love to hear from you. Book your royal experience today!</p>

      <form className="space-y-4 bg-blue-950 p-6 rounded-xl shadow-lg">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-yellow-400 bg-transparent p-2 rounded text-white"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border border-yellow-400 bg-transparent p-2 rounded text-white"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border border-yellow-400 bg-transparent p-2 rounded text-white"
        />
        <button
          type="submit"
          className="w-full bg-yellow-400 text-black font-bold p-2 rounded hover:bg-yellow-500"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
