import type { ImageMetadata } from "astro";
import studioForm from "@/assets/projects/alqawqaa-studio/form.png";
import khaznaAppUi from "@/assets/projects/khazna/app-ui.png";
import khaznaCover from "@/assets/projects/khazna/cover.png";
import khaznaLogoDetail from "@/assets/projects/khazna/logo-detail.png";
import khaznaLogos from "@/assets/projects/khazna/logos.png";
import type { Localized } from "@/i18n/config";

export type Shot = {
	image: ImageMetadata;
	caption: Localized;
};

export type CodeSample = {
	lang: "tsx" | "ts" | "bash";
	source: string;
};

export type OpenSourceProject = {
	slug: string;
	repo: string;
	name: Localized;
	description: Localized;
	about: Localized;
	features: Localized[];
	stack: string[];
	year: number;
	site?: string;
	license?: string;
	cover?: Shot;
	gallery?: Shot[];
	code?: CodeSample;
};

export const openSource: OpenSourceProject[] = [
	{
		slug: "khazna",
		repo: "Khazna",
		name: { en: "Khazna", ar: "خزنة" },
		description: {
			en: "Logos for 24 Libyan banks, 15 payment methods and 6 gateways",
			ar: "شعارات 24 مصرفًا ليبيًا و15 وسيلة دفع و6 بوابات دفع",
		},
		about: {
			en: 'Khazna, Arabic for "vault", is one place for the brand assets of Libyan fintech. Developers and designers get bank logos, payment method marks and app screens that stay up to date.',
			ar: "خزنة مكان واحد لهويات التقنية المالية في ليبيا. يجد فيها المطورون والمصممون شعارات المصارف ووسائل الدفع وواجهات التطبيقات، محدّثة دائمًا.",
		},
		features: [
			{
				en: "SVG logos for Libyan banks, payment methods and gateways, in brand and monochrome versions.",
				ar: "شعارات SVG للمصارف ووسائل وبوابات الدفع الليبية، بألوانها الأصلية وبلون واحد.",
			},
			{
				en: "Ready-to-paste code for React, Vue, Svelte and plain HTML.",
				ar: "شيفرة جاهزة للنسخ لـ React وVue وSvelte وHTML.",
			},
			{
				en: "Download any logo as SVG, PNG or WebP, or the full set as a ZIP.",
				ar: "نزّل أي شعار بصيغة SVG أو PNG أو WebP، أو المجموعة كاملة في ملف ZIP.",
			},
			{
				en: "A gallery of app screens: onboarding, dashboards, transactions and settings.",
				ar: "معرض لواجهات التطبيقات: التسجيل ولوحات التحكم والمعاملات والإعدادات.",
			},
			{
				en: "Arabic and English, in light and dark mode.",
				ar: "بالعربية والإنجليزية، بالوضع الفاتح والداكن.",
			},
		],
		stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
		year: 2026,
		site: "https://khazna.ly",
		license: "MIT",
		cover: {
			image: khaznaCover,
			caption: { en: "Khazna launch artwork", ar: "صورة إطلاق خزنة" },
		},
		gallery: [
			{
				image: khaznaLogos,
				caption: {
					en: "The logo library, filtered by banks, payment methods and gateways.",
					ar: "مكتبة الشعارات، مصنفة حسب المصارف ووسائل وبوابات الدفع.",
				},
			},
			{
				image: khaznaLogoDetail,
				caption: {
					en: "Each logo opens with its brand colours and SVG, PNG and WebP downloads.",
					ar: "يفتح كل شعار بألوان هويته وروابط تنزيله بصيغ SVG وPNG وWebP.",
				},
			},
			{
				image: khaznaAppUi,
				caption: {
					en: "The App UI gallery of real Libyan banking apps.",
					ar: "معرض واجهات تطبيقات المصارف الليبية الحقيقية.",
				},
			},
		],
	},
	{
		slug: "route-hints",
		repo: "route-hints",
		name: { en: "route-hints", ar: "route-hints" },
		description: {
			en: "Suggests the right page when a Next.js user hits a 404",
			ar: "يقترح الصفحة الصحيحة عندما يصل مستخدم Next.js إلى صفحة 404",
		},
		about: {
			en: "A small React library for Next.js 404 pages. It reads your App Router routes and suggests the closest match to the URL the visitor typed.",
			ar: "مكتبة React صغيرة لصفحات 404 في Next.js. تقرأ مسارات App Router وتقترح أقرب مسار للرابط الذي كتبه الزائر.",
		},
		features: [
			{
				en: "Finds every route in the App Router folder at build time.",
				ar: "تجمع كل مسارات مجلد App Router عند البناء.",
			},
			{
				en: "Ranks routes by Levenshtein distance to the missing URL.",
				ar: "ترتب المسارات حسب مسافة ليفنشتاين من الرابط المفقود.",
			},
			{
				en: "A drop-in component, or a hook when you want your own UI.",
				ar: "مكوّن جاهز للاستخدام، أو hook عندما تريد واجهتك الخاصة.",
			},
			{
				en: "Fully typed in TypeScript.",
				ar: "مكتوبة بالكامل بـ TypeScript.",
			},
		],
		stack: ["TypeScript", "React", "Next.js"],
		year: 2025,
		code: {
			lang: "tsx",
			source: `// app/not-found.tsx
"use client";

import { useRouteSuggestions } from "route-hints";

export default function NotFound() {
  const { suggestions } = useRouteSuggestions(window.location.pathname, {
    threshold: 3,
    maxSuggestions: 5,
  });

  return (
    <ul>
      {suggestions.map((suggestion) => (
        <li key={suggestion.path}>
          <a href={suggestion.path}>{suggestion.path}</a>
        </li>
      ))}
    </ul>
  );
}`,
		},
	},
	{
		slug: "alqawqaa-studio",
		repo: "alqawqaa-studio",
		name: { en: "Alqawqaa Studio", ar: "Alqawqaa Studio" },
		description: {
			en: "Offline desktop app for recording and printing hearing tests",
			ar: "تطبيق مكتبي يعمل دون إنترنت لتسجيل فحوصات السمع وطباعتها",
		},
		about: {
			en: "A desktop app for Alqawqaa Clinic. Doctors fill in hearing test forms, draw audiometry and tympanometry curves with the mouse, and print the result on A4.",
			ar: "تطبيق مكتبي لعيادة القوقعة. يملأ فيه الأطباء نماذج فحص السمع، ويرسمون منحنيات قياس السمع وقياس ضغط الأذن الوسطى بالفأرة، ويطبعون النتيجة على ورق A4.",
		},
		features: [
			{
				en: "Runs fully on the local machine, with no internet needed.",
				ar: "يعمل بالكامل على الجهاز نفسه دون حاجة إلى الإنترنت.",
			},
			{
				en: "Interactive charts for drawing the test curves.",
				ar: "مخططات تفاعلية لرسم منحنيات الفحص.",
			},
			{
				en: "An A4 print layout that matches the paper form.",
				ar: "تخطيط طباعة A4 مطابق للنموذج الورقي.",
			},
			{
				en: "Arabic input for patient details.",
				ar: "إدخال بيانات المريض بالعربية.",
			},
			{
				en: "Fast on older Windows 10 computers.",
				ar: "سريع على أجهزة Windows 10 القديمة.",
			},
		],
		stack: ["Electron", "React", "TypeScript", "Konva"],
		year: 2025,
		cover: {
			image: studioForm,
			caption: {
				en: "The hearing test form, laid out to match the clinic's paper A4 sheet.",
				ar: "نموذج فحص السمع، بتخطيط يطابق ورقة A4 المستخدمة في العيادة.",
			},
		},
	},
];
