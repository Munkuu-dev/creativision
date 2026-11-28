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
  SocialTwitterIcon,
  SocialLinkedinIcon,
  SocialFacebookIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";
import { Modal } from "@/components/ui/Modal";
import companyData from "@/data/company.json";

export function Footer() {
  const { t, getLocalized } = useLanguage();
  const [privacyOpen, setPrivacyOpen] = useState(false);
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
                  alt="creatiVision Logo"
                  width={52}
                  height={52}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-2xl tracking-tight text-white">
                  creati<span className="text-sky-400 font-bold">Vision</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 -mt-0.5">
                  Scientific Instruments
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t("footer.desc")}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-medium text-emerald-400">
                <ShieldCheckIcon size={14} />
                <span>ISO 9001:2015 & CE Certified</span>
              </span>
            </div>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-sky-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <SocialTwitterIcon size={16} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-sky-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <SocialLinkedinIcon size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <SocialFacebookIcon size={16} />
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
                <Link href="/instructions" className="hover:text-sky-400 transition-colors">
                  {t("nav.instructions")}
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
                <Link href="/instructions" className="hover:text-teal-400 transition-colors">
                  {t("instructions.title")}
                </Link>
              </li>
              <li>
                <Link href="/instructions/biostellar-1000-manual" className="hover:text-teal-400 transition-colors">
                  Microscope Guide (PDF)
                </Link>
              </li>
              <li>
                <Link href="/instructions/spectrovis-721-manual" className="hover:text-teal-400 transition-colors">
                  Spectrophotometer Manual
                </Link>
              </li>
              <li>
                <Link href="/instructions/linear-air-track-manual" className="hover:text-teal-400 transition-colors">
                  Air Track Kinematics Setup
                </Link>
              </li>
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
              onClick={() => setPrivacyOpen(true)}
              className="hover:text-slate-300 transition-colors underline-offset-4 hover:underline"
            >
              {t("footer.privacy")}
            </button>
            <button
              onClick={() => setTermsOpen(true)}
              className="hover:text-slate-300 transition-colors underline-offset-4 hover:underline"
            >
              {t("footer.terms")}
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      <Modal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
        title={t("footer.privacy")}
        maxWidth="lg"
      >
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
          <p className="font-semibold text-slate-900">
            EduLab Technologies Data Protection & Privacy Commitment
          </p>
          <p>
            We take your privacy seriously. Any inquiry information submitted through quote requests
            or technical documentation downloads is strictly utilized for direct customer support,
            warranty verification, and service logistics.
          </p>
          <p>
            We never sell, rent, or distribute personal information or institutional records to
            third-party marketers. All sensitive data is handled in compliance with international
            privacy standards.
          </p>
        </div>
      </Modal>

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
            All educational and laboratory devices supplied by EduLab Technologies include a 24-month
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
