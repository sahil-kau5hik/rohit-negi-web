console.log("welcome to Day 09");

// date input me millisecond lete and then usko date me change krke d me output de rahi h
// ye 1 january 1970 ko reference mann kr count krte h 
// ye millisecond system clock ke according calculate krte h ya phir hum khud input de skte h phir output uske according aayega

// const da = new Date(0);
// console.log(da);                // 1970-01-01T00:00:00.000Z

// const d = new Date();
// console.log(d);                  // 2026-07-05T15:37:38.643Z
// console.log(d.toDateString());    // Sun Jul 05 2026
// console.log(d.toString());        // Sun Jul 05 2026 21:09:08 GMT+0530 (India Standard Time)
// console.log(d.toISOString());     // 2026-07-05T15:40:25.256Z

// console.log(d.getDate());         // 5
// console.log(d.getTime());         // 1783268491669
// console.log(d.getMilliseconds());  // 669
// console.log(d.getDay());           // 0 -> follow 0 index rule
// console.log(d.getMonth());         // 6 -> follow 0 index rule

// let now =  Date.now();
// console.log(now);                 // 1783268388211

// const dt = new Date("2026-07-05");
// console.log(dt);                     // agar input string me hoga to vo 1 index rule follow krege

// set date, time
const d = new Date();
// console.log(d);
// d.setDate(20);
// d.setFullYear(2026);
// d.setMonth(6);
// console.log(d);           // 2026-07-20T17:16:56.863Z

// const date1 = new Date();
// const date2 = new Date("2020-07-05");
// console.log(date2 - date1);  // millisecond me aayega difference

// olympic countdown timer 
// const date1 = new Date();
// const date2 = new Date("2028-08-14T00:00:00");
// const date = date2 - date1;
// const days = Math.floor(date/(1000*60*60*24));
// const hours = Math.floor(date/(1000*60*60)%24);
// const min = Math.floor(date/(1000*60)%60);
// const sec = Math.floor(date/(1000)%60);
// console.log(`Olympic countdown timer :  ${days} days , ${hours} hours, ${min} minutes, ${sec} second left`);

