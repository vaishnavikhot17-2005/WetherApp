const apikey = "7be51a8e0e189b1f55740bb274cf5e63";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");

async function checkWeather(city) {
  const response = await fetch(apiurl + city + `&appid=${apikey}`);
  const data = await response.json();

  const tempKelvin = data.main.temp;
  const tempCelsius = tempKelvin - 273.15;

  console.log(`Temperature in Celsius: ${tempCelsius.toFixed(2)}°C`);

  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".temperature").innerHTML = Math.round(tempCelsius) + "°C";
 document.querySelector(".humidity p").innerHTML = data.main.humidity + "%";
  document.querySelector(".wind p").innerHTML = data.wind.speed + " km/h";
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value); 
});
