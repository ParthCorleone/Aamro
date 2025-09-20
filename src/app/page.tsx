import Link from "next/link";
export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="flex flex-wrap justify-between items-center px-4 sm:px-8 py-4 sm:py-6 shadow bg-white">
        <h1 className="text-xl sm:text-2xl font-bold text-black">Aamro</h1>
        <nav className="flex flex-wrap gap-2 sm:gap-4 mt-2 sm:mt-0">
          <Link
            href="/"
            className="px-3 sm:px-4 py-2 rounded bg-black border text-white text-sm sm:text-base"
          >
            Services
          </Link>
          <Link
            href="/book-appointment"
            className="px-3 sm:px-4 py-2 rounded bg-white border text-black text-sm sm:text-base"
          >
            Book Appointment
          </Link>
        </nav>
      </header>

      <section className="flex flex-col items-center justify-center bg-black text-white py-24">
        <h2 className="text-5xl font-extrabold mb-4 text-center">Welcome to Luxe Salon</h2>
        <p className="text-xl mb-8 text-center">Where Beauty Meets Excellence</p>
        <Link href="/book-appointment" className="bg-white text-black px-6 py-3 rounded font-medium shadow">Book Your Appointment</Link>
      </section>

      <section id="services" className="py-20 px-4">
        <h3 className="text-4xl font-bold text-center mb-4 text-black">Our Services</h3>
        <p className="text-center text-lg text-gray-700 mb-12">Experience luxury and professionalism with our comprehensive range of beauty and wellness services</p>
        <div className="flex flex-wrap justify-center gap-8">
          <div className="bg-white rounded-lg shadow w-80">
            <div className="h-48 bg-orange-300 flex items-center justify-center text-3xl font-bold text-white">IMG</div>
            <div className="p-6">
              <h4 className="font-bold mb-2 text-black">Manicure & Padicure</h4>
              <p className="text-gray-700 mb-4">Complete nail care including manicures, pedicures, and nail art with premium products.</p>
              <div className="text-sm text-gray-500">30-120 mins</div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow w-80">
            <div className="h-48 bg-orange-300 flex items-center justify-center text-3xl font-bold text-white">IMG</div>
            <div className="p-6">
              <h4 className="font-bold mb-2 text-black">Hair Styling & Cut</h4>
              <p className="text-gray-700 mb-4">Professional haircuts, styling, and coloring services with the latest trends and techniques.</p>
              <div className="text-sm text-gray-500">60-90 mins</div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow w-80">
            <div className="h-48 bg-orange-300 flex items-center justify-center text-3xl font-bold text-white">IMG</div>
            <div className="p-6">
              <h4 className="font-bold mb-2 text-black">Bridal Packages</h4>
              <p className="text-gray-700 mb-4">Complete bridal beauty packages including hair, makeup, and nail services for your special day.</p>
              <div className="text-sm text-gray-500">3-5 hours</div>
            </div>
          </div>
        </div>
        <Link href="/services" className="flex justify-center bg-black text-white items-center px-6 py-3 mt-8 block w-fit rounded font-medium shadow mx-auto"> All our Services</Link>
      </section>
      
      <section className="bg-black text-white py-16 flex flex-col items-center">
        <h3 className="text-4xl font-extrabold mb-4 text-center">Ready to Look and Feel Amazing?</h3>
        <p className="text-lg mb-8 text-center">Book your appointment today and let our expert team take care of you</p>
        <Link href="/book-appointment" className="bg-white text-black px-6 py-3 rounded font-medium shadow">Schedule Now</Link>
      </section>
    </main>
  );
}