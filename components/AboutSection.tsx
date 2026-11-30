"use client"

import Image from "next/image"
import { Building2, Award, Users, CheckCircle } from "lucide-react"
import Reveal from "@/components/motion/Reveal"
import CountUp from "@/components/motion/CountUp"

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-24 xl:py-32 bg-white relative overflow-hidden">
      {/* Enhanced decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-ca-lightGray/50 rounded-bl-[200px] -z-10"></div>
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-ca-lightGray/50 rounded-tr-[120px] -z-10"></div>
      <div className="absolute top-1/4 left-10 w-32 h-32 rounded-full bg-ca-purple/10 -z-10"></div>
      <div className="absolute bottom-1/4 right-10 w-40 h-40 rounded-full bg-ca-orange/10 -z-10"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-ca-lightGray/20 blur-3xl -z-10"></div>

      <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 xl:px-8">
        {/* Enhanced section header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-14 xl:mb-20">
          <div className="inline-flex items-center px-5 py-2 bg-ca-purple/10 rounded-full text-ca-purple text-sm font-semibold mb-6">
            <span className="mr-2">✦</span>
            OUR STORY
            <span className="ml-2">✦</span>
          </div>
          <h2 className="text-[clamp(2.25rem,4vw,4.5rem)] font-bold text-gray-900 mb-6 xl:mb-8 tracking-tight leading-tight">
            A partner-led firm of <span className="text-ca-purple">Chartered Accountants</span>
          </h2>
          <p className="text-lg xl:text-xl text-gray-600 max-w-2xl mx-auto">
            Audit, taxation, compliance and advisory for businesses and individuals across India, from Bengaluru, since 2020
          </p>
        </Reveal>

        {/* IMPROVED: Adjusted grid to give more space to the image section */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 xl:gap-20 items-center">
          {/* IMPROVED: Left column - Larger image that takes 7 of 12 columns */}
          <Reveal className="group relative order-2 xl:order-1 xl:col-span-7">
            {/* IMPROVED: Taller image container */}
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <div className="aspect-[40/40] full relative">
                <Image
                  src="https://images.pexels.com/photos/5922204/pexels-photo-5922204.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt="Financial advisory meeting"
                  fill
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ca-darkBlue/70 to-transparent"></div>

                {/* Enhanced overlay text */}
                <div className="absolute bottom-0 left-0 p-8 text-white">
                  <p className="text-2xl font-bold drop-shadow-md mb-1">K Vineeth Reddy & Co LLP</p>
                  <p className="text-base opacity-90">Chartered Accountants, Bengaluru</p>
                </div>
              </div>
            </div>

            {/* Enhanced decorative elements */}
            <div className="absolute -bottom-8 -right-8 w-2/3 h-2/3 bg-gradient-to-br from-ca-purple to-ca-darkBlue rounded-3xl -z-10 opacity-90"></div>
            <div className="absolute -top-8 -left-8 w-32 h-32 border-4 border-ca-orange/30 rounded-2xl -z-10 animate-float"></div>
          </Reveal>

          {/* IMPROVED: Right column - Content now takes 5 of 12 columns for better balance */}
          <Reveal delay={150} className="order-1 xl:order-2 xl:col-span-5">
            <h3 className="text-2xl font-bold text-ca-darkBlue mb-6">Who we are</h3>

            <p className="text-gray-700 mb-6 text-lg leading-relaxed">
              K Vineeth Reddy & Co LLP is a firm of Chartered Accountants headquartered in Bengaluru, established in
              2020. We work with companies, LLPs, partnerships and individuals in manufacturing, real estate, IT,
              healthcare, retail and professional services.
            </p>

            {/* Service highlights with check marks */}
            <div className="bg-gray-50 rounded-xl p-6 mb-6 border border-gray-100">
              <h4 className="font-semibold text-lg text-ca-darkBlue mb-4">What we do</h4>
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-ca-purple mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-black">Audit & Assurance</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-ca-purple mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-black">Direct & Indirect Taxation</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-ca-purple mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-black"> Business Advisory & Strategic Consulting</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-ca-purple mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-black">Compliance Management</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-ca-purple mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-black">M&A Advisory & Due Diligence</span>
                </div>
              </div>
            </div>

            <p className="text-gray-700 mb-8 text-lg leading-relaxed">
              Every engagement is led by a partner, and we follow the ethical and professional standards of the
              Institute of Chartered Accountants of India.
            </p>

            {/* Enhanced key stats with icons - Adjusted to fit in smaller space */}
            <div className="grid grid-cols-3 gap-4">
              <div className="card-lift group bg-white rounded-xl p-4 shadow-lg border border-gray-100 hover:bg-ca-purple/5">
                <div className="w-12 h-12 bg-ca-purple/15 rounded-xl flex items-center justify-center mb-3 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <Building2 className="h-6 w-6 text-ca-purple" />
                </div>
                <CountUp to={1000} suffix="+" className="block text-3xl font-bold text-ca-purple" />
                <p className="text-sm text-gray-600 font-medium">Clients</p>
              </div>

              <div className="card-lift group bg-white rounded-xl p-4 shadow-lg border border-gray-100 hover:bg-ca-purple/5">
                <div className="w-12 h-12 bg-ca-purple/15 rounded-xl flex items-center justify-center mb-3 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <Award className="h-6 w-6 text-ca-purple" />
                </div>
                <CountUp to={6} suffix="+" className="block text-3xl font-bold text-ca-purple" />
                <p className="text-sm text-gray-600 font-medium">Years Experience</p>
              </div>

              <div className="card-lift group bg-white rounded-xl p-4 shadow-lg border border-gray-100 hover:bg-ca-purple/5">
                <div className="w-12 h-12 bg-ca-purple/15 rounded-xl flex items-center justify-center mb-3 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <Users className="h-6 w-6 text-ca-purple" />
                </div>
                <CountUp to={10} suffix="+" className="block text-3xl font-bold text-ca-purple" />
                <p className="text-sm text-gray-600 font-medium">Team Members</p>
              </div>
            </div>

            {/* Added CTA button */}
            <div className="mt-8">
              <a
                href="#services"
                className="btn-shine group/cta inline-flex items-center px-6 py-3 bg-ca-purple text-white rounded-xl font-medium transition-all duration-300 hover:bg-ca-darkBlue shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Explore Our Services
                <svg
                  className="ml-2 w-5 h-5 transition-transform duration-300 group-hover/cta:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
