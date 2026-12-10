import type { Locale } from "./config";

const en = {
	site: {
		name: "Mosab Omaer",
		description:
			"Software engineer from Libya. Co-founder of Binary Tech, building web products, data platforms and AI agents.",
	},
	profile: {
		name: "Mosab Omaer",
		role: "Software Engineer",
		avatarAlt: "Portrait of Mosab Omaer",
	},
	theme: {
		toggle: "Toggle theme",
	},
	language: {
		switchTo: "العربية",
	},
	intro: [
		"I'm a software engineer from Libya. I co-founded {binary}, a studio that builds web products, data platforms and AI agents, and I build client products at {bti}.",
		"I made {fulus}, Libya's first public API for parallel-market exchange rates, and {khazna}, an open library of Libyan bank and payment logos.",
		"Before software, I repaired hearing aids. I still lead the repair department at {alqawqaa}.",
	],
	mentions: {
		binary: "Binary Tech",
		bti: "Beyond The Innovation",
		fulus: "Fulus",
		khazna: "Khazna",
		alqawqaa: "Alqawqaa Clinic",
	},
	contact: {
		bookCall: "Book a call",
		copyEmail: "Copy my email",
		copied: "Email copied",
		github: "GitHub",
		linkedin: "LinkedIn",
	},
	experience: {
		title: "Experience",
		at: "at",
		present: "Present",
	},
	openSource: {
		title: "Open source",
		seeAll: "See it all on GitHub",
		stars: "stars",
	},
	project: {
		back: "Home",
		visitSite: "Visit site",
		source: "Source code",
		features: "What it does",
		stack: "Built with",
		usage: "Usage",
		screens: "Screens",
		license: "{license} license",
	},
	footer: {
		nav: "Site",
		localTime: "It's {time} in Libya.",
	},
};

export type Messages = typeof en;

const ar: Messages = {
	site: {
		name: "مصعب عمير",
		description:
			"مهندس برمجيات من ليبيا. شريك مؤسس في Binary Tech، نبني منتجات ويب ومنصات بيانات ووكلاء ذكاء اصطناعي.",
	},
	profile: {
		name: "مصعب عمير",
		role: "مهندس برمجيات",
		avatarAlt: "صورة مصعب عمير",
	},
	theme: {
		toggle: "تبديل المظهر",
	},
	language: {
		switchTo: "English",
	},
	intro: [
		"مهندس برمجيات من ليبيا. شاركت في تأسيس {binary}، استوديو يبني منتجات ويب ومنصات بيانات ووكلاء ذكاء اصطناعي، وأبني منتجات العملاء في {bti}.",
		"صنعت {fulus}، أول واجهة برمجية عامة في ليبيا لأسعار الصرف في السوق الموازية، و{khazna}، مكتبة مفتوحة لشعارات المصارف ووسائل الدفع الليبية.",
		"قبل البرمجة كنت أصلح المعينات السمعية، وما زلت أقود قسم الصيانة في {alqawqaa}.",
	],
	mentions: {
		binary: "Binary Tech",
		bti: "Beyond The Innovation",
		fulus: "فلوس",
		khazna: "خزنة",
		alqawqaa: "عيادة القوقعة",
	},
	contact: {
		bookCall: "احجز مكالمة",
		copyEmail: "انسخ بريدي",
		copied: "تم نسخ البريد",
		github: "GitHub",
		linkedin: "LinkedIn",
	},
	experience: {
		title: "الخبرات",
		at: "في",
		present: "حتى الآن",
	},
	openSource: {
		title: "مشاريع مفتوحة المصدر",
		seeAll: "شاهد الكل على GitHub",
		stars: "نجمة",
	},
	project: {
		back: "الرئيسية",
		visitSite: "زيارة الموقع",
		source: "الشيفرة المصدرية",
		features: "ماذا يقدم",
		stack: "التقنيات",
		usage: "طريقة الاستخدام",
		screens: "لقطات الشاشة",
		license: "رخصة {license}",
	},
	footer: {
		nav: "الموقع",
		localTime: "الساعة الآن {time} في ليبيا.",
	},
};

const messages: Record<Locale, Messages> = { en, ar };

export function getMessages(locale: Locale): Messages {
	return messages[locale];
}
