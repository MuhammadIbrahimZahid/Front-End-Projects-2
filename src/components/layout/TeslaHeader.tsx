import Link from "next/link";
import { FiHelpCircle, FiGlobe, FiUser } from "react-icons/fi";

export default function TeslaHeader() {
  const navLinks = ["Vehicles", "Energy", "Charging", "Discover", "Shop"];
  const iconStyle = "w-5 h-5 stroke-[1.5] text-current";

  return (
    <header className="bg-white">
      <div className="grid grid-cols-3 items-center px-10 py-4">
        {/* Left Region - Tesla Logo */}
        <div className="flex justify-start">
          <svg
            className="w-24 h-6"
            viewBox="0 0 342 35"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 .1a9.7 9.7 0 0 0 7 7h11l.5.1v27.6h6.8V7.3L26 7h11a9.8 9.8 0 0 0 7-7H0zm238.6 0h-6.8v34.8H238.6V0zm-52.3 6.8c3.6-1 6.6-3.8 7.4-6.9l-38.1.1v20.6h31.1v7.2h-24.4a13.6 13.6 0 0 0-8.7 7h39.9v-21h-31.2v-7zm116.2 28h6.7v-14h24.6v14h6.7v-21h-38zM85.3 7h26a9.6 9.6 0 0 0 7.1-7H78.3a9.6 9.6 0 0 0 7 7zm0 13.8h26a9.6 9.6 0 0 0 7.1-7H78.3a9.6 9.6 0 0 0 7 7zm0 14.1h26a9.6 9.6 0 0 0 7.1-7H78.3a9.6 9.6 0 0 0 7 7zM308.5 7h26a9.6 9.6 0 0 0 7-7h-40a9.6 9.6 0 0 0 7 7z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Center Region - Navigation */}
        <nav className="flex items-center justify-center gap-8">
          {navLinks.map((label) => (
            <Link
              href="/Tesla"
              key={label}
              className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Right Region - Icons */}
        <div className="flex items-center justify-end gap-3">
          <button
            className="w-6 h-6 flex items-center justify-center"
            aria-label="Support"
          >
            <FiHelpCircle className={iconStyle} />
          </button>
          <button
            className="w-6 h-6 flex items-center justify-center"
            aria-label="Language"
          >
            <FiGlobe className={iconStyle} />
          </button>
          <button
            className="w-6 h-6 flex items-center justify-center"
            aria-label="Account"
          >
            <FiUser className={iconStyle} />
          </button>
        </div>
      </div>
    </header>
  );
}
