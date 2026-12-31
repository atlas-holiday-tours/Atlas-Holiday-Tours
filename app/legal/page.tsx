import type { Metadata } from "next"
import { Mountain, Building2, Mail, Phone, MapPin, Scale, User } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { pageMetadata } from "@/lib/seo"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Legal Notice",
  description: `Legal notice and company information for ${siteConfig.name}.`,
  path: "/legal/",
})

export default function LegalPage() {
  return (
    <div className="min-h-screen">
      <PageHeader title="Legal Notice" />

      <main className="shell pb-20 lg:pb-28 [&>*]:max-w-4xl">
        <Card className="border-ink/10 py-8 shadow-none">
          <CardHeader className="border-b border-ink/10">
            <CardTitle className="font-serif font-normal text-2xl sm:text-3xl text-ink flex items-center space-x-3">
              <Scale aria-hidden className="h-8 w-8 text-clay" />
              <span>Legal Notice</span>
            </CardTitle>
            <p className="text-stone mt-2">Mentions Légales / Legal Information · Last updated: December 2026</p>
          </CardHeader>
          <CardContent className="max-w-none mt-6 space-y-6">
            <section>
              <h2 className="font-serif text-2xl font-normal text-ink flex items-center space-x-2 mb-3">
                <Building2 aria-hidden className="h-6 w-6 text-clay" />
                <span>1. Company Information</span>
              </h2>
              <div className="bg-sand-light/60 border border-ink/10 rounded-lg p-4 space-y-3">
                <div className="flex items-start space-x-3">
                  <Mountain aria-hidden className="h-5 w-5 text-clay mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-ink">Trading Name:</p>
                    <p className="text-stone-dark">{siteConfig.name}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin aria-hidden className="h-5 w-5 text-clay mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-ink">Location:</p>
                    <p className="text-stone-dark">Imlil Village</p>
                    <p className="text-stone-dark">Atlas Mountains, Al Haouz Province</p>
                    <p className="text-stone-dark">Marrakech-Safi Region, Morocco</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <User aria-hidden className="h-5 w-5 text-clay mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-ink">Activity:</p>
                    <p className="text-stone-dark">Guided treks and tours in Morocco, with {siteConfig.guideName}</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink flex items-center space-x-2 mb-3">
                <Mail aria-hidden className="h-6 w-6 text-clay" />
                <span>2. Contact Information</span>
              </h2>
              <div className="bg-sand-light/60 border border-ink/10 rounded-lg p-4 space-y-3">
                <div className="flex items-start space-x-3">
                  <Phone aria-hidden className="h-5 w-5 text-clay mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-ink">WhatsApp / Phone:</p>
                    <p className="text-stone-dark">{siteConfig.contact.phoneDisplay}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Mail aria-hidden className="h-5 w-5 text-clay mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-ink">Email:</p>
                    <p className="text-stone-dark">{siteConfig.contact.email}</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">3. Website Hosting</h2>
              <p className="text-stone-dark leading-relaxed">
                This website is hosted on GitHub Pages by GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">4. Intellectual Property</h2>
              <p className="text-stone-dark leading-relaxed">
                The text, photographs, logo and design of this website are protected by intellectual property law. They may not be reproduced, distributed or used commercially without the permission of their owner.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">5. Website Content and Accuracy</h2>
              <p className="text-stone-dark leading-relaxed">
                We strive to maintain accurate and up-to-date information on this website regarding our trekking services, prices, and itineraries. However:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-stone-dark mt-3">
                <li>Displayed prices may change, but never for a booking that has already been confirmed.</li>
                <li>Trek itineraries may be modified due to weather conditions, safety concerns, or other factors beyond our control.</li>
                <li>Final booking details and pricing will be confirmed in writing before payment.</li>
                <li>We reserve the right to update website content without prior notice.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">6. External Links and Third-Party Content</h2>
              <p className="text-stone-dark leading-relaxed">
                Our website may contain links to external websites (such as TripAdvisor for reviews, WhatsApp for communication, or social media platforms). {siteConfig.name} is not responsible for the content, privacy practices, or availability of third-party websites. We recommend reviewing the terms and privacy policies of any external sites you visit.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">7. Availability of the Website</h2>
              <p className="text-stone-dark leading-relaxed">
                We do our best to keep this website accurate and available, but we cannot guarantee uninterrupted access or the complete absence of errors. If you notice a mistake, please tell us. Nothing on this page limits any liability that cannot be excluded by law.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">8. Governing Law and Disputes</h2>
              <p className="text-stone-dark leading-relaxed">
                This website and the services offered by {siteConfig.name} are governed by Moroccan law. If you have a concern, please contact us first by WhatsApp or email so we can look for an amicable solution. If none is found, the dispute may be brought before the competent courts. This does not deprive consumers of the mandatory protections or the courts available to them by law.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">9. Accessibility Commitment</h2>
              <p className="text-stone-dark leading-relaxed">
                We are committed to making our website accessible to all users, including those with disabilities. Our site is designed to be responsive and mobile-friendly. If you encounter any accessibility barriers, please contact us so we can assist you.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">10. Updates to Legal Notice</h2>
              <p className="text-stone-dark leading-relaxed">
                We may update this Legal Notice. The date at the top of this page shows when it was last changed.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">11. Contact for Legal Inquiries</h2>
              <p className="text-stone-dark leading-relaxed">
                For any legal questions, concerns, or requests regarding this notice or our business operations, please contact us:
              </p>
              <ul className="list-none space-y-2 text-stone-dark mt-3 bg-sand-light/60 border border-ink/10 rounded-lg p-4">
                <li><strong>{siteConfig.name}</strong></li>
                <li>Imlil Village, Atlas Mountains</li>
                <li>Marrakech-Safi Region, Morocco</li>
                <li><strong>WhatsApp:</strong> {siteConfig.contact.phoneDisplay}</li>
                <li><strong>Email:</strong> {siteConfig.contact.email}</li>
              </ul>
            </section>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
