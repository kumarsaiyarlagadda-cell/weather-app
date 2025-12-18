const APIKEY = "7118e553b4a6f2bf327f07e44a8b7828";

function loadData(){
    const city = cityName.value;

    errorMsg.innerHTML = "";
    weatherDetails.innerHTML = "";

    if(city == ""){
        errorMsg.innerHTML = "Enter city name";
        cityName.focus();
        return;
    }

    const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKEY}&units=metric`;

    //alert(URL);

    fetch(URL)
        //Get Promise
        .then((response)=>{
                if(!response.ok) 
                    throw new Error(response.statusText);
                return response.json();
            }) 
        //Handles response data
        .then((data)=>{
            const {temp, humidity} = data.main;
            const icon = data.weather[0].icon;
            weatherDetails.innerHTML = <img src="https://openweathermap.org/img/wn/${icon}@4x.png" alt="" />;
        }) 
        //Handle error
        .catch((error)=>{
            errorMsg.innerHTML = error;
        }); 
}