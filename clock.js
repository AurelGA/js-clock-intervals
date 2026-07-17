
console.log('hello, frontend!');
//Clock rotation calc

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

/*Change CSS values in JavaScript by getting reference to them through the DOM and setting a new value to their CSS properties:*/

/*
var degrees = 45;
var el = document.getElementById("myElement");
el.style.transform = "rotate(" + degrees + "deg)";

*/
/*It would be useful to define functions that convert seconds, minutes and hours to how many degrees the hand should be rotated around the clock!*/

/*
secondRotation(0); // returns 0
secondRotation(59); // returns (59 / 60) * 360

hourRotation(12); // returns 0
hourRotation(5); // returns (5 / 12) * 360

*/

/*Make sure to use the setInterval function to make a ticking function!*/

/*
setInterval(function(){
    console.log("TICK!");
 }, 1000);
*/
