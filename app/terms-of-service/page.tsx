import type { Metadata } from "next"
import Link from "next/link"
import LegalPage from "@/components/legal/LegalPage"

export const metadata: Metadata = {
  title: "Terms of Use | K Vineeth Reddy & Co LLP",
  description: "Terms for using cakvr.com, the website of K Vineeth Reddy & Co LLP.",
}

export default function TermsOfServicePage() {
  return (
    <LegalPage title="Terms of Use" updated="30 November 2026">
      <p>
        By using cakvr.com you agree to these terms. If you do not agree, please do not use the website.
      </p>

      <h2>Information only, not professional advice</h2>
      <p>
        The content on this website, including articles, due-date calendars, calculators and FAQs, is general
        information. It is not professional advice and does not create a client relationship with K Vineeth Reddy &amp;
        Co LLP. Laws, rates and due dates change, and their effect depends on your circumstances, so please consult a
        qualified professional before acting on anything you read here.
      </p>

      <h2>No solicitation</h2>
      <p>
        In line with the guidelines of the Institute of Chartered Accountants of India, this website is not intended to
        solicit clients or professional work. It provides information about the firm, its partners and its services to
        visitors who seek it of their own accord.
      </p>

      <h2>Accuracy and tools</h2>
      <p>
        We try to keep the website accurate and up to date, but we do not guarantee that it is complete, current or
        error-free. Results from the tax and EMI calculators are estimates for illustration only.
      </p>

      <h2>Links to other websites</h2>
      <p>
        Links to government portals and other websites are provided for convenience. We are not responsible for their
        content or availability.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The text, design and logos on this website belong to K Vineeth Reddy &amp; Co LLP unless stated otherwise. You
        may share links to our articles, but please do not republish our content without permission.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent permitted by law, K Vineeth Reddy &amp; Co LLP is not liable for any loss arising from the use of,
        or reliance on, this website or its content.
      </p>

      <h2>Privacy and governing law</h2>
      <p>
        Our <Link href="/privacy-policy">Privacy Policy</Link> explains how we handle information you send us. These
        terms are governed by the laws of India, and the courts at Bengaluru have jurisdiction.
      </p>
    </LegalPage>
  )
}
