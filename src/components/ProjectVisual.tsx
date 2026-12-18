import { BedDouble, Globe, ShieldAlert, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import seasosCleanImage from '../assets/images/seasos_clean_showcase_1797635207322.jpg';
import smpRefinedImage from '../assets/images/smp_ecosystem_refined_1797635370771.jpg';
import { Language } from '../i18n/types';

interface ProjectVisualProps {
  projectId: string;
  lang: Language;
  variant?: 'card' | 'modal';
}

function pick<T>(lang: Language, en: T, fr: T, ar: T): T {
  if (lang === 'fr') return fr;
  if (lang === 'ar') return ar;
  return en;
}

export function ProjectVisual({ projectId, lang }: ProjectVisualProps) {
  const [smpError, setSmpError] = useState(false);
  const [seasosError, setSeasosError] = useState(false);

  if (projectId === 'smp') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#040A18]">
        {!smpError ? (
          <img
            src={smpRefinedImage}
            alt={pick(
              lang,
              'SMP modular ecosystem showing the central core engine connected to five business sectors',
              'Écosystème modulaire SMP présentant le noyau central connecté à cinq secteurs métiers',
              'منظومة SMP المعيارية التي تضم النواة المركزية المتصلة بخمس وحدات قطاعية'
            )}
            referrerPolicy="no-referrer"
            onError={() => setSmpError(true)}
            className="block h-full w-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#010817] p-6 text-center text-white">
            <ShoppingCart className="mb-2 h-8 w-8 text-blue-400" aria-hidden="true" />
            <p className="font-display text-lg font-bold">SMP</p>
            <p className="mt-1 text-xs text-blue-200">
              {pick(lang, 'Modular Product Family', 'Famille de produits modulaire', 'عائلة منتجات معيارية')}
            </p>
          </div>
        )}
      </div>
    );
  }

  if (projectId === 'seasos') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#135A8D]">
        {!seasosError ? (
          <img
            src={seasosCleanImage}
            alt={pick(
              lang,
              'SeaSOS platform preview featuring the live emergency map, operations dashboard, and mobile app',
              'Aperçu de la plateforme SeaSOS : carte des urgences, tableau de bord opérationnel et application mobile',
              'واجهة منصة SeaSOS وتضم خريطة الطوارئ ولوحة العمليات وتطبيق الجوال'
            )}
            referrerPolicy="no-referrer"
            onError={() => setSeasosError(true)}
            className="block h-full w-full object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#0B1220] p-6 text-center text-white">
            <ShieldAlert className="mb-2 h-8 w-8 text-blue-400" aria-hidden="true" />
            <p className="font-display text-lg font-bold">SeaSOS</p>
            <p className="mt-1 text-xs text-blue-200">
              {pick(lang, 'Real-Time Maritime Safety', 'Sécurité maritime en temps réel', 'السلامة البحرية في الوقت الفعلي')}
            </p>
          </div>
        )}
      </div>
    );
  }

  if (projectId === 'traveilgo') {
    const days = pick(
      lang,
      ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'],
      ['الإث', 'الثل', 'الأرب', 'الخم', 'الجم']
    );
    const rows = [
      {
        room: 'Suite 301',
        start: 0,
        span: 3,
        label: pick(lang, 'Confirmed', 'Confirmée', 'مؤكدة'),
        active: true,
      },
      {
        room: 'Deluxe 204',
        start: 1,
        span: 3,
        label: pick(lang, 'Checked-in', 'En cours', 'قيد الإقامة'),
        active: false,
      },
      {
        room: 'Exec 412',
        start: 2,
        span: 2,
        label: pick(lang, 'B2B Hold', 'Option B2B', 'حجز B2B'),
        active: true,
      },
      {
        room: 'Std 108',
        start: 0,
        span: 2,
        label: pick(lang, 'Confirmed', 'Confirmée', 'مؤكدة'),
        active: false,
      },
    ];

    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#F4F6F9] p-4 sm:p-5 select-none">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-[#0A0B0E] text-white">
              <BedDouble className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-display text-xs font-bold text-[#0A0B0E]">
              Traveilgo
            </span>
            <span className="text-[11px] text-neutral-400">·</span>
            <span className="text-[11px] font-medium text-neutral-600">
              {pick(lang, 'B2B Hotel Allocation', 'Allocation Hôtelière B2B', 'تخصيص الغرف B2B')}
            </span>
          </div>
          <span className="font-mono text-[10px] font-medium tabular-nums text-[#1D4ED8]" dir="ltr">
            88% {pick(lang, 'Occupancy', 'Occupation', 'الإشغال')}
          </span>
        </div>

        <div className="mt-3 flex flex-1 flex-col justify-between rounded-md border border-neutral-200 bg-white p-3">
          {/* Header columns */}
          <div className="grid grid-cols-6 gap-1.5 border-b border-neutral-100 pb-2 text-[10px] font-medium text-neutral-500">
            <span>{pick(lang, 'Room', 'Chambre', 'الغرفة')}</span>
            {days.map((day) => (
              <span key={day} className="text-center">
                {day}
              </span>
            ))}
          </div>

          {/* Allocation rows */}
          <div className="mt-2 flex flex-1 flex-col justify-around gap-2">
            {rows.map((row) => (
              <div key={row.room} className="grid grid-cols-6 items-center gap-1.5">
                <span className="text-[10px] font-semibold text-[#0A0B0E]" dir="ltr">
                  {row.room}
                </span>
                {Array.from({ length: 5 }).map((_, colIdx) => {
                  const isStart = colIdx === row.start;
                  const inSpan = colIdx >= row.start && colIdx < row.start + row.span;
                  if (inSpan && !isStart) return null;
                  if (isStart) {
                    return (
                      <div
                        key={colIdx}
                        style={{ gridColumn: `span ${row.span} / span ${row.span}` }}
                        className={`rounded px-2 py-1.5 text-[10px] font-medium ${
                          row.active
                            ? 'bg-[#1D4ED8] text-white'
                            : 'border border-neutral-200 bg-neutral-100 text-neutral-800'
                        }`}
                      >
                        {row.label}
                      </div>
                    );
                  }
                  return <div key={colIdx} className="h-6 rounded bg-neutral-50" />;
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Default: Gowit corporate WordPress showcase
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#ECEFF3] p-4 sm:p-5 select-none">
      {/* Crisp browser frame */}
      <div className="flex h-full flex-col overflow-hidden rounded-md border border-neutral-200 bg-white">
        <div className="flex items-center justify-between border-b border-neutral-200 bg-[#FAFAFA] px-3 py-2">
          <div className="flex items-center gap-1.5 text-[10px] font-medium text-neutral-600" dir="ltr">
            <Globe className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
            <span>gowit.com</span>
          </div>
          <span className="text-[10px] text-neutral-400">
            {pick(lang, 'WordPress Showcase', 'Site WordPress', 'موقع WordPress')}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-4">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
            <span className="font-display text-xs font-bold text-[#0A0B0E]">
              Gowit
            </span>
            <div className="flex items-center gap-3 text-[10px] font-medium text-neutral-500">
              <span>{pick(lang, 'Services', 'Services', 'الخدمات')}</span>
              <span>{pick(lang, 'About', 'À propos', 'من نحن')}</span>
              <span>{pick(lang, 'Contact', 'Contact', 'تواصل')}</span>
            </div>
          </div>

          <div className="my-3 grid grid-cols-12 items-center gap-3">
            <div className="col-span-7">
              <p className="font-display text-base font-bold leading-snug text-[#0A0B0E]">
                {pick(
                  lang,
                  'Clear, fast corporate web presence.',
                  'Présence digitale claire et performante.',
                  'حضور رقمي مؤسسي واضح وسريع.'
                )}
              </p>
              <div className="mt-2.5 inline-block rounded bg-[#0A0B0E] px-3 py-1 text-[10px] font-medium text-white">
                {pick(lang, 'Explore', 'Découvrir', 'استكشف')}
              </div>
            </div>
            <div className="col-span-5 grid grid-rows-2 gap-2">
              <div className="h-10 rounded border border-blue-100 bg-blue-50" />
              <div className="h-10 rounded bg-[#0A0B0E]" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 border-t border-neutral-100 pt-2.5">
            {[
              pick(lang, 'Fast Load', 'Rapide', 'سرعة عالية'),
              pick(lang, 'Responsive', 'Responsive', 'متجاوب'),
              'SEO',
            ].map((label) => (
              <div
                key={label}
                className="rounded bg-[#F8FAFC] px-2 py-1.5 text-center text-[10px] font-medium text-neutral-700"
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
