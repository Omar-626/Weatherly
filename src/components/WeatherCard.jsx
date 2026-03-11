import { useEffect, useState } from "react"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRectangleXmark } from '@fortawesome/free-regular-svg-icons'

const weatherCodes = {
    0: { description: "Clear sky", icon: "☀️" },
    1: { description: "Mainly clear", icon: "🌤️" },
    2: { description: "Partly cloudy", icon: "⛅" },
    3: { description: "Overcast", icon: "☁️" },

    45: { description: "Fog", icon: "🌫️" },
    48: { description: "Fog", icon: "🌫️" },

    51: { description: "Light drizzle", icon: "🌦️" },
    53: { description: "Drizzle", icon: "🌦️" },
    55: { description: "Heavy drizzle", icon: "🌧️" },

    61: { description: "Light rain", icon: "🌦️" },
    63: { description: "Rain", icon: "🌧️" },
    65: { description: "Heavy rain", icon: "🌧️" },

    80: { description: "Rain showers", icon: "🌦️" },
    81: { description: "Heavy rain showers", icon: "🌧️" },

    95: { description: "Thunderstorm", icon: "⛈️" }
}

function getWindDirection(deg) {
    const directions = [
        "North",
        "North-East",
        "East",
        "South-East",
        "South",
        "South-West",
        "West",
        "North-West"
    ]

    const index = Math.round(deg / 45) % 8
    return directions[index]
}

function WeatherCard({ city, handleRemoveCity }) {
    const [weather, setWeather] = useState({})
    const [isLoading, setIsLoading] = useState(false)

    const weatherCode = weather.current_weather?.weathercode
    const weatherInfo = weatherCodes[weatherCode]

    const fetchCityWeather = async (city, { showLoader = false } = {}) => {
        try {
            if (showLoader) setIsLoading(true);
            const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current_weather=true`)
            const data = await response.json()
            setWeather(data)
        } catch (error) {
            console.error("Failed to fetch city weather:", error)
        } finally {
            setIsLoading(false)
        }
    }



    const currentWeather = weather.current_weather
    const temperature = currentWeather?.temperature
    const windSpeed = currentWeather?.windspeed
    const windDirection = currentWeather?.winddirection


    useEffect(() => {
        fetchCityWeather(city, { showLoader: true })

        const intervalId = setInterval(() => {
            fetchCityWeather(city)
        }, 60000);

        return () => clearInterval(intervalId)
    }, [city]);

    const handleClickDelete = () => {
        handleRemoveCity(city.id)
    }

    const getCityCountry = (city) => {
        if (city.country === "Israel") return "Palestine"
        return city.country || "Palestine"
    }



    return (
        <div className="text-left p-3 max-[399px]:p-2 sm:p-4 md:p-5 flex flex-col gap-1 md:gap-2 rounded-md border border-gray-300/50 m-2 max-[399px]:m-1 sm:m-3 md:m-5">
            <div className="flex justify-between">
                <h2 className="text-lg max-[399px]:text-base md:text-xl font-semibold">{city.name}, {getCityCountry(city)}</h2>
                <span onClick={handleClickDelete}
                    className="text-lg max-[399px]:text-base md:text-xl hover:text-red-500 transition-all duration-300" ><FontAwesomeIcon icon={faRectangleXmark} /></span>
            </div>

            {isLoading ? (
                <div className="animate-pulse space-y-3">
                    <div className="h-8 md:h-10 w-28 md:w-36 rounded bg-neutral-700/50" />
                    <div className="h-5 md:h-6 w-40 md:w-48 rounded bg-neutral-700/40" />
                    <div className="h-4 md:h-5 w-56 md:w-64 rounded bg-neutral-700/30" />
                </div>
            ) : (
                <>
                    <p className="text-3xl max-[399px]:text-2xl md:text-4xl font-bold text-white">
                        {typeof temperature === "number" ? `${Math.round(temperature)} °C` : "--"}
                    </p>
                    <p className="text-base max-[399px]:text-sm md:text-lg font-semibold">
                        {weatherInfo?.description ?? "Unknown weather"} <span className="text-xl max-[399px]:text-lg md:text-2xl">{weatherInfo?.icon ?? ""}</span>
                    </p>
                    <p className="text-sm max-[399px]:text-xs md:text-md text-[#9a9a9a]">
                        Wind Speed: <span className="font-semibold text-white">{typeof windSpeed === "number" ? Math.round(windSpeed) : "--"}</span> km/h |
                        Wind direction: <span className="font-semibold text-white">{typeof windDirection === "number" ? getWindDirection(windDirection) : "--"}</span> ({typeof windDirection === "number" ? Math.round(windDirection) : "--"}°)
                    </p>
                </>
            )}
        </div>
    )
}

export default WeatherCard
