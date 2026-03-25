import { Metadata } from "next"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { ContactHero } from "./contact-hero"
import { ContactForm } from "./contact-form"

export const metadata: Metadata = {
  title: "İletişim | Erkan Demirel",
  description: "Erkan Demirel ile iletişime geçin. Eğitim, danışmanlık ve koçluk hizmetleri için bizimle bağlantı kurun.",
}

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <ContactHero />
        <ContactForm />
      </main>
      <SiteFooter />
    </>
  )
}
