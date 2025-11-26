function showTime() {

    let time = new Date();
    let hours = time.getHours();
    let minutes = time.getMinutes();
    let sec = time.getSeconds();

    let amPm = (hours >= 12) ? "PM" : "AM";

    hours = (hours % 12) || 12;


    h = (hours < 10) ? "0" + hours : hours;
    m = (minutes < 10) ? "0" + minutes : minutes;
    s = (sec < 10) ? "0" + sec : sec;

    document.getElementById("clock").innerHTML = `${hours}:${minutes}:${sec} ${amPm}`;

    setTimeout(showTime, 1000);
}
showTime();