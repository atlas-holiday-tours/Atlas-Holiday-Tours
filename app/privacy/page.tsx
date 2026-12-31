import type { Metadata } from "next"
import { Lock, Shield, Eye, Database, Cookie } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { pageMetadata } from "@/lib/seo"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects your personal data.`,
  path: "/privacy/",
})

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <PageHeader title="Privacy Policy" />

      <main className="shell pb-20 lg:pb-28 [&>*]:max-w-4xl">
        <Card className="border-ink/10 py-8 shadow-none">
          <CardHeader className="border-b border-ink/10">
            <CardTitle className="font-serif font-normal text-2xl sm:text-3xl text-ink flex items-center space-x-3">
              <Lock aria-hidden className="h-8 w-8 text-clay" />
              <span>Privacy Policy</span>
            </CardTitle>
            <p className="text-stone mt-2">Last updated: December 2026</p>
          </CardHeader>
          <CardContent className="max-w-none mt-6 space-y-6">
            <section>
              <h2 className="font-serif text-2xl font-normal text-ink flex items-center space-x-2 mb-3">
                <Shield aria-hidden className="h-6 w-6 text-clay" />
                <span>1. Our Commitment to Your Privacy</span>
              </h2>
              <p className="text-stone-dark leading-relaxed">
                At {siteConfig.name}, we are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, and safeguard your data when you use our website and book our trekking services.
              </p>
              <p className="text-stone-dark leading-relaxed mt-3">
                The person responsible for your data is {siteConfig.guideName}, operating as {siteConfig.name} in Imlil, Morocco. We will never sell, rent, or share your personal information with third parties for marketing purposes.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink flex items-center space-x-2 mb-3">
                <Database aria-hidden className="h-6 w-6 text-clay" />
                <span>2. Information We Collect</span>
              </h2>
              <p className="text-stone-dark leading-relaxed mb-3">
                When you book a trek with {siteConfig.name}, we collect the following information to organize and deliver your mountain experience:
              </p>
              
              <h3 className="text-lg font-semibold text-ink mt-4 mb-2">Personal Information</h3>
              <ul className="list-disc pl-6 space-y-2 text-stone-dark">
                <li>Full name</li>
                <li>Contact information (your phone number and WhatsApp profile name, or your email address)</li>
                <li>Preferred trek date and number of participants</li>
                <li>Fitness level assessment</li>
                <li>Dietary restrictions, allergies and special requests (optional)</li>
              </ul>

              <h3 className="text-lg font-semibold text-ink mt-4 mb-2">Automatically Collected Information</h3>
              <ul className="list-disc pl-6 space-y-2 text-stone-dark">
                <li>IP address, browser type and the pages requested, recorded by our hosting provider (GitHub Pages, operated by GitHub, Inc.) in its server logs for security purposes</li>
                <li>We do not use any analytics, advertising or tracking tools on this website</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink flex items-center space-x-2 mb-3">
                <Eye aria-hidden className="h-6 w-6 text-clay" />
                <span>3. How We Use Your Information</span>
              </h2>
              <p className="text-stone-dark leading-relaxed mb-3">
                We use the information we collect exclusively for the following purposes:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-stone-dark">
                <li><strong>Trek Organization:</strong> To plan and coordinate your mountain adventure, including guide assignment, accommodation booking, and meal preparation according to your dietary needs.</li>
                <li><strong>Communication:</strong> To send you booking confirmations, trek details, weather updates, and safety information via WhatsApp or email.</li>
                <li><strong>Safety:</strong> To ensure appropriate trek difficulty matching your fitness level and to prepare for any special requirements.</li>
                <li><strong>Customer Service:</strong> To respond to your inquiries and provide support before, during, and after your trek.</li>
              </ul>
              <p className="text-stone-dark leading-relaxed mt-3">
                We use your data to answer your request and carry out your booking, to meet our legal obligations and, for health-related details such as allergies, with your consent. You choose whether to share those details.
              </p>
              <p className="text-stone-dark leading-relaxed mt-3 font-semibold">
                We will never use your personal information for unsolicited marketing, advertising, or promotional purposes without your explicit consent.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">4. Data Sharing and Third Parties</h2>
              <p className="text-stone-dark leading-relaxed mb-3">
                {siteConfig.name} does not sell, trade, or rent your personal information to third parties. We may share limited information only in the following circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-stone-dark">
                <li><strong>Service Providers:</strong> We work with trusted local partners (mountain guides, guesthouse owners, mule handlers) who receive only the information they need to deliver your trip.</li>
                <li><strong>WhatsApp Communication:</strong> When you contact us via WhatsApp ({siteConfig.contact.phoneDisplay}), your messages are subject to WhatsApp&apos;s own privacy policy.</li>
                <li><strong>Legal Requirements:</strong> We may disclose information if required by Moroccan law or to protect the safety of our clients and staff.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink flex items-center space-x-2 mb-3">
                <Cookie aria-hidden className="h-6 w-6 text-clay" />
                <span>5. Cookies and Tracking Technologies</span>
              </h2>
              <p className="text-stone-dark leading-relaxed mb-3">
                Our website does not use cookies:
              </p>
              
              <h3 className="text-lg font-semibold text-ink mt-4 mb-2">No Cookies</h3>
              <p className="text-stone-dark leading-relaxed">
                This website is made of static pages with no user accounts, so it does not set any cookies and does not need a cookie consent banner. Your booking request is sent through WhatsApp, not stored on this website.
              </p>

              <h3 className="text-lg font-semibold text-ink mt-4 mb-2">No Third-Party Advertising Cookies</h3>
              <p className="text-stone-dark leading-relaxed">
                We do not use cookies from advertising networks or social media platforms to track your browsing behavior across websites.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">6. Data Security</h2>
              <p className="text-stone-dark leading-relaxed">
                We take reasonable care to protect your personal information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-stone-dark mt-3">
                <li>Secure HTTPS protocol for all website communications</li>
                <li>Encrypted WhatsApp messaging for booking communications</li>
                <li>Booking details are not stored on this website</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">7. Data Retention</h2>
              <p className="text-stone-dark leading-relaxed">
                We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-stone-dark mt-3">
                <li>Booking and trek organization data: Retained for the duration of your trek and up to 1 year after completion for customer service purposes.</li>
                <li>Communication records: Retained for up to 2 years for reference and dispute resolution.</li>
                <li>After the retention period, your data is deleted, unless the law requires us to keep it longer.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">8. Your Rights</h2>
              <p className="text-stone-dark leading-relaxed mb-3">
                You have the following rights regarding your personal information:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-stone-dark">
                <li><strong>Right to Access:</strong> Request a copy of the personal data we hold about you.</li>
                <li><strong>Right to Correction:</strong> Request correction of inaccurate or incomplete information.</li>
                <li><strong>Right to Deletion:</strong> Request deletion of your personal data (subject to legal retention requirements).</li>
                <li><strong>Right to Object:</strong> Object to the processing of your data for specific purposes.</li>
                <li><strong>Right to Withdraw Consent:</strong> Withdraw your consent at any time (though this may affect our ability to provide services).</li>
              </ul>
              <p className="text-stone-dark leading-relaxed mt-3">
                To exercise any of these rights, please contact us via WhatsApp at {siteConfig.contact.phoneDisplay} or by email at {siteConfig.contact.email}.
              </p>
              <p className="text-stone-dark leading-relaxed mt-3">
                These rights are provided by Moroccan Law 09-08 on the protection of personal data and, where it applies to you, by the European GDPR, which also gives you the right to restrict processing and to receive your data in a portable format. You may also complain to the Moroccan data protection authority (CNDP, www.cndp.ma) or to the authority of your country.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">9. Children&apos;s Privacy</h2>
              <p className="text-stone-dark leading-relaxed">
                Bookings must be made by an adult. When a family travels with children, we only use the information the parent or guardian gives us to organize the trip. A parent or guardian can ask us to delete it at any time.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">10. International Data Transfers</h2>
              <p className="text-stone-dark leading-relaxed">
                We operate from Morocco, so the information you send us is used there. WhatsApp (Meta) and GitHub, which hosts this website, may also process data in other countries, including the United States. Data protection laws in these countries may differ from those in yours.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">11. Changes to This Privacy Policy</h2>
              <p className="text-stone-dark leading-relaxed">
                We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any material changes by updating the &ldquo;Last updated&rdquo; date at the top of this page.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-normal text-ink mb-3">12. Contact Us</h2>
              <p className="text-stone-dark leading-relaxed">
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
              </p>
              <ul className="list-none space-y-2 text-stone-dark mt-3">
                <li><strong>WhatsApp:</strong> {siteConfig.contact.phoneDisplay}</li>
                <li><strong>Location:</strong> Imlil, Atlas Mountains, Morocco</li>
                <li><strong>Email:</strong> {siteConfig.contact.email}</li>
              </ul>
            </section>

            <div className="bg-clay-light border-l-4 border-clay p-4 mt-8">
              <p className="text-ink font-semibold">
                By using our website and services, you acknowledge that you have read and understood this Privacy Policy.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
