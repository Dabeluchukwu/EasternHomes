
import Link from "next/link";
import { FiPhone, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Year from "./Year";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-2xl font-bold mb-4">
            Eastern<span className="text-brand-gold">Homes</span>
          </h3>
          <p className="text-gray-300">
            Your trusted partner for premium real estate in Nigeria.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-brand-gold">Quick Links</h4>
         <ul className="space-y-2 text-gray-300">
  <li><Link href="/" className="hover:text-brand-gold transition">Home</Link></li>
  <li><Link href="/about" className="hover:text-brand-gold transition">About</Link></li>
  <li><Link href="/properties" className="hover:text-brand-gold transition">Properties</Link></li>
  <li><Link href="/contact" className="hover:text-brand-gold transition">Contact</Link></li>
</ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-brand-gold">Contact Us</h4>
          <p className="flex items-center gap-2 text-gray-300 mb-2">
            <FiPhone /> 0907 481 5410
          </p>
          <p className="flex items-center gap-2 text-gray-300 mb-2">
            <FaWhatsapp /> 0907 481 5410
          </p>
          <p className="flex items-center gap-2 text-gray-300">
            <FiMail /> info@easternhomes.com
          </p>
        </div>
      </div>
      <div className="border-t border-white/20 py-4 text-center text-gray-400 text-sm">
        © <Year /> Eastern Homes. All rights reserved.
      </div>
    </footer>
  );
}