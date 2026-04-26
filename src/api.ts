import { weatherSchema } from "./schemas/weatherSchemas.ts"

const API_KEY = import.meta.env.VITE_API_KEY

export async function getWeather({lat, lon}: {lat: number, lon:number}) {
     const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
  )
   // const res = await fetch(`https://api.openweathermap.org/alerts/1.0?location={"type":"Polygon","coordinates":[[[lon=${lon},lat=${lat}]...]]}&units=imperial&exclude=minutely,alerts&appid=${API_KEY}`)
    const data = await res.json()
    return weatherSchema.parse(data)  // Get API data, check it, then return it only if it is valid.”
}