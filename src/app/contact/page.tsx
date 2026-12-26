import React from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { ContactInquiryForm } from "@/components/ContactInquiryForm";

export const metadata: Metadata = {
  title: "Contact & Location — Premier Electronics, Thrissur",
  description:
    "Visit Premier Electronics at Ground Floor, IPH Tower, Post Office Rd, Chettiyangadi, Veliyannur, Thrissur, Kerala 680001. Call or WhatsApp for quotes on electrical boxes & ABS enclosures.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-slate-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
            Get in Touch
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Contact Premier Electronics
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Have a list of enclosures or need help choosing the right IP65 box size? Reach us directly on WhatsApp, call our store, or visit us in Thrissur.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details + Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Store &amp; Contact Details
              </h2>

              <ul className="mt-5 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Shop Address</p>
                    <p className="mt-0.5 leading-relaxed text-slate-600">
                      {siteConfig.address.full}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Landmark: {siteConfig.address.landmark}
                    </p>
                    <a
                      href={siteConfig.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
                    >
                      Open in Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Phone &amp; WhatsApp</p>
                    <a
                      href={siteConfig.phoneHref}
                      className="mt-0.5 block text-base font-bold text-blue-700 hover:underline"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                    <a
                      href={getGeneralWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#1FB858]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Opening Hours</p>
                    <p className="mt-0.5 text-slate-600">{siteConfig.hours.display}</p>
                    <p className="text-xs text-slate-500">{siteConfig.hours.note}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
              <iframe
                title="Premier Electronics Thrissur Location Map"
                src={siteConfig.mapEmbedUrl}
                width="100%"
                height="260"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* WhatsApp Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Send a Quick Requirement
              </h2>
              <p className="mt-1.5 mb-6 text-sm text-slate-600">
                Fill in the details below and it will open directly in WhatsApp so our team can respond quickly with stock and pricing.
              </p>
              <ContactInquiryForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
