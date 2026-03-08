import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Search from './components/Search'
import WeatherCard from './components/WeatherCard'


function App() {

  const [cities, setCities] = useState([])

  const handleAddCity = (city) => {
    setCities(prevCities => [...prevCities, city])
  }

  const handleRemoveCity = (cityId) => {
    setCities(prevCities => prevCities.filter(city => city.id !== cityId))
  }

  return (
    <main className="w-90/100 md:w-85/100 lg:w-8/10 mx-auto my-10 text-center border-neutral-500/70 border-2 rounded-lg p-10">
      <Header />
      <Search handleAddCity={handleAddCity} />
      {cities.length > 0 && <div className='grid grid-cols-1 md:grid-cols-2 my-5'>
        {cities.map(city => (
          <WeatherCard key={city.id} city={city} handleRemoveCity={handleRemoveCity} />
        ))}
      </div>}
    </main>
  )
}

export default App
