"use strict";
// Today Variables
let todayName = document.querySelector("#today_date_day_name");
let todayNumber = document.querySelector("#today_date_day_number");
let todayMonth = document.querySelector("#today_date_month");
let todayLocation = document.querySelector("#today_location");
let todayTemp = document.querySelector("#today_temp");
let todayConditionImg = document.querySelector("#today_condition_img");
let todayConditionText = document.querySelector("#today_condition_text");
let humidity = document.querySelector("#humidity");
let wind = document.querySelector("#wind");
let windDirection = document.querySelector("#direction");

// Next data
let nextDay = document.querySelectorAll(".next_day_name");
let nextMaxTemp = document.querySelectorAll(".next_max_temp");
let nextMinTemp = document.querySelectorAll(".next_min_temp");
let nextConditionImg = document.querySelectorAll(".next_condition_img");
let nextConditionText = document.querySelectorAll(".next_condition_text");

// search input
let searchInput = document.querySelector("#search");

async function getWeather(location) {
  const response = await fetch(
    `https://api.weatherapi.com/v1//forecast.json?key=c775f1fff5b6498da94121055251911&q=${location}&days=3`
  );
  const weatherData = await response.json();
  return weatherData;
}

function displayTodayWeather(weatherData) {
  let todayDate = new Date();
  todayName.innerHTML = todayDate.toLocaleDateString("en-US", {
    weekday: "long",
  });
  todayNumber.innerText = todayDate.getDate();
  todayMonth.innerText = todayDate.toLocaleDateString("en-US", {
    month: "long",
  });
  todayLocation.innerText = weatherData.location.name;
  todayTemp.innerText = weatherData.current.temp_c;
  todayConditionImg.setAttribute("src", weatherData.current.condition.icon);
  todayConditionText.innerText = weatherData.current.condition.text;
  humidity.innerText = weatherData.current.humidity + "%";
  wind.innerText = weatherData.current.wind_kph + " kph";
  windDirection.innerText = weatherData.current.wind_dir;
}

function displayNextData(weatherData) {
  let forecastData = weatherData.forecast.forecastday;
  for (let i = 0; i < 2; i++) {
    let nextDate = new Date(forecastData[i + 1].date);
    nextDay[i].innerText = nextDate.toLocaleDateString("en-US", {
      weekday: "long",
    });
    nextMaxTemp[i].innerText = forecastData[i + 1].day.maxtemp_c;
    nextMinTemp[i].innerText = forecastData[i + 1].day.mintemp_c;
    nextConditionImg[i].setAttribute(
      "src",
      forecastData[i + 1].day.condition.icon
    );
    nextConditionText[i].innerText = forecastData[i + 1].day.condition.text;
  }
}

async function startApp(location = "Cairo") {
  location = location.trim() || "Cairo";
  try {
    let weatherData = await getWeather(location);
    if (weatherData.error) {
      alert("Location not found or API key invalid!");
      return;
    }
    displayTodayWeather(weatherData);
    displayNextData(weatherData);
  } catch (err) {
    console.error(err);
    alert("Error fetching weather data.");
  }
}
startApp();

searchInput.addEventListener("input", function () {
  let location = searchInput.value;
  startApp(location);
});
