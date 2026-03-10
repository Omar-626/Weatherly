import { useEffect, useState } from "react"

function Search({ handleAddCity, selectedCityIds = [] }) {

    const [query, setQuery] = useState("")
    const [searchedCities, setSearchedCities] = useState([])
    const [activeIndex, setActiveIndex] = useState(-1)

    const handleSearch = (q) => {
        setQuery(q)
        setActiveIndex(-1)
    }
    const trimmedQuery = query.trim()

    useEffect(() => {
        const timeout = setTimeout(() => {
            const filterCities = async () => {
                if (trimmedQuery.length >= 2) {
                    try {
                        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${trimmedQuery}`)
                        const data = await response.json()
                        setSearchedCities(data.results ?? [])
                    } catch (error) {
                        console.error("Failed to fetch searched cities:", error)
                    }
                } else {
                    setSearchedCities([])
                }
            }
            filterCities()
        }, 300)

        return () => clearTimeout(timeout)

    }, [trimmedQuery])

    useEffect(() => {
        if (activeIndex >= searchedCities.length) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setActiveIndex(-1)
        }
    }, [searchedCities, activeIndex])

    const handleSelectingCity = (city) => {
        if (!city?.id || selectedCityIds.includes(city.id)) {
            setQuery('')
            setSearchedCities([])
            setActiveIndex(-1)
            return
        }
        handleAddCity(city)
        setQuery('')
        setSearchedCities([])
        setActiveIndex(-1)
    }

    const isFullCityMatch = (cityName) => cityName?.toLowerCase() === trimmedQuery.toLowerCase()

    const handleInputKeyDown = (e) => {
        if (e.key === "ArrowDown" && searchedCities.length > 0) {
            e.preventDefault()
            setActiveIndex((prev) => (prev + 1) % searchedCities.length)
            return
        }

        if (e.key === "ArrowUp" && searchedCities.length > 0) {
            e.preventDefault()
            setActiveIndex((prev) => (prev <= 0 ? searchedCities.length - 1 : prev - 1))
            return
        }

        if (e.key === "Enter" && searchedCities.length > 0) {
            e.preventDefault()

            if (activeIndex >= 0) {
                handleSelectingCity(searchedCities[activeIndex])
                return
            }

            const firstCity = searchedCities[0]
            if (isFullCityMatch(firstCity.name)) {
                handleSelectingCity(firstCity)
            }
        }
    }

    const getCityCountry = (city) => {
        if (city.country === "Israel") return "Palestine"
        return city.country || "Palestine"
    }


    return (
        <div className="mt-5 max-[399px]:mt-3 md:mt-8">
            <input
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                onKeyDown={handleInputKeyDown}
                type="text"
                placeholder="Search a City"
                className="text-lg max-[399px]:text-base md:text-xl mx-auto block w-full sm:w-[90%] md:w-[80%] rounded-xl border border-neutral-500/70 bg-neutral-900/30 px-3 max-[399px]:px-2 sm:px-4 md:px-5 py-2 max-[399px]:py-1.5 md:py-3 text-neutral-100 placeholder:text-neutral-400 outline-none transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-gray-500 hover:bg-neutral-900/45 hover:shadow-[0_0_0_4px_rgba(107,114,128,0.12)] focus:-translate-y-0.5 focus:border-gray-700 focus:bg-neutral-900/55 focus:shadow-[0_0_0_3px_rgba(107,114,128,0.10)]"
            />
            {searchedCities.length > 0 && <div className="text-base max-[399px]:text-sm md:text-lg flex flex-col gap-1 md:gap-2 text-left w-full sm:w-[90%] md:w-8/10 mx-auto p-2 max-[399px]:p-1.5 md:p-3 border border-gray-300/30 rounded-sm">
                {searchedCities.map((city, index) => {
                    return (
                        <div onClick={() => handleSelectingCity(city)}
                            onMouseEnter={() => setActiveIndex(index)}
                            className={`pb-2 ${index !== searchedCities.length - 1 ? "border-b border-gray-300/20" : ""}
                        ${index === activeIndex ? "bg-neutral-900/50 border-gray-500" : ""}
                        hover:-translate-y-0.5 hover:border-gray-500 hover:bg-neutral-900/50
                        transition-all duration-300 ease-out pl-2 max-[399px]:pl-1 cursor-pointer rounded-sm`}
                            key={city.id}>{city.name}, {getCityCountry(city)}
                        </div>
                    )
                })}
            </div>}
        </div>
    )
}

export default Search
