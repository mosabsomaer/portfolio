export const profile = {
	email: "mosabsomaer@gmail.com",
	githubUser: "mosabsomaer",
	timeZone: "Africa/Tripoli",
	calLink: "mosab-omaer-rp2wqw/quick-chat" as string | undefined,
	links: {
		github: "https://github.com/mosabsomaer",
		linkedin: "https://www.linkedin.com/in/mosab-omaer-763b18232",
	},
	mentions: {
		binary: "https://binary.ly",
		bti: "https://beyondtheinnovation.com",
		fulus: "https://fulus.ly",
		khazna: "https://khazna.ly",
		alqawqaa: undefined,
	},
} as const;

export type Mention = keyof typeof profile.mentions;
