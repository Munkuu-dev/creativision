"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { LocalizedString } from "@/lib/types";

interface LegalItem {
  text: LocalizedString;
  bullets?: LocalizedString[];
}

interface LegalSection {
  title: LocalizedString;
  numbered: boolean;
  items: LegalItem[];
}

interface LegalDoc {
  title: LocalizedString;
  updated: LocalizedString;
  intro?: LocalizedString;
  sections: LegalSection[];
}

export function LegalContent({ doc }: { doc: LegalDoc }) {
  const { getLocalized } = useLanguage();

  return (
    <div className="space-y-5 text-sm text-slate-600 leading-relaxed max-h-[65vh] overflow-y-auto pr-2">
      <p className="text-xs text-slate-400">{getLocalized(doc.updated)}</p>
      {doc.intro && <p>{getLocalized(doc.intro)}</p>}
      {doc.sections.map((section, si) => (
        <section key={si} className="space-y-2">
          <h4 className="font-semibold text-slate-900">{getLocalized(section.title)}</h4>
          {section.items.map((item, ii) => (
            <div key={ii} className="space-y-1.5">
              <p>
                {section.numbered && (
                  <span className="font-medium text-slate-500">{`${si + 1}.${ii + 1}. `}</span>
                )}
                {getLocalized(item.text)}
              </p>
              {item.bullets && (
                <ul className="list-disc pl-6 space-y-1">
                  {item.bullets.map((b, bi) => (
                    <li key={bi}>{getLocalized(b)}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
