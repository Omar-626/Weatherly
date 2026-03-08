import { useEffect, useState } from "react"

function Search({ handleAddCity }) {

    const [query, setQuery] = useState("")
    const [searchedCities, setSearchedCities] = useState([])

    const handleSearch = (q) => {
        setQuery(q)
    }
    const trimmedQuery = query.trim()

    useEffect(() => {
        const timeout = setTimeout(() => {
            const filterCities = async () => {
                if (trimmedQuery.length >= 2) {
                    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${trimmedQuery}`)
                    const data = await response.json()
                    setSearchedCities(data.results ?? [])
                } else {
                    setSearchedCities([])
                }
            }
            filterCities()
        }, 300)

        return () => clearTimeout(timeout)

    }, [trimmedQuery])

    const handleSelectingCity = (city) => {
        handleAddCity(city)
        setQuery('')
        setSearchedCities([])
    }



    return (
        <div className="mt-8">
            <input
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                type="text"
                placeholder="Search a City"
                className="text-xl mx-auto block w-[80%] rounded-xl border border-neutral-500/70 bg-neutral-900/30 px-5 py-3 text-neutral-100 placeholder:text-neutral-400 outline-none transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-gray-500 hover:bg-neutral-900/45 hover:shadow-[0_0_0_4px_rgba(107,114,128,0.12)] focus:-translate-y-0.5 focus:border-gray-700 focus:bg-neutral-900/55 focus:shadow-[0_0_0_3px_rgba(107,114,128,0.10)]"
            />
            {searchedCities.length > 0 && <div className="text-lg flex flex-col gap-2 text-left w-8/10 mx-auto p-3 border border-gray-300/30 rounded-sm">
                {searchedCities.map((city, index) => {
                    { city, city.country === "Israel" ? city.country = "Palestine" : !city.country ? city.country = "Paelstine" : city.country }
                    return (
                        <div onClick={() => handleSelectingCity(city)}
                            className={`pb-2 ${index !== searchedCities.length - 1 ? "border-b border-gray-300/20" : ""}
                        hover:-translate-y-0.5 hover:border-gray-500 hover:bg-neutral-900/50
                        transition-all duration-300 ease-out pl-2 cursor-pointer rounded-sm`}
                            key={city.id}>{city.name}, {city.country}
                        </div>
                    )
                })}
            </div>}
        </div>
    )
}

export default Search
