// Slide the as-of date: facts newer than it disappear, and older ones cool.
// The page is complete without this file; it opens on the full briefing.
const brief = document.querySelector('.stage .brief');
if (brief) {
	const slider = brief.querySelector('input');
	const label = brief.querySelector('.as-of');
	const month = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });
	const heat = (age) => (age < 0 ? 'ahead' : age <= 1 ? 'new' : age <= 4 ? 'hot' : age <= 8 ? 'warm' : 'ash');
	const show = () => {
		const now = Number(slider.value);
		label.textContent = month.format(new Date(2025, 2 + now, 15));
		slider.setAttribute('aria-valuetext', label.textContent);
		for (const fact of brief.querySelectorAll('[data-month]')) fact.dataset.heat = heat(now - fact.dataset.month);
	};
	slider.addEventListener('input', show);
	show();
}
