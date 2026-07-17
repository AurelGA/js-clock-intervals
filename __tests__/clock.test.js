const { secondRotation, minuteRotation, hourRotation, clockStart } = require('../clock');

describe('clock.js rotation helpers', () => {
	describe('secondRotation', () => {
		test('returns 0 degrees at the top of the minute', () => {
			expect(secondRotation(0)).toBe(0);
		});

		test('returns a quarter turn at 15 seconds', () => {
			expect(secondRotation(15)).toBe(90);
		});

		test('returns a half turn at 30 seconds', () => {
			expect(secondRotation(30)).toBe(180);
		});

		test('returns (seconds / 60) * 360 for arbitrary values', () => {
			expect(secondRotation(59)).toBeCloseTo((59 / 60) * 360);
		});
	});

	describe('minuteRotation', () => {
		test('returns 0 degrees at the top of the hour', () => {
			expect(minuteRotation(0)).toBe(0);
		});

		test('returns a quarter turn at 15 minutes', () => {
			expect(minuteRotation(15)).toBe(90);
		});

		test('returns a full turn at 60 minutes', () => {
			expect(minuteRotation(60)).toBe(360);
		});
	});

	describe('hourRotation', () => {
		test('returns 0 degrees at hour 0', () => {
			expect(hourRotation(0)).toBe(0);
		});

		test('returns a quarter turn at hour 3', () => {
			expect(hourRotation(3)).toBe(90);
		});

		test('returns (hours / 12) * 360 for arbitrary values', () => {
			expect(hourRotation(5)).toBeCloseTo((5 / 12) * 360);
		});
	});
});

describe('clock.js clockStart', () => {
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
		// 03:30:15
		jest.setSystemTime(new Date(2020, 0, 1, 3, 30, 15));

		clockStart();

		expect(document.getElementById('second').style.transform).toBe(
			`rotate(${secondRotation(15)}deg)`
		);
		expect(document.getElementById('minute').style.transform).toBe(
			`rotate(${minuteRotation(30)}deg)`
		);
		expect(document.getElementById('hour').style.transform).toBe(
			`rotate(${hourRotation(3)}deg)`
		);
	});
});
