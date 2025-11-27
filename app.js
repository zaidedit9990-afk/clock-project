function showTime() {
    let time = new Date();

    let hours = time.getHours();
    let minutes = time.getMinutes();
    let sec = time.getSeconds();
    let days = ["Sun", "Mon", "Tues", "Wednes", "Thurs", "Fri", "Sat"];

    document.getElementById("hours").textContent = (hours < 10 ? "0" : "") + hours;
    document.getElementById("minutes").textContent = (minutes < 10 ? "0" : "") + minutes;
    document.getElementById("seconds").textContent = (sec < 10 ? "0" : "") + sec;
    document.getElementById("day").textContent = days[time.getDay()];

    setTimeout(showTime, 1000);
}

showTime();
