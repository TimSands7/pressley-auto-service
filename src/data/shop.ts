/** Business facts used across the site. Update them here and every section follows. */
export const shop = {
	name: 'Pressley Auto Service',
	legalName: 'Pressley Auto Service, LLC',
	owner: 'Danny Pressley',
	phone: '864-653-4719',
	phoneHref: 'tel:+18646534719',
	email: 'pressleyauto@bellsouth.net',
	facebook: 'https://www.facebook.com/profile.php?id=100057056996475',
	street: '1015 Old Stone Church Rd',
	city: 'Clemson',
	state: 'SC',
	zip: '29631',
	landmark: 'Right next to Clemson Auto Parts',
	directions:
		'https://www.google.com/maps/dir/?api=1&destination=' +
		encodeURIComponent('Pressley Auto Service, 1015 Old Stone Church Rd, Clemson, SC 29631'),
};

export type Day = { name: string; open: string | null; close: string | null };

/** Sunday first, so the index matches JavaScript's getDay(). Times are 24-hour, null means closed. */
export const week: Day[] = [
	{ name: 'Sunday', open: null, close: null },
	{ name: 'Monday', open: '08:00', close: '17:30' },
	{ name: 'Tuesday', open: '08:00', close: '17:30' },
	{ name: 'Wednesday', open: '08:00', close: '17:30' },
	{ name: 'Thursday', open: '08:00', close: '17:30' },
	{ name: 'Friday', open: null, close: null },
	{ name: 'Saturday', open: null, close: null },
];

export function clock(time: string) {
	const [h, m] = time.split(':').map(Number);
	return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

export const services = [
	{ name: 'Brakes', when: 'It squeals, grinds, or the pedal feels soft.' },
	{ name: 'Batteries', when: 'It’s slow to crank, or you’re tired of asking for a jump.' },
	{ name: 'Oil changes', when: 'You’re due, or can’t remember the last one.' },
	{ name: 'Tune-ups', when: 'It idles rough or doesn’t run like it used to.' },
	{ name: 'Radiator repair', when: 'It’s running hot or leaving a puddle in the driveway.' },
	{ name: 'Car service', when: 'You want filters, fluids and routine maintenance kept up.' },
	{ name: 'Repair and maintenance', when: 'It’s something bigger, or you have no idea what it is.' },
];

export const reviews = {
	lead: 'Hands down, BEST place I have taken my car to in the Upstate.',
	others: [
		'I was considering buying a new car, but decided, on my friend’s recommendation, to take old Brocktoon (that was the car’s name) to Danny Pressley.',
		'I have been taking various vehicles to Pressley’s for at least 15 years and Susan has always been informative.',
	],
};
