"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { useContent } from "@/context/ContentContext";
import { DeviceGallery } from "@/components/devices/DeviceGallery";
import { DeviceSpecsTable } from "@/components/devices/DeviceSpecsTable";
import { QuoteRequestModal } from "@/components/devices/QuoteRequestModal";
import { DeviceCard } from "@/components/devices/DeviceCard";
import { VideoEmbed } from "@/components/instructions/VideoEmbed";
import {
  FileTextIcon,
  DownloadIcon,
  CheckIcon,
  ShieldCheckIcon,
  ChevronLeftIcon,
  ArrowRightIcon,
  MailIcon,
} from "@/components/ui/Icons";

export default function DeviceDetailPage() {
  const { slug } = useParams() as { slug: string };
  const { t, getLocalized } = useLanguage();
  const { devices: devicesData } = useContent();
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  const device = devicesData.find((d) => d.slug === slug);

  if (!device) {
    notFound();
  }

  // Related products based on category or subject
  const relatedDevices = devicesData
    .filter((d) => d.slug !== device.slug && (d.category === device.category || d.subject === device.subject))
    .slice(0, 3);

  // Manuals uploaded through the admin panel are real files; the seed data's
  // /docs/*.pdf paths don't exist, so those keep the generated placeholder.
  const uploadedManualUrl = device.pdfManualUrl?.startsWith("/uploads/")
    ? device.pdfManualUrl
    : undefined;

  const handleDownloadManual = () => {
    // Generate clean downloadable file data or download link
    const element = document.createElement("a");
    const sampleContent = `%PDF-1.4\n% EduLab Technologies Device Manual\nDevice: ${getLocalized(
      device.name
    )}\nModel: ${device.modelNumber}\nSpecs:\n${device.specs
      .map((s) => `${getLocalized(s.key)}: ${getLocalized(s.value)}`)
      .join("\n")}`;
    const file = new Blob([sampleContent], { type: "application/pdf" });
    element.href = URL.createObjectURL(file);
    element.download = `${device.slug}-manual.pdf`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-8 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-slate-900 transition-colors">
            {t("nav.home")}
          </Link>
          <span>/</span>
          <Link href="/devices" className="hover:text-slate-900 transition-colors">
            {t("nav.devices")}
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold truncate max-w-xs">
            {getLocalized(device.name)}
          </span>
        </nav>

        {/* Top Product Hero (Gallery + Core Info) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm mb-12">
          {/* Left Column: Gallery (6 cols) */}
          <div className="lg:col-span-6">
            <DeviceGallery images={device.images} title={getLocalized(device.name)} />
          </div>

          {/* Right Column: Title, Model, Badges, Summary, CTAs (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Category & Subject Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-50 text-sky-700 border border-sky-200">
                  {getLocalized(device.categoryName)}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-700">
                  {getLocalized(device.subjectName)}
                </span>
                {device.modelNumber && (
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-slate-900 text-white">
                    {device.modelNumber}
                  </span>
                )}
              </div>

              {/* Product Title */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {getLocalized(device.name)}
              </h1>

              {/* Short Summary Description */}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {getLocalized(device.shortDescription)}
              </p>

              {/* Warranty and Certification Badges */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <ShieldCheckIcon size={16} className="text-emerald-500 shrink-0" />
                  <span className="font-semibold text-slate-800">
                    24-Month Manufacturer Warranty & Calibration Guarantee
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckIcon size={16} className="text-sky-500 shrink-0" />
                  <span>Includes serialized metrology inspection certificate</span>
                </div>
              </div>
            </div>

            {/* CTAs: Request Quote + Manual Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              {/* Request a Quote Button */}
              <button
                type="button"
                onClick={() => setQuoteModalOpen(true)}
                className="w-full py-3.5 px-6 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-md shadow-sky-600/20 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <MailIcon size={18} />
                <span>{t("devices.requestQuote")}</span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* View Instructions Page */}
                {device.instructionSlug ? (
                  <Link
                    href={`/instructions/${device.instructionSlug}`}
                    className="py-3 px-4 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold text-xs border border-teal-200 transition-colors flex items-center justify-center gap-2 text-center"
                  >
                    <FileTextIcon size={16} className="text-teal-600" />
                    <span>{t("devices.viewInstructions")}</span>
                  </Link>
                ) : (
                  <Link
                    href="/instructions"
                    className="py-3 px-4 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold text-xs border border-teal-200 transition-colors flex items-center justify-center gap-2 text-center"
                  >
                    <FileTextIcon size={16} className="text-teal-600" />
                    <span>{t("devices.viewInstructions")}</span>
                  </Link>
                )}

                {/* Download PDF button */}
                {uploadedManualUrl ? (
                  <a
                    href={uploadedManualUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-200 transition-colors flex items-center justify-center gap-2 text-center"
                  >
                    <DownloadIcon size={16} className="text-slate-600" />
                    <span>{t("devices.downloadManual")}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handleDownloadManual}
                    className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-200 transition-colors flex items-center justify-center gap-2 text-center"
                  >
                    <DownloadIcon size={16} className="text-slate-600" />
                    <span>{t("devices.downloadManual")}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Description & Features & Specifications Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          {/* Left Column: Full Description and Key Features (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Overview */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                Description & Application
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed text-justify">
                {getLocalized(device.fullDescription)}
              </p>
            </div>

            {/* Product Video */}
            {device.videoUrl && (
              <VideoEmbed videoUrl={device.videoUrl} videoTitle={getLocalized(device.name)} showMeta={false} />
            )}

            {/* Key Features */}
            {device.features && device.features.length > 0 && (
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                  {t("devices.features")}
                </h2>
                <ul className="space-y-3">
                  {device.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckIcon size={13} />
                      </div>
                      <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {getLocalized(feature)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column: Technical Specifications Table (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 px-1">
              {t("devices.specs")}
            </h2>
            <DeviceSpecsTable specs={device.specs} />

            {/* Related manual card callout */}
            {device.instructionSlug && (
              <div className="p-5 rounded-2xl bg-teal-900 text-white shadow-md space-y-2 mt-6">
                <div className="text-[10px] font-bold uppercase tracking-wider text-teal-300">
                  Instruction Manual Available
                </div>
                <div className="text-sm font-bold">
                  Interactive PDF Viewer & Protocol Steps
                </div>
                <p className="text-xs text-teal-100 leading-relaxed">
                  Access step-by-step experiment instructions, safety precautions, and video tutorials for this device.
                </p>
                <div className="pt-2">
                  <Link
                    href={`/instructions/${device.instructionSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-200 hover:text-white underline underline-offset-4"
                  >
                    <span>Launch PDF Viewer</span>
                    <ArrowRightIcon size={13} />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedDevices.length > 0 && (
          <div className="pt-12 border-t border-slate-200">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-8">
              {t("devices.relatedProducts")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {relatedDevices.map((relDevice) => (
                <DeviceCard key={relDevice.id} device={relDevice} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Quote Request Modal */}
      <QuoteRequestModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        deviceName={getLocalized(device.name)}
        modelNumber={device.modelNumber}
      />
    </div>
  );
}
