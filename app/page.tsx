import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ModulesSection } from "@/components/modules-section"
import { MockupSection } from "@/components/mockup-section"
import { IntegrationsSection } from "@/components/integrations-section"
import { BenefitsSection } from "@/components/benefits-section"
import { QuoteForm } from "@/components/quote-form"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="relative z-20">
        <Header />
      </div>
      <main className="relative z-10">
        <HeroSection />
        <ModulesSection />
        <MockupSection />
        <IntegrationsSection />
        <BenefitsSection />
        <QuoteForm />
      </main>
      <Footer />
    </div>
  )
}
