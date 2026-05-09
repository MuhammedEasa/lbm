import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | LBM CBSE School for Girls",
  description: "Privacy policy for LBM CBSE School for Girls website.",
  robots: { index: false, follow: false },
};

const sections = [
  {
    title: "Information We Collect",
    content:
      "When you contact us through this website — by phone, email or contact form — we may collect your name, phone number, email address and the details you provide. We do not collect any information automatically beyond standard server logs.",
  },
  {
    title: "How We Use Information",
    content:
      "Information you provide is used solely to respond to your enquiry about admissions, fees or school matters. We do not use your information for marketing, advertising or any purpose other than responding to you directly.",
  },
  {
    title: "Information Sharing",
    content:
      "We do not sell, rent or share your personal information with any third party. Your information is seen only by school staff handling your enquiry.",
  },
  {
    title: "Google Maps",
    content:
      "This website embeds a Google Maps frame to show our school location. Google Maps is a service of Google LLC. By viewing the map, Google may collect data as described in Google's own privacy policy at policies.google.com.",
  },
  {
    title: "YouTube",
    content:
      "Links on this website point to our YouTube channel (Al Hafiz Sahad Media). Following those links takes you to YouTube, a service of Google LLC, which has its own privacy policy.",
  },
  {
    title: "Cookies",
    content:
      "This website does not use tracking cookies or advertising cookies. Standard browser session behaviour may apply.",
  },
  {
    title: "Children's Privacy",
    content:
      "This website does not collect personal information from children. Enquiries on behalf of a child are handled through the parent or guardian.",
  },
  {
    title: "Data Retention",
    content:
      "Enquiry information is retained only as long as necessary to respond and for school records. You may contact us to request deletion of your information.",
  },
  {
    title: "Contact",
    content:
      "For any privacy-related questions, contact us at lbmcbseschool@gmail.com or call +91 95625 96666.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="relative pt-28 pb-16 min-h-[300px] flex items-end bg-forest-950 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: "url('/patterns/star.svg')", backgroundSize: "60px 60px" }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-forest-950 to-forest-900" />
        <div className="relative z-10 w-full max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-2 text-xs font-body text-gray-500 mb-6">
            <Link href="/" className="hover:text-gold-400 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-gray-400">Privacy Policy</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-light text-white leading-tight mb-3">
            Privacy <span className="text-gold-400 font-semibold">Policy</span>
          </h1>
          <p className="text-gray-500 font-body text-sm">
            This policy explains how LBM CBSE School for Girls handles information on this website.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-8">
            {sections.map(({ title, content }) => (
              <div key={title} className="pb-8 border-b border-gray-100 last:border-0">
                <h2 className="font-display text-2xl font-semibold text-forest-900 mb-3">{title}</h2>
                <p className="font-body text-base text-gray-600 leading-relaxed">{content}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 p-5 bg-cream rounded-2xl border border-gray-100">
            <p className="text-xs font-body text-gray-400 leading-relaxed">
              This privacy policy applies to the LBM CBSE School for Girls website only. School operations and student records are governed by separate internal policies.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}