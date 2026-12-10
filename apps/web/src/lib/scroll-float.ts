import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Scroll float: each letter of a [data-animate='float'] title rises out of its box, stretched tall
// and squeezed thin, and snaps to its normal shape. Tied to the scrollbar (scrub), so scrolling back reverses it.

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
		const titles = gsap.utils.toArray<HTMLElement>("[data-animate='float']");

		if (reduce) {
			// Reduced motion: titles are simply shown, no scroll effect.
			gsap.set(titles, { autoAlpha: 1 });
			return;
		}

		// Arabic letters join, so split by words there instead of characters.
		const rtl = document.documentElement.dir === "rtl";

		for (const title of titles) {
			gsap.set(title, { autoAlpha: 1 }); // the letters animate instead
			// Screen readers get the title from the heading's label instead of letter by letter.
			// (aria-label isn't allowed on a <span>, which is why SplitText's default doesn't fit here.)
			title
				.closest("h2")
				?.setAttribute("aria-label", title.textContent?.trim() ?? "");
			title.setAttribute("aria-hidden", "true");
			SplitText.create(title, {
				aria: "none",
				// "words,chars" keeps every word in one unbreakable box so it never splits across lines.
				type: rtl ? "words" : "words,chars",
				autoSplit: true,
				onSplit: (self) =>
					gsap.fromTo(
						rtl ? self.words : self.chars,
						{
							autoAlpha: 0,
							yPercent: 120,
							scaleY: 2.3,
							scaleX: 0.7,
							transformOrigin: "50% 0%",
						},
						{
							autoAlpha: 1,
							yPercent: 0,
							scaleY: 1,
							scaleX: 1,
							ease: "back.out(2)",
							stagger: 0.03,
							scrollTrigger: {
								trigger: title,
								start: "top bottom-=10%", // starts as the title enters the bottom of the screen
								end: "top 60%", // fully settled a bit below the middle
								scrub: true,
							},
						},
					),
			});
		}
	},
);
