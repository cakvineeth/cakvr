"use client"

import Link from "next/link"
import { Phone, Mail, MapPin, Linkedin, Instagram, ArrowRight, ExternalLink } from "lucide-react"
import Logo from "./Logo"

const Footer = () => {
  return (
    <footer className="bg-ca-darkBlue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="mb-6">
              <Logo variant="light" size="medium" />
            </div>
            <p className="text-gray-300 mb-6">
              K Vineeth Reddy & Co LLP is a firm of Chartered Accountants in Bengaluru providing audit, taxation,
              accounting, compliance and advisory services to businesses and individuals.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/kvineethreddyandco/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-ca-orange transition-all duration-300 hover:-translate-y-1 hover:scale-110 inline-block"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://in.linkedin.com/company/k-vineeth-reddy-co"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-ca-orange transition-all duration-300 hover:-translate-y-1 hover:scale-110 inline-block"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="group text-gray-300 hover:text-white flex items-center transition-all duration-300 hover:translate-x-1">
                  <ArrowRight className="h-4 w-4 mr-2 transition-colors duration-300 group-hover:text-ca-orange" /> Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="group text-gray-300 hover:text-white flex items-center transition-all duration-300 hover:translate-x-1">
                  <ArrowRight className="h-4 w-4 mr-2 transition-colors duration-300 group-hover:text-ca-orange" /> About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="group text-gray-300 hover:text-white flex items-center transition-all duration-300 hover:translate-x-1">
                  <ArrowRight className="h-4 w-4 mr-2 transition-colors duration-300 group-hover:text-ca-orange" /> Services
                </Link>
              </li>
              <li>
                <Link href="/knowledge" className="group text-gray-300 hover:text-white flex items-center transition-all duration-300 hover:translate-x-1">
                  <ArrowRight className="h-4 w-4 mr-2 transition-colors duration-300 group-hover:text-ca-orange" /> Knowledge Center
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="group text-gray-300 hover:text-white flex items-center transition-all duration-300 hover:translate-x-1">
                  <ArrowRight className="h-4 w-4 mr-2 transition-colors duration-300 group-hover:text-ca-orange" /> Blogs
                </Link>
              </li>
              <li>
                <Link href="/career" className="group text-gray-300 hover:text-white flex items-center transition-all duration-300 hover:translate-x-1">
                  <ArrowRight className="h-4 w-4 mr-2 transition-colors duration-300 group-hover:text-ca-orange" /> Career
                </Link>
              </li>
              <li>
                <Link href="/contact" className="group text-gray-300 hover:text-white flex items-center transition-all duration-300 hover:translate-x-1">
                  <ArrowRight className="h-4 w-4 mr-2 transition-colors duration-300 group-hover:text-ca-orange" /> Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services/accounting" className="group text-gray-300 hover:text-white flex items-center transition-all duration-300 hover:translate-x-1">
                  <ArrowRight className="h-4 w-4 mr-2 transition-colors duration-300 group-hover:text-ca-orange" /> Accounting & Bookkeeping
                </Link>
              </li>
              <li>
                <Link href="/services/audit" className="group text-gray-300 hover:text-white flex items-center transition-all duration-300 hover:translate-x-1">
                  <ArrowRight className="h-4 w-4 mr-2 transition-colors duration-300 group-hover:text-ca-orange" /> Audit & Assurance
                </Link>
              </li>
              <li>
                <Link href="/services/taxation" className="group text-gray-300 hover:text-white flex items-center transition-all duration-300 hover:translate-x-1">
                  <ArrowRight className="h-4 w-4 mr-2 transition-colors duration-300 group-hover:text-ca-orange" /> Taxation Services
                </Link>
              </li>
              <li>
                <Link href="/services/business-consultancy" className="group text-gray-300 hover:text-white flex items-center transition-all duration-300 hover:translate-x-1">
                  <ArrowRight className="h-4 w-4 mr-2 transition-colors duration-300 group-hover:text-ca-orange" /> Business Consultancy
                </Link>
              </li>
              <li>
                <Link href="/services/business-incorporation" className="group text-gray-300 hover:text-white flex items-center transition-all duration-300 hover:translate-x-1">
                  <ArrowRight className="h-4 w-4 mr-2 transition-colors duration-300 group-hover:text-ca-orange" /> Business Incorporation
                </Link>
              </li>
              <li>
                <Link href="/services/secretarial-works" className="group text-gray-300 hover:text-white flex items-center transition-all duration-300 hover:translate-x-1">
                  <ArrowRight className="h-4 w-4 mr-2 transition-colors duration-300 group-hover:text-ca-orange" /> Secretarial Works
                </Link>
              </li>
              <li>
                <Link href="/services/virtual-cfo" className="group text-gray-300 hover:text-white flex items-center transition-all duration-300 hover:translate-x-1">
                  <ArrowRight className="h-4 w-4 mr-2 transition-colors duration-300 group-hover:text-ca-orange" /> Virtual CFO
                </Link>
              </li>
              <li>
                <Link href="/services/business-valuation" className="group text-gray-300 hover:text-white flex items-center transition-all duration-300 hover:translate-x-1">
                  <ArrowRight className="h-4 w-4 mr-2 transition-colors duration-300 group-hover:text-ca-orange" /> Business Valuation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 mt-1 text-ca-orange" />
                <span className="text-gray-300">
                  3RD FLOOR, ASK TOWERS, NO 74/3, ITPL Main Rd, above EMPIRE HOTEL, Lakshminarayana Pura, Munnekollal,
                  Bengaluru, Karnataka 560037
                </span>
              </li>
              <li className="flex flex-col space-y-2">
                <div className="flex items-center">
                  <Phone className="h-5 w-5 mr-3 text-ca-orange" />
                  <a href="tel:+918884449446" className="text-gray-300 hover:text-white transition-colors">
                    +91 88844 49446
                  </a>
                </div>
                <div className="flex items-center ml-8">
                  <a href="tel:+917026278880" className="text-gray-300 hover:text-white transition-colors">
                    +91 70262 78880
                  </a>
                </div>
              </li>
              <li className="flex flex-col space-y-2">
                <div className="flex items-center">
                  <Mail className="h-5 w-5 mr-3 text-ca-orange" />
                  <a href="mailto:office@cakvr.com" className="text-gray-300 hover:text-white transition-colors">
                    office@cakvr.com
                  </a>
                </div>
                <div className="flex items-center ml-8">
                  <a href="mailto:cavineeth@cakvr.com" className="text-gray-300 hover:text-white transition-colors">
                    cavineeth@cakvr.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} K Vineeth Reddy & Co LLP - Chartered Accountants. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <ul className="flex space-x-6 text-sm text-gray-400">
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-white transition-colors">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Miolo.in Attribution */}
        <div className="border-t border-gray-800 mt-6 pt-6 text-center">
          <a
            href="https://miolo.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center group"
          >
            <span className="text-gray-500 text-xs group-hover:text-ca-orange transition-colors duration-300">
              Designed & Developed by
            </span>
            <span className="ml-1.5 text-gray-400 font-semibold text-xs group-hover:text-white transition-colors duration-300">
              miolo.in
            </span>
            <ExternalLink className="h-3 w-3 ml-1 text-gray-500 group-hover:text-ca-orange transition-colors duration-300" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
