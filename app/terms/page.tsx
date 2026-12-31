import type { Metadata } from "next"
import { Shield, AlertTriangle, Calendar, FileText } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { pageMetadata } from "@/lib/seo"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatPrice, siteConfig } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description: `Booking, payment, cancellation and safety terms for ${siteConfig.name} tours.`,
  path: "/terms/",
})

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      <PageHeader title="Terms of Service" />

      <main className="shell pb-20 lg:pb-28 [&>*]:max-w-4xl">
        <Card className="border-ink/10 py-8 shadow-none">
          <CardHeader className="border-b border-ink/10">
            <CardTitle className="font-serif font-normal text-2xl sm:text-3xl text-ink flex items-center space-x-3">
              <FileText aria-hidden className="h-8 w-8 text-clay" />
              <span>Terms and Conditions</span>
            </CardTitle>
            <p className="text-stone mt-2">Last updated: December 2026</p>
          </CardHeader>
          <CardContent className="max-w-none mt-6 space-y-6">
            <section>
              <h2 className="font-serif text-2xl font-normal text-ink flex items-center space-x-2 mb-3">
                <Shield aria-hidden className="h-6 w-6 text-clay" />
                <span>1. Acceptance of Terms</span>
              </h2>
              <p className="text-stone-dark leading-relaxed">
                By booking a trek or adventure with {siteConfig.name}, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. These terms apply to all services offered, including mountain trekking, hiking, biking tours, and desert expeditions in Morocco.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink flex items-center space-x-2 mb-3">
                <AlertTriangle aria-hidden className="h-6 w-6 text-clay" />
                <span>2. Health and Safety Requirements</span>
              </h2>
              <p className="text-stone-dark leading-relaxed mb-3">
                Mountain trekking is a physically demanding activity. By booking with us, you confirm that:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-stone-dark">
                <li>You are in good physical health and fitness appropriate for the chosen activity level (beginner, intermediate, or advanced).</li>
                <li>You do not have any medical conditions that could be aggravated by high-altitude trekking or strenuous physical activity.</li>
                <li>You will inform the guide immediately if you experience any health issues during the trek.</li>
                <li>You will follow all safety instructions provided by your guide.</li>
                <li>You understand that altitude sickness is a risk above 2,500 meters and that proper acclimatization is essential.</li>
              </ul>
              <p className="text-stone-dark leading-relaxed mt-3">
                Clients with pre-existing medical conditions must consult their doctor before booking and inform {siteConfig.name} of any relevant health information.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink flex items-center space-x-2 mb-3">
                <Calendar aria-hidden className="h-6 w-6 text-clay" />
                <span>3. Booking and Payment</span>
              </h2>
              <p className="text-stone-dark leading-relaxed mb-3">
                All bookings are confirmed upon receipt of payment. Payment methods and terms will be communicated during the booking process via WhatsApp or email.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-stone-dark">
                <li>Prices are displayed per person and vary based on group size.</li>
                <li>Solo travelers are subject to a supplement of {formatPrice(siteConfig.pricing.soloSupplement)} (applicable only to tours with group pricing, unless the tour page shows its own solo price).</li>
                <li>Final pricing confirmation will be provided before payment.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">4. Cancellation and Refund Policy</h2>
              <p className="text-stone-dark leading-relaxed mb-3">
                We understand that plans can change. Our cancellation policy is as follows:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-stone-dark">
                <li><strong>More than 14 days before departure:</strong> Full refund minus 10% administrative fee.</li>
                <li><strong>7-14 days before departure:</strong> 50% refund.</li>
                <li><strong>Less than 7 days before departure:</strong> No refund.</li>
              </ul>
              <p className="text-stone-dark leading-relaxed mt-3 font-semibold">
                Force Majeure: In the event of extreme weather conditions, natural disasters, or other circumstances beyond our control that make the trek unsafe, {siteConfig.name} reserves the right to cancel or modify the itinerary. In such cases, we will offer a full refund or the option to reschedule at no additional cost.
              </p>
              <p className="text-stone-dark leading-relaxed mt-3">
                If we have to cancel your trip for any other reason that is not your fault, you will also receive a full refund.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">5. Risks and Liability</h2>
              <p className="text-stone-dark leading-relaxed mb-3">
                Mountain activities involve inherent risks, such as changing weather, altitude and uneven terrain, that cannot be removed entirely. {siteConfig.name} takes reasonable care to organize and guide each trip safely.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-stone-dark">
                <li>{siteConfig.name} is responsible for the services it provides, as set out by law. Nothing in these terms excludes or limits liability for death or injury caused by our fault, or any other liability that cannot be excluded by law.</li>
                <li>We are not responsible for damage caused by your own fault, by a third party unconnected with the trip, or by force majeure.</li>
                <li>You are responsible for looking after your personal belongings during the trip.</li>
                <li>The guide may change the route or turn back for safety reasons. Please follow these decisions.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">6. Travel Insurance</h2>
              <p className="text-stone-dark leading-relaxed">
                We strongly recommend that all participants obtain comprehensive travel insurance that covers:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-stone-dark mt-3">
                <li>High-altitude trekking (up to 4,167m for Mount Toubkal)</li>
                <li>Medical expenses and emergency evacuation</li>
                <li>Trip cancellation and interruption</li>
                <li>Personal liability</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">7. Conduct and Behavior</h2>
              <p className="text-stone-dark leading-relaxed">
                All participants are expected to behave respectfully towards guides, fellow trekkers, local communities, and the natural environment. {siteConfig.name} reserves the right to remove any participant whose behavior is deemed dangerous, disruptive, or disrespectful, without refund.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">8. Environmental Responsibility</h2>
              <p className="text-stone-dark leading-relaxed">
                We are committed to sustainable tourism. All participants must follow Leave No Trace principles, respect local wildlife, and minimize their environmental impact.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">9. Changes to Terms</h2>
              <p className="text-stone-dark leading-relaxed">
                We may update these Terms of Service. The version that applies to your trip is the one published on the day you book.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">10. Governing Law and Consumer Rights</h2>
              <p className="text-stone-dark leading-relaxed">
                These terms are governed by Moroccan law. They do not deprive consumers of any mandatory rights they have by law, including the right to bring a dispute before the competent courts.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">11. Contact</h2>
              <p className="text-stone-dark leading-relaxed">
                If you have any questions regarding these Terms of Service, please contact us via WhatsApp at {siteConfig.contact.phoneDisplay} or by email at {siteConfig.contact.email}.
              </p>
            </section>

            <div className="bg-clay-light border-l-4 border-clay p-4 mt-8">
              <p className="text-ink font-semibold">
                By proceeding with your booking, you confirm that you have read and accept these Terms of Service in full.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
