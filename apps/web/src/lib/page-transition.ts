import gsap from "gsap";
import { slide } from "@/lib/motion";

// Page transition: <main> fades out before an internal link navigates,
// and the new page's <main> fades in. Header and footer stay still.
// With reduced motion it only fades, no sliding.

const main = document.querySelector("main");

function enter() {
	gsap.fromTo(
		main,
		{ autoAlpha: 0, y: slide(16) },
		{ autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" },
	);
}

if (main) {
	enter();

	document.addEventListener("click", (event) => {
		const link = (event.target as Element).closest("a");
		if (
			!link ||
			link.target ||
			event.metaKey ||
			event.ctrlKey ||
			event.shiftKey
		)
			return;
		const url = new URL(link.href);
		// Only same-site links to a different page (not #anchors on this page).
		if (url.origin !== location.origin || url.pathname === location.pathname)
			return;

		event.preventDefault();
		gsap.to(main, {
			autoAlpha: 0,
			y: slide(12),
			duration: 0.25,
			ease: "power1.out",
			onComplete: () => location.assign(link.href),
		});
	});

	// Back button can restore this page from cache in its faded-out state.
	addEventListener("pageshow", (event) => {
		if (event.persisted) enter();
	});
}
