console.log('hello, frontend!');
//Clock rotation calc

//set in action motion

//current time

function getClockHands() {
	const hands = {
		hour: document.getElementById('hour'),
		minute: document.getElementById('minute'),
		second: document.getElementById('second'),
	};

	const missing = Object.keys(hands).filter((id) => hands[id] === null);
	if (missing.length > 0) {
		throw new Error(
			'Clock cannot start, missing DOM element(s) with id: ' + missing.join(', ')
		);
	}

	return hands;
}

function clockStart(hands) {
	const currentDate = new Date();
	const secondsR = currentDate.getSeconds() / 60;
	const minutesR = currentDate.getMinutes() / 60;
	const hoursR = currentDate.getHours() / 12;

	hands.second.style.transform = "rotate(" + (secondsR * 360) + "deg)";
	hands.minute.style.transform = "rotate(" + (minutesR  * 360) + "deg)";
	hands.hour.style.transform = "rotate(" + (hoursR * 360) + "deg)";
}

function startClock() {
	const hands = getClockHands();

	/*The first argument is a callback function - it gets triggered every 1000 milliseconds (1 second), which is the second argument.*/
	const intervalId = setInterval(() => {
		try {
			clockStart(hands);
		} catch (error) {
			// Without this the interval keeps firing the same error every
			// second and it goes unnoticed; stop ticking and surface it.
			clearInterval(intervalId);
			console.error('Clock stopped after an error while ticking:', error);
		}
	}, 1000);

	clockStart(hands);

	return intervalId;
}

try {
	startClock();
} catch (error) {
	console.error('Failed to start clock:', error);
	throw error;
}
