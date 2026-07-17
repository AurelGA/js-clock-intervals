// Shared clock utilities used by clock.js and clockALT.js.

const CLOCK_TICK_MS = 1000;
const FULL_ROTATION_DEGREES = 360;

function secondRotation(seconds) {
	return (seconds / 60) * FULL_ROTATION_DEGREES;
}

function minuteRotation(minutes) {
	return (minutes / 60) * FULL_ROTATION_DEGREES;
}

function hourRotation(hours) {
	return ((hours % 12) / 12) * FULL_ROTATION_DEGREES;
}

function getClockHands() {
	return {
		hourHand: document.getElementById('hour'),
		minuteHand: document.getElementById('minute'),
		secondHand: document.getElementById('second'),
	};
}

function setHandRotation(hand, degrees) {
	if (hand) {
		hand.style.transform = "rotate(" + degrees + "deg)";
	}
}

function renderClock(hands, date = new Date()) {
	setHandRotation(hands.secondHand, secondRotation(date.getSeconds()));
	setHandRotation(hands.minuteHand, minuteRotation(date.getMinutes()));
	setHandRotation(hands.hourHand, hourRotation(date.getHours()));
}

function startClock(tickMs = CLOCK_TICK_MS) {
	const hands = getClockHands();
	const tick = () => renderClock(hands);
	tick();
	return setInterval(tick, tickMs);
}
