import Image from "next/image";

export default function HomePage() {
  return (
    <section className="space-y-10">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-extrabold text-yellow-400">Welcome to Royal Feast</h2>
        <p className="text-lg text-gray-300">
          Experience the finest dining with our royal-themed dishes.
        </p>
      </div>

      {/* Hero Image */}
      <div className="flex justify-center">
        <Image
          src="/anfal.jpg"
          alt="Royal Dish"
          width={750}
          height={400}
          className="rounded-2xl shadow-xl border-4 border-yellow-400"
          priority
        />
      </div>

      {/* Two-column layout */}
      <div className="grid md:grid-cols-2 gap-8 mt-8">
        <div className="bg-blue-950 p-6 rounded-xl shadow-lg">
          <h3 className="text-2xl font-semibold text-yellow-400">Fine Dining</h3>
          <p className="text-gray-300 mt-2">
            Enjoy meals crafted with royal recipes and modern techniques.
          </p>
        </div>
        <div className="bg-blue-950 p-6 rounded-xl shadow-lg">
          <h3 className="text-2xl font-semibold text-yellow-400">Royal Ambience</h3>
          <p className="text-gray-300 mt-2">
            Dine in a majestic atmosphere with luxury interiors.
          </p>
        </div>
      </div>
    </section>
  );
}
