 document.querySelector('button').addEventListener('click',()=>{

    const place = document.getElementById('location').value;
    
    function updateTemp(data){
       const element = document.getElementById('weatherInfo');
       element.innerHTML = `Today's Temperature: ${data.current.temp_c}`;
    }

    const prom = fetch(`http://api.weatherapi.com/v1/current.json?key=3b1559e023bc40aab08112057262607&q=${place}&aqi=yes`);

    prom
    .then(response=>response.json())
    .then(data=> updateTemp(data));


});