// Shows a small "welcome" note when a visitor arrives from a shared link.
// The sharing links carry a ?from= label (e.g. ?from=twitter) so the banner
// can thank people for coming from that source.
//
// Security: ?from= is attacker-controlled. Only allowlisted values are shown,
// and the banner is built with text nodes, never innerHTML.

const KNOWN_SOURCES = ["twitter", "linkedin", "github", "newsletter"] as const;
type KnownSource = (typeof KNOWN_SOURCES)[number];

function isKnownSource(value: string): value is KnownSource {
	return (KNOWN_SOURCES as readonly string[]).includes(value);
}

function titleCase(value: string): string {
	return value.charAt(0).toUpperCase() + value.slice(1);
}

export function initReferralBanner(): void {
	const source = new URLSearchParams(location.search)
		.get("from")
		?.toLowerCase();
	if (!source || !isKnownSource(source)) return;

	const host = document.querySelector<HTMLElement>("[data-referral-banner]");
	if (!host) return;

	const text = document.createElement("span");
	text.className = "text-sm";
	const label = document.createElement("b");
	label.textContent = titleCase(source);
	text.append("Thanks for visiting from ", label, " 👋");

	host.replaceChildren(text);
	host.hidden = false;
}
