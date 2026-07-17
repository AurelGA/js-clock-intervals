
console.log('hello, frontend!')

// Convert a time unit into how many degrees the corresponding hand should be
// rotated around the clock face.
function secondRotation(seconds) {
	return (seconds / 60) * 360;
}

function minuteRotation(minutes) {
	return (minutes / 60) * 360;
}

function hourRotation(hours) {
	return (hours / 12) * 360;
}

function clockStart() {
	const hourHand = document.getElementById('hour');
	const minuteHand = document.getElementById('minute');
	const secondHand = document.getElementById('second');

	const currentDate = new Date();

	secondHand.style.transform = "rotate(" + secondRotation(currentDate.getSeconds()) + "deg)";
	minuteHand.style.transform = "rotate(" + minuteRotation(currentDate.getMinutes()) + "deg)";
	hourHand.style.transform = "rotate(" + hourRotation(currentDate.getHours()) + "deg)";
}

/*The first argument is a callback function - it gets triggered every 1000 milliseconds (1 second), which is the second argument.*/
if (typeof document !== 'undefined' && document.getElementById && document.getElementById('clock')) {
	setInterval(clockStart, 1000);
	clockStart();
}

if (typeof module !== 'undefined' && module.exports) {
	module.exports = { secondRotation, minuteRotation, hourRotation, clockStart };
}


/*
//constraints
const INTERVAL_DELAY = 1000
const SHOW_REAL_TIME = false
const RADIUS = 360

//time divisions

const SIM = 60
const SIH = 60 * SIM
const SI_12 = 12 * SIH

//time measure

let time = 0

//tick function
const tick = () => {
	console.log('tick, time')
	time++
}

//Clock rotation calc

//set in action motion
document.addEventListener('DOMContentLoaded', () => {
	setInterval(tick, INTERVAL_DELAY)

})
*/
