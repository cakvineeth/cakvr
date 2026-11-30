import type { Metadata } from "next"
import LegalPage from "@/components/legal/LegalPage"

export const metadata: Metadata = {
  title: "Privacy Policy | K Vineeth Reddy & Co LLP",
  description: "How K Vineeth Reddy & Co LLP handles information shared through cakvr.com.",
}

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="30 November 2026">
      <p>
        This policy explains what information K Vineeth Reddy &amp; Co LLP (&quot;we&quot;, &quot;us&quot;) collects
        through cakvr.com and how we use it.
      </p>

      <h2>Information you give us</h2>
      <p>
        When you send a message through our contact form, we receive your name, email address, optional phone number,
        the service you selected and your message. The form sends this to us by email. We use it only to reply to your
        enquiry, and we do not sell it or share it for marketing.
      </p>
      <p>
        Your message is delivered through Resend, an email delivery provider, which processes it on our behalf. Once it
        reaches us, it is kept in our email for as long as needed to respond and to meet our professional record-keeping
        obligations.
      </p>

      <h2>Information stored in your browser</h2>
      <p>
        When you accept the ICAI disclaimer, your browser&apos;s local storage remembers that choice so the disclaimer
        is not shown on every visit. This stays on your device and is not sent to us. We do not use advertising or
        third-party tracking cookies.
      </p>

      <h2>Server logs</h2>
      <p>
        Like most websites, our hosting provider automatically records technical information such as IP address,
        browser type and the pages requested. This is used to keep the site secure and working, for example to limit
        form spam.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>You can ask us to tell you what personal information we hold about you from the contact form.</li>
        <li>You can ask us to correct or delete it, subject to our legal and professional obligations.</li>
        <li>You can clear the disclaimer setting at any time by clearing your browser&apos;s site data.</li>
      </ul>

      <h2>Contact</h2>
      <p>
        For any privacy question or request, email <a href="mailto:cavineeth@cakvr.com">cavineeth@cakvr.com</a> or
        write to us at 3rd Floor, ASK Towers, No 74/3, ITPL Main Road, Munnekollal, Bengaluru, Karnataka 560037.
      </p>

      <h2>Changes</h2>
      <p>If we change this policy, we will update it on this page along with the date above.</p>
    </LegalPage>
  )
}
