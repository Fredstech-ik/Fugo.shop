import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaFire,
  FaMoneyBillWave,
  FaCalendarAlt,
  FaPiggyBank,
} from "react-icons/fa";

export default function Deals() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="py-16 px-4 container mx-auto">
      {/* Grid for heading + cards */}
      <div className="grid gap-8 md:grid-cols-4 items-start">
        {/* Section Intro */}
        <div className="bg-transparent p-6 rounded" data-aos="fade-right">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2">
            Hot <FaFire className="text-red-500" /> deals
          </h2>
          <p className="text-gray-500 mt-2 text-base md:text-lg">
            Online shopping for retail sales direct to consumers
          </p>
        </div>

        {/* Card 1 */}
        <div
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
          data-aos="fade-up"
        >
          <FaMoneyBillWave className="text-3xl text-[#254d4d] mb-3" />
          <h4 className="font-semibold text-lg text-gray-800">1.5% Cashback</h4>
          <p className="text-gray-500 mt-2 text-sm">
            Earn a 5% cashback reward on every furniture purchase you make!
          </p>
        </div>

        {/* Card 2 */}
        <div
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <FaCalendarAlt className="text-3xl text-[#254d4d] mb-3" />
          <h4 className="font-semibold text-lg text-gray-800">30 Day Terms</h4>
          <p className="text-gray-500 mt-2 text-sm">
            Take advantage of our 30-day payment terms, completely
            interest-free!
          </p>
        </div>

        {/* Card 3 */}
        <div
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <FaPiggyBank className="text-3xl text-[#254d4d] mb-3" />
          <h4 className="font-semibold text-lg text-gray-800">Save Money</h4>
          <p className="text-gray-500 mt-2 text-sm">
            Discover best prices and save big money on top-quality furniture!
          </p>
        </div>
      </div>
    </section>
  );
}
