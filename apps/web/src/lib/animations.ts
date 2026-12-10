import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Elements are hidden by CSS until this runs (see global.css), so no flash.
// matchMedia runs the matching branch and undoes it (including the text split) if the setting changes.
gsap.matchMedia().add(
	{
		motion: "(prefers-reduced-motion: no-preference)",
		reduce: "(prefers-reduced-motion: reduce)",
	},
	(context) => {
		const { reduce } = context.conditions as {
			motion: boolean;
			reduce: boolean;
		};

		if (reduce) {
			// Reduced motion: no split text, no movement, no red flash. Just a short fade.
			gsap.fromTo(
				"[data-animate='hero'], [data-animate='reveal']", // titles are handled in scroll-float.ts
				{ autoAlpha: 0 },
				{ autoAlpha: 1, duration: 0.6 },
			);
			return;
		}

		const [name, intro, actions] = gsap.utils.toArray<HTMLElement>(
			"[data-animate='hero']",
		);
		gsap.set([name, intro], { autoAlpha: 1 }); // the split pieces animate instead

		// Arabic letters join to each other, so splitting into single characters breaks them. Split by words there.
		const rtl = document.documentElement.dir === "rtl";

		// Each onSplit returns its own tween so autoSplit can clean it up and re-create it on resize.
		const ease = "power3.out";

		// Name: letters (or words) rise, start red, and settle into the normal text color.
		SplitText.create(name, {
			// "words,chars": each word is wrapped in one unbreakable box, so lines only ever break
			// between words, never in the middle of one.
			type: rtl ? "words" : "words,chars",
			charsClass: "split-red",
			wordsClass: rtl ? "split-red" : "split-word",
			autoSplit: true, // re-split once fonts load so pieces line up with the real font
			onSplit: (self) => {
				const pieces = rtl ? self.words : self.chars;
				const stagger = rtl ? 0.02 : 0.05;
				// Returned as one timeline so autoSplit can clean it up and re-create it on resize.
				return gsap
					.timeline()
					.from(pieces, {
						autoAlpha: 0,
						yPercent: 100,
						duration: 0.8,
						ease,
						stagger,
					})
					.fromTo(
						pieces,
						{ "--red": 100 }, // red mix in % (see .split-red in global.css)
						{ "--red": 0, duration: 0.8, ease: "power2.in", stagger },
						0.4, // letters land fully red, then cool down to the text color
					);
			},
		});

		// Intro paragraphs: each line slides up from behind a mask.
		SplitText.create(intro.querySelectorAll("p"), {
			type: "lines",
			// Lines keep whole words, so screen readers read them fine. The default ("auto") hid the
			// lines from screen readers, and the links inside them (Binary Tech, Fulus...) with them.
			aria: "none",
			mask: "lines",
			autoSplit: true,
			onSplit: (self) =>
				gsap.from(self.lines, {
					yPercent: 100,
					duration: 0.7,
					ease,
					stagger: 0.12,
					delay: 0.3,
				}),
		});

		gsap.fromTo(
			actions,
			{ autoAlpha: 0, y: 16 },
			{ autoAlpha: 1, y: 0, duration: 0.6, ease, delay: 0.7 },
		);

		// Experience items and project cards: fade up as they scroll into view.
		ScrollTrigger.batch("[data-animate='reveal']", {
			start: "top 90%",
			once: true,
			onEnter: (batch) =>
				gsap.fromTo(
					batch,
					{ autoAlpha: 0, y: 16 },
					{
						autoAlpha: 1,
						y: 0,
						duration: 0.5,
						stagger: 0.08,
						ease: "power2.out",
					},
				),
		});
	},
);
