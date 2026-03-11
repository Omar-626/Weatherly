import { useEffect, useState } from 'react'
import Header from './components/Header'
import Search from './components/Search'
import WeatherCard from './components/WeatherCard'


function App() {

  const savedCities = JSON.parse(localStorage.getItem("cities")) || []

  const [cities, setCities] = useState(savedCities)

  const handleAddCity = (city) => {
    setCities(prevCities => {
      if (!city?.id) return prevCities
      if (prevCities.some(existing => existing.id === city.id)) return prevCities
      return [...prevCities, city]
    })
  }

  const handleRemoveCity = (cityId) => {
    setCities(prevCities => prevCities.filter(city => city.id !== cityId))
  }

  useEffect(() => {
    localStorage.setItem("cities", JSON.stringify(cities))
  }, [cities])

  return (
    <main className="overflow-hidden w-[94%] max-[399px]:w-[97%] md:w-85/100 lg:w-8/10 mx-auto my-4 max-[399px]:my-2 md:my-10 text-center p-4 max-[399px]:p-2 sm:p-6 md:p-10">
      <Header />
      <Search handleAddCity={handleAddCity} selectedCityIds={cities.map(city => city.id)} />
      {cities.length > 0 && <div className='grid grid-cols-1 md:grid-cols-2 my-5'>
        {[...cities].reverse().map(city => (
          <WeatherCard key={city.id} city={city} handleRemoveCity={handleRemoveCity} />
        ))}
      </div>}
    </main>
  )
}

export default App
