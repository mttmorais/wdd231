// ------------------------------------- HEADER ------------------------------------------
import { initializeNavigation, lastModification } from "./header-footer.js";
initializeNavigation();

// ------------------------------------- HOMEPAGE ----------------------------------------
// --------- SPOTLIGHTS -----------
// select HTML elements
const spotlightCards = document.querySelector("#spotlights-cards");

import { destinations } from "../data/destinations.mjs";

function getSpotlights() {
    const selectedDestinations = [...destinations].sort(() => Math.random() - 0.5).slice(0, 4);

    displaySpotlights(selectedDestinations);
}

// create the spotlights cards
function displaySpotlights(selectedDestinations) {
    selectedDestinations.forEach((destiny) => {
        // create HTML elements
        const card = document.createElement("section");
        const image = document.createElement("img");
        const name = document.createElement("h3");
        const address = document.createElement("p");

        // add content
        name.textContent = destiny.name;
        address.textContent = destiny.address;

        // add image attribute
        image.setAttribute("src", destiny.photoUrl);
        image.setAttribute("alt", destiny.name);

        // add element to the card
        card.appendChild(name);
        card.appendChild(image);
        card.appendChild(address);

        // add card to section spotlights-card
        spotlightCards.appendChild(card);
    });
}

getSpotlights();

// --------- WEATHER -----------
// select HTML elements
const currentWeather = document.querySelector("#weather-current");
const weatherForecast = document.querySelector("#weather-forecast");

// Florida Keys coordinates
const keysLat = 25.04331082184167;
const keysLong = -81.53817807976125;

// Everglades coordinates
const evergladesLat = 25.708503928415983;
const evergladesLong = -80.71664276083443;

// Miami coordinates
const miamiLat = 25.755828341134585;
const miamiLong = -80.20823117887801;

// select HTML elements
const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${keysLat}&lon=${keysLong}&units=imperial&appid=efa317c51f3cc311c05ba9a702adc7bc`;
const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?lat=${keysLat}&lon=${keysLong}&units=imperial&appid=efa317c51f3cc311c05ba9a702adc7bc`;

// get weather information
async function getWeather() {
    try {
        const response = await fetch(weatherURL);
        if (response.ok) {
            const data = await response.json();
            displayWeather(data);
        } else {
            throw new Error(await response.text());
        }
    } catch (error) {
        console.error("Error fetching weather information", error);
    }
}

// get weather forecast
async function getForecast() {
    try {
        const response = await fetch(forecastURL);
        if (response.ok) {
            const data = await response.json();

            // filter forecast for 12pm
            const dailyForecast = data.list.filter((forecast) => {
                return forecast.dt_txt.includes("12:00:00");
            });

            console.log(dailyForecast);

            // extract forecast information
            const forecastData = dailyForecast.map((forecast) => {
                return {
                    date: forecast.dt_txt,
                    temperature: forecast.main.temp,
                    description: forecast.weather[0].description,
                    icon: forecast.weather[0].icon
                };
            });

            displayForecast(forecastData);
        } else {
            throw new Error(await response.text());
        }
    } catch (error) {
        console.error("Error fetching forecast weather:", error);
    }
}

getForecast();

// display weather forecast
function displayForecast(forecastData) {
    forecastData.forEach((forecast) => {

        // create HTML elements
        const card = document.createElement("section");
        const date = document.createElement("h3");
        const icon = document.createElement("img");
        const temperature = document.createElement("p");
        const description = document.createElement("p");

        // format date
        const forecastDate = new Date(forecast.date);
        date.textContent = forecastDate.toLocaleDateString("en-US", {
            weekday: "long",
            month: "short",
            day: "numeric"
        });

        // weather icon
        icon.setAttribute("src", `https://openweathermap.org/img/wn/${forecast.icon}@2x.png`);
        icon.setAttribute("alt", forecast.description);

        // add content
        temperature.textContent = `${Math.round(forecast.temperature)}°F`;
        description.textContent = forecast.description.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

        // append elements
        card.appendChild(date);
        card.appendChild(icon);
        card.appendChild(temperature);
        card.appendChild(description);

        weatherForecast.appendChild(card);
    });
}

// display weather
function displayWeather(data) {
    const temperature = document.createElement("p");
    const feelsLike = document.createElement("p");
    const humidity = document.createElement("p");
    const icon = document.createElement("img");
    const description = document.createElement("p");

    temperature.textContent = `${Math.round(data.main.temp)}°F`;
    feelsLike.textContent = `Feels Like: ${Math.round(data.main.feels_like)}°F`;
    humidity.textContent = `Humidity: ${data.main.humidity}%`;

    const desc = data.weather[0].description.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
    icon.setAttribute("src", `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`);
    icon.setAttribute("alt", data.weather[0].description);
    description.textContent = desc;

    currentWeather.appendChild(temperature);
    currentWeather.appendChild(feelsLike);
    currentWeather.appendChild(humidity);
    currentWeather.appendChild(icon);
    currentWeather.appendChild(description);
}

getWeather();

// ------------------------------------- FOOTER ------------------------------------------
lastModification();