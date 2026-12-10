import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(MotionPathPlugin, ScrollTrigger);

// Paper plane: flies a curvy route from the top of the screen to the bottom,
// tied to the scrollbar. Top of the page = start of the route, bottom = end.
// No trail, just the plane. Hidden for reduced motion.

const plane = document.querySelector<HTMLElement>("[data-paper-plane]");

if (plane) {
	gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
		const rtl = document.documentElement.dir === "rtl";
		let tween: gsap.core.Tween | undefined;

		// The route is in screen pixels, so it is rebuilt when the window is resized.
		const build = () => {
			const progress = tween?.scrollTrigger?.progress ?? 0;
			tween?.scrollTrigger?.kill();
			tween?.kill();

			const w = innerWidth;
			const h = innerHeight;
			const m = Math.min(48, w * 0.08); // keep clear of the screen edges
			// Arabic reads right to left, so the plane starts on the right there.
			const x = (fromStart: number) => (rtl ? w - fromStart : fromStart);
			const route = [
				{ x: x(m), y: h * 0.18 },
				{ x: x(w - m), y: h * 0.35 },
				{ x: x(m), y: h * 0.55 },
				{ x: x(w - m), y: h * 0.75 },
				{ x: x(w / 2), y: h - m },
			];

			gsap.set(plane, {
				xPercent: -50,
				yPercent: -50,
				transformOrigin: "50% 50%",
				autoAlpha: 1,
			});
			tween = gsap.to(plane, {
				motionPath: {
					path: route,
					curviness: 1.4,
					autoRotate: 45, // the icon's nose points up-right, so turn it to face the direction of travel
				},
				ease: "none",
				scrollTrigger: {
					start: 0,
					end: "max",
					scrub: 0.8, // eases in behind the scrollbar instead of snapping
				},
			});
			tween.progress(progress);
		};

		build();
		// Mobile browsers change the height while scrolling (address bar), so only
		// rebuild for width changes or big height changes, or the plane would jump.
		let size = { w: innerWidth, h: innerHeight };
		let resizeTimer: number;
		const onResize = () => {
			clearTimeout(resizeTimer);
			resizeTimer = window.setTimeout(() => {
				if (size.w === innerWidth && Math.abs(size.h - innerHeight) < 150)
					return;
				size = { w: innerWidth, h: innerHeight };
				build();
			}, 150);
		};
		addEventListener("resize", onResize);

		return () => {
			removeEventListener("resize", onResize);
			tween?.scrollTrigger?.kill();
			tween?.kill();
			gsap.set(plane, { autoAlpha: 0 });
		};
	});
}
