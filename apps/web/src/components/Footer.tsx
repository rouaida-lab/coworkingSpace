import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faTwitter,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 pt-20 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-10">

          {/* Logo + Description + Réseaux sociaux */}
          <div className="md:col-span-2">
            <img src="/images/logo-white.png" alt="Varspace" className="h-12 mb-6" />
            <p className="text-sm leading-relaxed max-w-xs">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Modern coworking spaces designed for creativity and productivity.
            </p>

         {/* Icônes réseaux sociaux – taille parfaite */}
<div className="flex gap-5 mt-8">
  <a
    href="https://facebook.com"
    target="_blank"
    rel="noopener noreferrer"
    className="group flex items-center justify-center size-4 bg-gray-800 
               hover:bg-primary hover:text-white transition-all duration-300"
    aria-label="Facebook"
  >
    <FontAwesomeIcon 
      icon={faFacebookF} 
      className="text-sm group-hover:scale-110 transition-transform" 
    />
  </a>

  <a
    href="https://twitter.com"
    target="_blank"
    rel="noopener noreferrer"
    className="group flex items-center justify-center size-4 bg-gray-800/50 
               hover:bg-primary hover:text-white transition-all duration-300"
    aria-label="Twitter"
  >
    <FontAwesomeIcon 
      icon={faTwitter} 
      className="text-xl group-hover:scale-110 transition-transform" 
    />
  </a>

  <a
    href="https://linkedin.com"
    target="_blank"
    rel="noopener noreferrer"
    className="group flex items-center justify-center size-4 bg-gray-800 
               hover:bg-primary hover:text-white transition-all duration-300"
    aria-label="LinkedIn"
  >
    <FontAwesomeIcon 
      icon={faLinkedinIn} 
      className="text-xl group-hover:scale-110 transition-transform" 
    />
  </a>
</div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-6 text-lg">Contact</h4>
            <ul className="space-y-3 text-base">
              <li>+1 (234) 567 890</li>
              <li>hello@varspace.com</li>
              <li>323 Valley Lane, Austin, TX</li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-bold text-white mb-6 text-lg">Explore</h4>
            <ul className="space-y-3 text-base">
              <li><Link href="/" className="hover:text-primary transition">Home</Link></li>
              <li><Link href="/spaces" className="hover:text-primary transition">Spaces</Link></li>
              <li><Link href="/pricing" className="hover:text-primary transition">Pricing</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-white mb-6 text-lg">Support</h4>
            <ul className="space-y-3 text-base">
              <li><Link href="#" className="hover:text-primary transition">Help Center</Link></li>
              <li><Link href="#" className="hover:text-primary transition">FAQs</Link></li>
              <li><Link href="#" className="hover:text-primary transition">Contact Us</Link></li>
            </ul>
          </div>

        </div>

        <hr className="my-12 border-gray-700" />

        <div className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Varspace. All rights reserved.
        </div>
      </div>
    </footer>
  );
}