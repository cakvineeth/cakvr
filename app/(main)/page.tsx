import HeroSection from "@/components/HeroSection"
import AboutSection from "@/components/AboutSection"
import ServicesSection from "@/components/ServicesSection"
import ComplianceStrip from "@/components/home/ComplianceStrip"
import TeamPreview from "@/components/home/TeamPreview"
import IndustriesSection from "@/components/home/IndustriesSection"
import LatestPosts from "@/components/home/LatestPosts"
import ToolsPromo from "@/components/home/ToolsPromo"
import Testimonials from "@/components/Testimonials"
import { getPublishedBlogs } from "@/lib/blogs"

export default async function Home() {
  const posts = await getPublishedBlogs()
  return (
    <>
      <HeroSection />
      <ComplianceStrip />
      <AboutSection />
      <TeamPreview />
      <ServicesSection />
      <IndustriesSection />
      <Testimonials />
      <LatestPosts posts={(posts ?? []).slice(0, 3)} />
      <ToolsPromo />
    </>
  )
}
