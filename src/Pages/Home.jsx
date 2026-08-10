import { useEffect, useState } from "react";
import axios from "axios";
import "../Styles/Home.css";

const API_KEY = "0e8d8b2f9193ff0e320a3f7d6443a5d1";

// The API is always asked for Celsius, so switching the unit is a pure
// display change. Nothing is re-fetched and both units come from the
// exact same reading.
function formatTemp(celsius, unit) {

    const value = unit === "metric" ? celsius : celsius * 9 / 5 + 32;

    return Math.round(value);
}

export default function Home() {

    const cities = [
        "Kathmandu",
        "London",
        "Delhi",
        "Tokyo",
        "Washington"
    ];

    // Selected city
    const [city, setCity] = useState("Kathmandu");

    // Weather Data
    const [weather, setWeather] = useState(null);

    // Temperature Unit
    const [unit, setUnit] = useState(() => {

        return localStorage.getItem("unit") || "metric";

    });

    // Save into local storage
    useEffect(() => {

        localStorage.setItem("unit", unit);

    }, [unit]);



    // Fetch Weather

    useEffect(() => {

        // Set when the city changes while a request is still in flight,
        // so a slow older response cannot overwrite a newer one.
        let ignore = false;

        async function fetchWeather() {

            try {

                const response = await axios.get(

                    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

                );

                if (!ignore) {

                    setWeather(response.data);

                }

            }

            catch (error) {

                console.log(error);

            }

        }

        fetchWeather();

        return () => {

            ignore = true;

        };

    }, [city]);



    return (

        <div className="home">

            <h1>Weather Dashboard</h1>


            <div className="controls">

                <label htmlFor="city">Select City</label>

                <select

                    id="city"

                    value={city}

                    onChange={(e) => setCity(e.target.value)}
                >

                    {cities.map((c) => (

                        <option key={c}>{c}</option>

                    ))}

                </select>

            </div>



            <div className="controls">

                <button

                    onClick={() =>
                        setUnit(unit === "metric" ? "imperial" : "metric")
                    }

                >

                    Switch to {unit === "metric" ? "Fahrenheit" : "Celsius"}

                </button>

            </div>



            {weather && (

                <div className="weather-card">

                    <h2>{weather.name}</h2>

                    <h3>

                        {formatTemp(weather.main.temp, unit)}

                        {unit === "metric" ? "°C" : "°F"}

                    </h3>

                    <p>

                        <strong>Humidity:</strong>

                        {" "}

                        {weather.main.humidity}%

                    </p>

                    <p>

                        <strong>Condition:</strong>

                        {" "}

                        {weather.weather[0].main}

                    </p>

                </div>

            )}

        </div>

    );
}