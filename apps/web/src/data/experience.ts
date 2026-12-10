import type { ImageMetadata } from "astro";
import binaryLogo from "@/assets/logos/binary.svg";
import btiLogo from "@/assets/logos/bti.svg";
import phonakLogo from "@/assets/logos/phonak.png";
import type { Localized } from "@/i18n/config";

export type Role = {
	title: Localized;
	start: number;
	end?: number;
};

export type Job = {
	company: Localized;
	logo: ImageMetadata;
	/** The logo is a solid block that should fill its tile edge to edge. */
	logoFill?: boolean;
	location: Localized;
	roles: [Role, ...Role[]];
	highlights: Localized[];
	stack: string[];
};

export const experience: Job[] = [
	{
		company: { en: "Binary Tech", ar: "Binary Tech" },
		logo: binaryLogo,
		location: { en: "Libya", ar: "ليبيا" },
		roles: [{ title: { en: "Co-Founder", ar: "شريك مؤسس" }, start: 2025 }],
		highlights: [
			{
				en: "First company from Libya, Africa and the Middle East in the Laravel Partner Directory.",
				ar: "أول شركة من ليبيا وأفريقيا والشرق الأوسط في دليل شركاء Laravel.",
			},
			{
				en: "Built Fulus, and bilingual websites for Sonar International and OMSK.",
				ar: "بنيت Fulus، ومواقع ثنائية اللغة لشركتي Sonar International وOMSK.",
			},
			{
				en: "Created COMMiT '26, a funded 13-week internship where graduates ship their own product.",
				ar: "أطلقت COMMiT '26، تدريب ممول لمدة 13 أسبوعًا يطلق فيه الخريجون منتجاتهم.",
			},
		],
		stack: ["Laravel", "Next.js", "TypeScript", "Claude API"],
	},
	{
		company: { en: "Beyond The Innovation", ar: "Beyond The Innovation" },
		logo: btiLogo,
		location: { en: "Remote", ar: "عن بعد" },
		roles: [
			{
				title: {
					en: "Software & AI Associate",
					ar: "مطور برمجيات وذكاء اصطناعي",
				},
				start: 2026,
			},
			{
				title: { en: "Full Stack Developer", ar: "مطور Full Stack" },
				start: 2024,
				end: 2025,
			},
		],
		highlights: [
			{
				en: "Building Berwel, an Arabic-first catalogue of Libyan music.",
				ar: "أبني Berwel، فهرسًا للموسيقى الليبية بالعربية أولًا.",
			},
			{
				en: "Added AI copywriting and brochure images to ResidentialOm.",
				ar: "أضفت إلى ResidentialOm كتابة النصوص وتوليد صور الكتيبات بالذكاء الاصطناعي.",
			},
			{
				en: "Moved the Cal3ndar.gg content review pipeline to an AI agent.",
				ar: "نقلت مراجعة محتوى Cal3ndar.gg إلى وكيل ذكاء اصطناعي.",
			},
		],
		stack: ["TypeScript", "Next.js", "Hono", "PostgreSQL"],
	},
	{
		company: {
			en: "Alqawqaa Clinic, Phonak Libya",
			ar: "عيادة القوقعة، فوناك ليبيا",
		},
		logo: phonakLogo,
		logoFill: true,
		location: { en: "Benghazi", ar: "بنغازي" },
		roles: [
			{
				title: {
					en: "Head of Tech and Repair",
					ar: "رئيس قسم التقنية والصيانة",
				},
				start: 2024,
			},
			{
				title: { en: "Electronic Technician", ar: "فني إلكترونيات" },
				start: 2022,
				end: 2024,
			},
		],
		highlights: [
			{
				en: "Lead hearing aid repair for 7 branches: 317 repairs in 2025.",
				ar: "أقود صيانة المعينات السمعية في 7 فروع: 317 عملية صيانة في 2025.",
			},
			{
				en: "Developed 6 repair methods that made newer Phonak models repairable.",
				ar: "طورت 6 طرق صيانة جعلت طرازات فوناك الأحدث قابلة للإصلاح.",
			},
			{
				en: "Built Alqawqaa Studio, an offline app for recording hearing tests.",
				ar: "بنيت Alqawqaa Studio، تطبيقًا يعمل دون إنترنت لتسجيل فحوصات السمع.",
			},
		],
		stack: ["Electron", "React"],
	},
];
