"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import {
  MicroscopeIcon,
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  SocialFacebookIcon,
  SocialInstagramIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";
import { Modal } from "@/components/ui/Modal";
import companyData from "@/data/company.json";

const patents = [
  {
    number: "20-0003614",
    classes: ["G 09B 23/18(2006.01)", "G 09B 23/00(2006.01)"],
  },
  {
    number: "20-0003613",
    classes: ["G 01D 5/00(2006.01)", "G 01N 27/72(2006.01)", "G 01R 33/00(2006.01)"],
  },
];

export function Footer() {
  const { t, getLocalized } = useLanguage();
  const [termsOpen, setTermsOpen] = useState(false);

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand and Description (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3.5">
              <div className="w-13 h-13 rounded-2xl bg-white p-1.5 flex items-center justify-center shadow-lg overflow-hidden">
                <Image
                  src="/logo.png"
                  alt="CreatiVision Logo"
                  width={52}
                  height={52}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-2xl tracking-tight text-white">
                  Creati<span className="text-sky-400 font-bold">Vision</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 -mt-0.5">
                  Startup company at NUM
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t("footer.desc")}
            </p>
            {/* Patented Devices */}
            <div className="max-w-sm rounded-2xl bg-slate-800/60 border border-slate-700 p-4">
              <div className="flex items-start gap-2 text-xs font-semibold text-emerald-400">
                <ShieldCheckIcon size={16} className="shrink-0" />
                <span>{t("footer.patentsTitle")}</span>
              </div>
              <ul className="mt-3 divide-y divide-slate-700/70">
                {patents.map((patent) => (
                  <li key={patent.number} className="py-2.5 first:pt-0 last:pb-0">
                    <div className="text-xs text-slate-300">
                      {t("footer.patentNumber")}:{" "}
                      <span className="font-mono font-semibold text-white whitespace-nowrap">
                        {patent.number}
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-slate-400 leading-relaxed">
                      {t("footer.patentClass")}:{" "}
                      {patent.classes.map((code, index) => (
                        <React.Fragment key={code}>
                          {index > 0 && ", "}
                          <span className="whitespace-nowrap">{code}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-3">
              <a
                href="https://www.facebook.com/creativision.NUMTEK"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <SocialFacebookIcon size={16} />
              </a>
              <a
                href="https://www.instagram.com/creativision.num/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-pink-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <SocialInstagramIcon size={16} />
              </a>
            </div>
          </div>

          {/* Column: Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t("footer.quickLinks")}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-sky-400 transition-colors">
                  {t("nav.home")}
                </Link>
              </li>
              <li>
                <Link href="/devices" className="hover:text-sky-400 transition-colors">
                  {t("nav.devices")}
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-sky-400 transition-colors">
                  {t("nav.news")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sky-400 transition-colors">
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column: Support & Manuals */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t("footer.support")}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/contact#faq" className="hover:text-teal-400 transition-colors">
                  FAQ & Installation
                </Link>
              </li>
            </ul>
          </div>

          {/* Column: Contact Info */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t("footer.contactInfo")}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPinIcon size={18} className="text-sky-400 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-300 leading-relaxed">
                  {getLocalized(companyData.headquarters.address)}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <PhoneIcon size={16} className="text-sky-400 shrink-0" />
                <span className="flex flex-col gap-1 text-xs">
                  <a href={`tel:${companyData.contact.phone.replace(/\s/g, "")}`} className="hover:text-white">
                    {companyData.contact.phone}
                  </a>
                  <a href={`tel:${companyData.contact.altPhone.replace(/\s/g, "")}`} className="hover:text-white">
                    {companyData.contact.altPhone}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <MailIcon size={16} className="text-sky-400 shrink-0" />
                <a href={`mailto:${companyData.contact.email}`} className="text-xs hover:text-white">
                  {companyData.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>{t("footer.copyright")}</p>
          <div className="flex items-center space-x-6">
            <button
              onClick={() => setTermsOpen(true)}
              className="hover:text-slate-300 transition-colors underline-offset-4 hover:underline"
            >
              {t("footer.terms")}
            </button>
          </div>
        </div>
      </div>

      {/* Terms Modal */}
      <Modal
        isOpen={termsOpen}
        onClose={() => setTermsOpen(false)}
        title={t("footer.terms")}
        maxWidth="lg"
      >
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
          <p className="font-semibold text-slate-900">Equipment Warranty & Usage Terms</p>
          <p>
            All educational and laboratory devices supplied by CreatiVision LLC include a 24-month
            comprehensive manufacturer warranty against mechanical or electronic defects.
          </p>
          <p>
            Users are requested to follow official laboratory safety protocols, power specifications,
            and instructional guidelines outlined in the provided device manuals.
          </p>
        </div>
      </Modal>
    </footer>
  );
}
