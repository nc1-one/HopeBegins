'use client';

import { useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { OptionPageHeader } from '@/components/layout/OptionPageHeader';
import {
  CallCrisisButton,
  CrisisList,
  CrisisSentence,
  useCrisisText,
} from '@/components/help/Crisis';
import { ReasonsEditor } from '@/components/tools/Reasons';
import { LanguageSwitch } from '@/components/ui/LanguageSwitch';
import {
  safetyPlanSection,
  type PlanItem,
  type PlanSection,
} from '@/lib/actionPlan';
import { MAX_SAFETY_LENGTH } from '@/lib/actionPlanStore';
import { LANG_INFO, type Lang, type PerLang } from '@/lib/i18n';
import { useLanguage } from '@/lib/languagePreference';
import {
  setSafetyStep,
  useSafetyNotes,
  type SafetyNotes,
} from '@/lib/safetyPlanStore';
import { analyticsService } from '@/services/analyticsService';

/*
 * The six-step safety plan for anyone, with or without the 4-week plan.
 * The steps and their wording are the plan's own (safetyPlanSection), and
 * what someone writes is the same text the plan shows (safetyPlanStore).
 * Nothing written here leaves the phone: copying puts it on the phone's
 * clipboard, and only the copy itself is counted.
 */

const copy: PerLang<{
  intro: string;
  write: string;
  saved: string;
  reasonsTitle: string;
  copyTitle: string;
  copyText: string;
  copy: string;
  copied: string;
  manual: string;
  /** The first line of the copied text. */
  textTitle: string;
}> = {
  en: {
    intro:
      'A safety plan is six short steps to follow when it all feels too heavy.',
    write: 'Write yours (optional)',
    saved: 'What you write here is saved only on this phone.',
    reasonsTitle: 'My reasons to keep going',
    copyTitle: 'Keep a copy',
    copyText:
      'Copy your plan to paste into your notes, or send it to someone you trust.',
    copy: 'Copy my safety plan',
    copied: 'Copied',
    manual: 'Your plan is highlighted. Press and hold it to copy.',
    textTitle: 'My safety plan',
  },
  tl: {
    intro:
      'Ang safety plan ay anim na maikling hakbang na susundin mo kapag sobrang bigat na.',
    write: 'Isulat ang sa iyo (optional)',
    saved: 'Naka-save lang sa phone na ito ang isusulat mo dito.',
    reasonsTitle: 'Ang mga dahilan ko para magpatuloy',
    copyTitle: 'Magtabi ng kopya',
    copyText:
      'I-copy ang plano mo para i-paste sa notes mo, o i-send sa taong pinagkakatiwalaan mo.',
    copy: 'I-copy ang safety plan ko',
    copied: 'Na-copy na',
    manual:
      'Naka-highlight na ang plano mo. Pindutin ito nang matagal para i-copy.',
    textTitle: 'Ang safety plan ko',
  },
  fr: {
    intro:
      'Un plan de sécurité, ce sont six étapes courtes à suivre quand tout devient trop lourd.',
    write: 'Écris le tien (facultatif)',
    saved: 'Ce que tu écris ici est enregistré seulement sur ce téléphone.',
    reasonsTitle: 'Mes raisons de continuer',
    copyTitle: 'Garde une copie',
    copyText:
      'Copie ton plan pour le coller dans tes notes, ou pour l’envoyer à une personne de confiance.',
    copy: 'Copier mon plan de sécurité',
    copied: 'Copié',
    manual:
      'Ton plan est sélectionné. Appuie longuement dessus pour le copier.',
    textTitle: 'Mon plan de sécurité',
  },
  de: {
    intro:
      'Ein Sicherheitsplan sind sechs kurze Schritte für die Momente, in denen dir alles zu schwer wird.',
    write: 'Schreib deins auf (optional)',
    saved: 'Was du hier schreibst, wird nur auf diesem Handy gespeichert.',
    reasonsTitle: 'Meine Gründe zum Weitermachen',
    copyTitle: 'Behalte eine Kopie',
    copyText:
      'Kopier deinen Plan in deine Notizen oder schick ihn einem Menschen, dem du vertraust.',
    copy: 'Meinen Sicherheitsplan kopieren',
    copied: 'Kopiert',
    manual: 'Dein Plan ist markiert. Halte ihn gedrückt, um ihn zu kopieren.',
    textTitle: 'Mein Sicherheitsplan',
  },
  es: {
    intro:
      'Un plan de seguridad son seis pasos cortos para seguir cuando todo se siente demasiado pesado.',
    write: 'Escribe lo tuyo (opcional)',
    saved: 'Lo que escribas aquí se guarda solo en este celular.',
    reasonsTitle: 'Mis razones para seguir',
    copyTitle: 'Guarda una copia',
    copyText:
      'Copia tu plan para pegarlo en tus notas o mandárselo a alguien de confianza.',
    copy: 'Copiar mi plan de seguridad',
    copied: 'Copiado',
    manual: 'Tu plan está seleccionado. Mantén el dedo encima para copiarlo.',
    textTitle: 'Mi plan de seguridad',
  },
  ko: {
    intro:
      '안전 계획은 모든 게 너무 버겁게 느껴질 때 따라 할 여섯 가지 짧은 단계예요.',
    write: '내 답 적기 (선택)',
    saved: '여기에 적은 내용은 이 휴대폰에만 저장돼요.',
    reasonsTitle: '내가 계속 나아갈 이유',
    copyTitle: '복사해 두기',
    copyText:
      '계획을 복사해서 메모에 붙여 넣거나 믿을 수 있는 사람에게 보내 보세요.',
    copy: '내 안전 계획 복사하기',
    copied: '복사했어요',
    manual: '계획을 선택해 두었어요. 길게 눌러서 복사하세요.',
    textTitle: '내 안전 계획',
  },
};

type Copy = (typeof copy)['en'];

const h2Class =
  'font-playfair text-3xl md:text-4xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]';
const cardClass =
  'rounded-2xl border border-[#AEC488] bg-[#EFF3E7] p-6 text-[#6E5F47]';
const callClass =
  'mt-2 inline-flex min-h-11 items-center rounded-xl font-poppins font-bold underline underline-offset-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40';

/**
 * The whole plan as plain text, for notes or a message. A step left blank
 * keeps its reminder, so the copy still reads as a plan; the crisis step
 * carries the visitor's own crisis line.
 */
function planText(
  section: PlanSection,
  notes: SafetyNotes,
  crisis: string,
  t: Copy
) {
  const lines = [t.textTitle, ''];
  for (const item of section.items) {
    const own = notes.steps[item.id]?.trim();
    lines.push(item.title);
    if (item.crisisLines) lines.push(crisis);
    if (own) lines.push(own);
    else if (!item.crisisLines) lines.push(item.detail);
    lines.push('');
  }
  if (notes.reasons.length > 0) {
    lines.push(t.reasonsTitle, ...notes.reasons.map((reason) => `• ${reason}`));
  }
  return lines.join('\n').trim();
}

/** One step: what it asks, and a place to write, kept on the phone. */
function StepCard({
  item,
  text,
  lang,
  t,
}: {
  item: PlanItem;
  text: string;
  lang: Lang;
  t: Copy;
}) {
  const fieldId = `safety-${item.id}`;
  return (
    <div className={cardClass}>
      <h2 className="font-poppins font-bold text-lg">{item.title}</h2>
      {item.crisisLines ? (
        <>
          <p className="mt-1 leading-relaxed">
            <CrisisList lang={lang} />
          </p>
          <CallCrisisButton lang={lang} className={callClass} />
        </>
      ) : (
        <p className="mt-1 leading-relaxed">{item.detail}</p>
      )}
      <label htmlFor={fieldId} className="mt-4 block text-sm font-bold">
        {t.write}
        <span className="sr-only">: {item.title}</span>
      </label>
      <textarea
        id={fieldId}
        rows={2}
        maxLength={MAX_SAFETY_LENGTH}
        value={text}
        onChange={(event) => setSafetyStep(item.id, event.target.value)}
        className="mt-2 w-full rounded-xl border border-[#DFE7CF] bg-white p-3 text-[#6E5F47] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40"
      />
    </div>
  );
}

export function SafetyPlanPage() {
  const lang = useLanguage();
  const t = copy[lang];
  const section = safetyPlanSection(lang);
  const notes = useSafetyNotes();
  const crisis = useCrisisText(lang);
  const text = planText(section, notes, crisis, t);
  // "Copied" holds only while the plan is the text that was copied.
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [manual, setManual] = useState(false);
  const textRef = useRef<HTMLTextAreaElement>(null);

  const copyPlan = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
      setManual(false);
      analyticsService.recordClick('safety_plan_copied');
    } catch {
      // Clipboard blocked: show the plan as text, selected, to copy by hand.
      setManual(true);
      requestAnimationFrame(() => {
        textRef.current?.focus();
        textRef.current?.setSelectionRange(0, text.length);
      });
    }
  };
  const copied = copiedText === text;

  return (
    <div lang={LANG_INFO[lang].htmlLang} className="px-6 pt-6 pb-16">
      <div className="mx-auto max-w-2xl text-[#6E5F47]">
        <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between">
          <OptionPageHeader title={section.heading} subtitle={t.intro} />
          <div className="self-end sm:self-auto">
            <LanguageSwitch />
          </div>
        </div>

        <p className="mt-6 rounded-2xl bg-[#EFF3E7] p-5 leading-relaxed">
          <CrisisSentence lang={lang} lead />
        </p>

        <div className="mt-10 space-y-3">
          {section.items.map((item) => (
            <StepCard
              key={item.id}
              item={item}
              text={notes.steps[item.id] ?? ''}
              lang={lang}
              t={t}
            />
          ))}
        </div>

        <section aria-labelledby="reasons-title" className="mt-12">
          <h2 id="reasons-title" className={h2Class}>
            {t.reasonsTitle}
          </h2>
          <div className={`mt-5 ${cardClass}`}>
            <ReasonsEditor lang={lang} />
          </div>
        </section>

        <p className="mt-4 text-sm">{t.saved}</p>

        <section
          aria-labelledby="copy-title"
          className="mt-12 rounded-2xl border border-[#DFE7CF] bg-white p-6"
        >
          <h2 id="copy-title" className="font-poppins font-bold text-lg">
            {t.copyTitle}
          </h2>
          <p className="mt-1 leading-relaxed">{t.copyText}</p>
          <button
            type="button"
            onClick={copyPlan}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-2xl bg-[#6E5F47] px-5 py-2.5 font-poppins font-bold text-white transition-colors hover:bg-[#5c4f3b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/50"
          >
            {copied ? (
              <Check aria-hidden className="h-4 w-4" />
            ) : (
              <Copy aria-hidden className="h-4 w-4" />
            )}
            {copied ? t.copied : t.copy}
          </button>
          {manual && !copied && (
            <>
              <p className="mt-3 text-sm" role="status">
                {t.manual}
              </p>
              <textarea
                ref={textRef}
                readOnly
                aria-label={t.textTitle}
                value={text}
                rows={10}
                className="mt-2 w-full rounded-xl border border-[#DFE7CF] bg-[#F6F8F1] p-3 text-sm text-[#6E5F47] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#91AFAA]/40"
              />
            </>
          )}
        </section>
      </div>
    </div>
  );
}
