"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import companyData from "@/data/company.json";

const services = [
  {
    title: { en: "Laboratory Equipment Supply", mn: "Лабораторийн тоног төхөөрөмж нийлүүлэлт", ja: "理化学機器の供給" },
    text: {
      en: "Certified optical, analytical and physical instruments for schools, universities and research labs.",
      mn: "Сургууль, их дээд сургууль, судалгааны лабораторид зориулсан баталгаажсан оптик, аналитик, физикийн төхөөрөмж.",
      ja: "学校・大学・研究機関向けの認証済み光学・分析・物理機器。",
    },
  },
  {
    title: { en: "Calibration & Metrology", mn: "Калибровк ба хэмжил зүй", ja: "校正・計量" },
    text: {
      en: "Every instrument is bench-tested in our Ulaanbaatar metrology lab before delivery.",
      mn: "Бүх төхөөрөмж хүргэхээс өмнө манай Улаанбаатар дахь лабораторид шалгагдаж калибровк хийгдэнэ.",
      ja: "出荷前にウランバートルの計量ラボで全機器を検査・校正します。",
    },
  },
  {
    title: { en: "On-site Installation & Training", mn: "Угсралт ба багшийн сургалт", ja: "現地設置・教員研修" },
    text: {
      en: "Our engineers install your equipment and train faculty members on site.",
      mn: "Манай инженерүүд газар дээр нь угсралт хийж, багш нарт сургалт явуулна.",
      ja: "技術スタッフが現地で設置し、教員向け講習を実施します。",
    },
  },
  {
    title: { en: "Manuals & Curriculum", mn: "Гарын авлага ба хөтөлбөр", ja: "マニュアル・カリキュラム" },
    text: {
      en: "Mongolian and English manuals, plus tailored laboratory curriculum modules.",
      mn: "Монгол, англи хэл дээрх гарын авлага болон захиалгат лабораторийн хөтөлбөр.",
      ja: "モンゴル語・英語マニュアルと学校別の実験カリキュラム。",
    },
  },
];

const teamPhotoCaption = {
  en: "The CreatiVision team at the Faculty and Student Startup 2023 program (NUM Startup Lab 3.0)",
  mn: "CreatiVision баг “Багш, оюутны стартап-2023” (NUM Startup Lab 3.0) хөтөлбөрт",
  ja: "「教員・学生スタートアップ2023」(NUM Startup Lab 3.0) でのCreatiVisionチーム",
};

export default function ContactPage() {
  const { t, getLocalized } = useLanguage();
  const c = companyData.contact;

  return (
    <div className="bg-slate-50">
      {/* About us */}
      <section
        id="about"
        className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-sky-700 to-teal-600 text-white"
      >
        {/* Decorative colour glows */}
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-fuchsia-500/40 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-amber-300/30 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {t("nav.about")}
            </h1>
            <div aria-hidden="true" className="mt-3 mb-6 h-1.5 w-24 rounded-full bg-gradient-to-r from-amber-300 via-pink-400 to-fuchsia-400" />
            <p className="rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md p-5 sm:p-6 text-sm sm:text-base text-white leading-relaxed shadow-lg">
              {t("home.aboutSnippetText")}
            </p>
          </div>
          <figure>
            <Image
              src="/images/team-startup-2023.jpg"
              alt={getLocalized(teamPhotoCaption)}
              width={2048}
              height={1748}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="w-full h-auto rounded-3xl shadow-2xl border-4 border-white/40"
            />
            <figcaption className="mt-3 text-center text-xs text-white/90">
              {getLocalized(teamPhotoCaption)}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-white border border-slate-200 p-6">
          <h2 className="font-bold text-slate-900 mb-2">{t("about.missionTitle")}</h2>
          <p className="text-sm text-slate-600 leading-relaxed">{t("about.missionText")}</p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-6">
          <h2 className="font-bold text-slate-900 mb-2">{t("about.visionTitle")}</h2>
          <p className="text-sm text-slate-600 leading-relaxed">{t("about.visionText")}</p>
        </div>
      </section>

      {/* Our operations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
          {getLocalized({ en: "What We Do", mn: "Бидний үйл ажиллагаа", ja: "事業内容" })}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div key={s.title.en} className="rounded-2xl bg-white border border-slate-200 p-5">
              <h3 className="font-bold text-slate-900 text-sm mb-2">{getLocalized(s.title)}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{getLocalized(s.text)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="rounded-2xl bg-slate-900 text-white p-8 grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-bold mb-2">{t("contact.addressTitle")}</h3>
            <p className="text-sm text-slate-300">{getLocalized(companyData.headquarters.address)}</p>
          </div>
          <div>
            <h3 className="font-bold mb-2">{t("footer.contactInfo")}</h3>
            <p className="text-sm text-slate-300">
              <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="hover:text-white">{c.phone}</a>
              <br />
              <a href={`tel:${c.altPhone.replace(/\s/g, "")}`} className="hover:text-white">{c.altPhone}</a>
              <br />
              <a href={`mailto:${c.email}`} className="hover:text-white">{c.email}</a>
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-2">{t("contact.hoursTitle")}</h3>
            <p className="text-sm text-slate-300">{t("contact.hoursValue")}</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-6">{t("contact.faqTitle")}</h2>
        <div className="space-y-4">
          {companyData.faqs.map((f) => (
            <div key={f.question.en} className="rounded-2xl bg-white border border-slate-200 p-5">
              <h3 className="font-bold text-slate-900 text-sm">{getLocalized(f.question)}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{getLocalized(f.answer)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
