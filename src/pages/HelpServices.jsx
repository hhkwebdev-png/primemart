export default function HelpServices() {

  const services = [
    {
      title: "Vehicle Buying",
      desc: "Buy Cars, Bikes, Trucks and Luxury vehicles easily from PrimeMart.",
      icon: "🚗",
    },
    {
      title: "Booking System",
      desc: "Book your favorite vehicle online in just one click.",
      icon: "📅",
    },
    {
      title: "Customer Support",
      desc: "24/7 support for customers and showroom owners.",
      icon: "🎧",
    },
    {
      title: "Secure Payments",
      desc: "Fast and secure online payment system.",
      icon: "💳",
    },
    {
      title: "Showroom Services",
      desc: "Showroom owners can manage products and bookings.",
      icon: "🏢",
    },
    {
      title: "Product Management",
      desc: "Admins can add, edit and delete products easily.",
      icon: "📦",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white p-8">

      {/* HEADER */}
      <div className="text-center mb-12">

        <h1 className="text-4xl font-bold text-[#00D1FF] mb-4">
          Help & Services
        </h1>

        <p className="text-gray-400 max-w-2xl mx-auto">
          PrimeMart provides a complete vehicle marketplace system
          with modern booking, showroom and customer management features.
        </p>

      </div>

      {/* SERVICES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {services.map((service, index) => (

          <div
            key={index}
            className="bg-[#111827] p-6 rounded-2xl shadow hover:scale-105 transition duration-300 border border-gray-800"
          >

            <div className="text-5xl mb-4">
              {service.icon}
            </div>

            <h2 className="text-xl text-[#00D1FF] mb-2">
              {service.title}
            </h2>

            <p className="text-gray-400">
              {service.desc}
            </p>

          </div>

        ))}

      </div>

      {/* CONTACT SECTION */}
      <div className="mt-16 bg-[#111827] p-8 rounded-2xl border border-gray-800">

        <h2 className="text-2xl text-[#00D1FF] mb-4">
          Need Help?
        </h2>

        <p className="text-gray-400 mb-4">
          Contact our support team for any issue related to bookings,
          products, payments or showroom management.
        </p>

        <div className="flex flex-col gap-2">

          <p>📧 Email: support@primemart.com</p>
          <p>📞 Phone: +92 300 1234567</p>
          <p>🕒 Support Time: 24/7 Available</p>

        </div>

      </div>

    </div>
  );
}