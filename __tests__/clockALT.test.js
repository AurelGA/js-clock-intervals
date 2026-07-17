const { secondRotation, minuteRotation, hourRotation, clockStart } = require('../clockALT');

describe('clockALT.js rotation helpers', () => {
	test('secondRotation maps seconds onto a 360 degree circle', () => {
		expect(secondRotation(0)).toBe(0);
		expect(secondRotation(30)).toBe(180);
		expect(secondRotation(45)).toBe(270);
	});

	test('minuteRotation maps minutes onto a 360 degree circle', () => {
		expect(minuteRotation(0)).toBe(0);
		expect(minuteRotation(15)).toBe(90);
		expect(minuteRotation(30)).toBe(180);
	});

	test('hourRotation maps hours onto a 360 degree circle', () => {
		expect(hourRotation(0)).toBe(0);
		expect(hourRotation(6)).toBe(180);
		expect(hourRotation(9)).toBe(270);
	});
});

describe('clockALT.js clockStart', () => {
	beforeEach(() => {
		document.body.innerHTML = `
			<div id="clock">
				<img id="hour">
				<img id="minute">
				<img id="second">
			</div>`;
	});

	afterEach(() => {
		jest.useRealTimers();
	});

	test('applies rotate transforms to each hand based on the current time', () => {
		jest.useFakeTimers();
		// 09:45:30
		jest.setSystemTime(new Date(2020, 0, 1, 9, 45, 30));

		clockStart();

		expect(document.getElementById('second').style.transform).toBe(
			`rotate(${secondRotation(30)}deg)`
		);
		expect(document.getElementById('minute').style.transform).toBe(
			`rotate(${minuteRotation(45)}deg)`
		);
		expect(document.getElementById('hour').style.transform).toBe(
			`rotate(${hourRotation(9)}deg)`
		);
	});
});
