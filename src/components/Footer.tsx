import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";
import { ENGINEERING_VIEW_URL, SIGNAL_APP_URL } from "@/lib/links";

const appLinks = [
  { href: SIGNAL_APP_URL, label: "SIGNAL app" },
  { href: ENGINEERING_VIEW_URL, label: "Engineering view" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-navy-950">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-electric flex items-center justify-center text-white font-bold text-sm">
                V
              </div>
              <span className="text-white font-semibold text-lg tracking-tight">
                Veynqor
              </span>
            </Link>
            <p className="text-sm text-gray-500 mb-4">
              Fleet intelligence infrastructure for commercial EV operators.
            </p>
            <img
              src="/images/nvidia/nvidia-inception-program-badge.svg"
              alt="NVIDIA Inception Program member"
              width={500}
              height={216}
              className="h-12 w-auto mb-5"
            />
            <SocialLinks />
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Products</h4>
            <div className="flex flex-col gap-2">
              <Link href="/products/v-drive" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                V-DRIVE
              </Link>
              <Link href="/products/signal" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                SIGNAL
              </Link>
              <Link href="/products/v-shadow" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                V-SHADOW
              </Link>
              <Link href="/products/signal/demo" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                Live Demo
              </Link>
              <Link href="/products" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                Overview
              </Link>
              {appLinks.map((app) => (
                <a
                  key={app.href}
                  href={app.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-300 transition-colors"
                >
                  {app.label}
                  <svg className="w-3 h-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9m8 0v8" />
                  </svg>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Company</h4>
            <div className="flex flex-col gap-2">
              <Link href="/use-cases" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                Use Cases
              </Link>
              <Link href="/partners" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                Partners
              </Link>
              <Link href="/roadmap" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                Roadmap
              </Link>
              <Link href="/team" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                Team
              </Link>
              <Link href="/news" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                Newsroom
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Get Started</h4>
            <div className="flex flex-col gap-2">
              <Link href="/contact" className="text-sm text-electric hover:text-white transition-colors">
                Book a Fleet Assessment
              </Link>
              <Link href="/contact" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                Request a Demo
              </Link>
              <Link href="/contact" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                Contact
              </Link>
              <Link href="/privacy" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} Veynqor, Inc. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            A California C Corporation
          </p>
        </div>
        <p className="text-xs text-gray-600 mt-4 text-center md:text-left">
          &copy; {new Date().getFullYear()} NVIDIA, the NVIDIA logo, DGX, Isaac, Jetson, and TensorRT are
          trademarks and/or registered trademarks of NVIDIA Corporation in the U.S. and other countries.
        </p>
      </div>
    </footer>
  );
}
