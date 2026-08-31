//olympic countdown timer 

function timing(){
    const timer = document.getElementById("root");
    const date1 = new Date();
    const date2 = new Date("2028-08-14T00:00:00");
    const date = date2 - date1;
    const days = Math.floor(date/(1000*60*60*24));
    const hours = Math.floor(date/(1000*60*60)%24);
    const min = Math.floor(date/(1000*60)%60);
    const sec = Math.floor(date/(1000)%60);
    const t = `Olympic countdown timer :  ${days} days , ${hours} hours, ${min} minutes, ${sec} second left`;
    timer.innerHTML = t;
}

setInterval(timing, 1000);

const timer = document.getElementById("root");
timer.style.fontSize = "20px";
timer.style.display = "flex";
timer.style.height = "100vh";
timer.style.justifyContent = "center";
timer.style.alignItems = "center";