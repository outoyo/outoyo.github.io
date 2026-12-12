const events = [
	{
		id: 1,
		stage: "Июнь–август",
		name: "Переправа через Неман",
		dates: "24 июня 1812 (12 июня по ст. стилю)",
		x: 37.3,
		y: 49.5,
		side: "top",
		image: "../static/img/b-1.webp",
		text: "Армия Наполеона, насчитывавшая в первом эшелоне около 450 тысяч человек, перешла Неман у Ковно и вторглась в Россию. Русские армии были разделены и уступали противнику по численности, поэтому отходили вглубь страны, избегая решающего боя на невыгодных условиях. Так началась Отечественная война 1812 года."
	},
	{
		id: 2,
		stage: "Июнь–август",
		name: "Смоленское сражение",
		dates: "16–18 августа 1812 (4–6 августа по ст. стилю)",
		x: 54.3,
		y: 50.0,
		side: "bottom",
		image: "../static/img/b-2.webp",
		text: "Под Смоленском соединились 1-я и 2-я Западные армии под командованием Барклая-де-Толли и Багратиона. Трёхдневные бои закончились тем, что русские войска оставили горящий город и продолжили отход к Москве. Наполеон не добился решительной победы, а война затягивалась."
	},
	{
		id: 3,
		stage: "Сентябрь",
		name: "Бородинское сражение",
		dates: "7 сентября 1812 (26 августа по ст. стилю)",
		x: 62.1,
		y: 46.7,
		side: "bottom",
		image: "../static/img/b-3.webp",
		text: "Главнокомандующий М. И. Кутузов дал генеральное сражение в 110 километрах западнее Москвы, у села Бородино. Бой был исключительно упорным, обе стороны потеряли десятки тысяч человек. Французы захватили часть позиций, но разгромить русскую армию не смогли: она сохранила боеспособность и отошла к Москве."
	},
	{
		id: 4,
		stage: "Сентябрь",
		name: "Оставление и пожар Москвы",
		dates: "13–18 сентября 1812",
		x: 65.9,
		y: 45.6,
		side: "right",
		image: "../static/img/b-4.webp",
		text: "На совете в Филях 13 сентября Кутузов решил оставить Москву, чтобы сохранить армию. На следующий день в город вошли французы, и начались пожары, уничтожившие значительную часть Москвы. Наполеон почти пять недель ждал предложений о мире, но так и не дождался."
	},
	{
		id: 5,
		stage: "Октябрь–декабрь",
		name: "Переправа через Березину",
		dates: "26–29 ноября 1812 (14–17 ноября по ст. стилю)",
		x: 46.6,
		y: 50.3,
		side: "top",
		image: "../static/img/b-5.webp",
		text: "Отступающая Великая армия, измученная холодом и голодом, подошла к Березине, где ей грозило окружение. Французские сапёры навели мосты у Студенки, и Наполеон вывел часть армии. Однако потери были очень велики, а армия как боеспособная сила фактически перестала существовать."
	},
	{
		id: 6,
		stage: "Октябрь–декабрь",
		name: "Окончание войны (Вильно)",
		dates: "25 декабря 1812 (13 декабря по ст. стилю)",
		x: 40.2,
		y: 50.4,
		side: "bottom",
		image: "../static/img/b-6.webp",
		text: "К декабрю остатки Великой армии были вытеснены за пределы России. Манифест Александра I от 25 декабря объявил Отечественную войну оконченной. В Вильно находилась главная квартира русской армии. Борьба с Наполеоном продолжилась в заграничных походах 1813–1814 годов и закончилась взятием Парижа."
	}
];

const $ = selector => document.querySelector(selector);

const mapBox = $('#mapbox');
const pins = [];

events.forEach(ev => {
	const pin = document.createElement('button');

	pin.className = 'pin side-' + (ev.side || 'right');
	pin.style.left = ev.x + '%';
	pin.style.top = ev.y + '%';
	pin.setAttribute('aria-label', ev.name);
	pin.innerHTML = '<span>' + ev.name + '</span>';

	pin.onclick = () => openModal(ev, pin);

	mapBox.appendChild(pin);
	pins.push([ev, pin]);
});


const filters = $('#filters');
const filterItems = ['Все события', 'Июнь–август', 'Сентябрь', 'Октябрь–декабрь'];

filterItems.forEach((item, i) => {
	const btn = document.createElement('button');

	btn.textContent = item;

	if (i === 0) {
		btn.className = 'on';
	}

	btn.onclick = () => {
		filters.querySelectorAll('button').forEach(b => b.classList.remove('on'));
		btn.classList.add('on');

		pins.forEach(([ev, pin]) => {
			pin.classList.toggle('hide', i !== 0 && ev.stage !== item);
		});
	};

	filters.appendChild(btn);
});


const modal = $('#modal');
let lastPin;

function openModal(ev, pin) {
	lastPin = pin;

	$('#mt').textContent = ev.name;
	$('#md').textContent = ev.dates;
	$('#mtx').textContent = ev.text;

	const photo = $('#mp');

	if (ev.image) {
		photo.innerHTML = '<img src="' + ev.image + '" alt="' + ev.name + '">';
		photo.classList.add('has-img');
	} else {
		photo.textContent = 'Архивное фото или схема: ' + ev.name;
		photo.classList.remove('has-img');
	}

	modal.classList.add('open');
	modal.setAttribute('aria-hidden', 'false');
	$('#mx').focus();
}

function closeModal() {
	modal.classList.remove('open');
	modal.setAttribute('aria-hidden', 'true');

	if (lastPin) {
		lastPin.focus();
	}
}

$('#mx').onclick = closeModal;

modal.onclick = e => {
	if (e.target === modal) {
		closeModal();
	}
};

addEventListener('keydown', e => {
	if (e.key === 'Escape') {
		closeModal();
	}
});


const upBtn = $('#up');

upBtn.onclick = () => {
	scrollTo({ top: 0, behavior: 'smooth' });
};

addEventListener('scroll', () => {
	upBtn.classList.toggle('show', scrollY > 600);
}, { passive: true });


const observer = new IntersectionObserver(entries => {
	entries.forEach(entry => {
		if (entry.isIntersecting) {
			entry.target.classList.add('in');
			observer.unobserve(entry.target);
		}
	});
}, { threshold: .08 });

document.querySelectorAll('.rv').forEach(el => observer.observe(el));

const navLinks = [...document.querySelectorAll('nav a')];
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href')));

addEventListener('scroll', () => {
	let current = 0;

	sections.forEach((section, i) => {
		if (section.getBoundingClientRect().top < 120) {
			current = i;
		}
	});

	navLinks.forEach((a, i) => a.classList.toggle('on', i === current));
}, { passive: true });