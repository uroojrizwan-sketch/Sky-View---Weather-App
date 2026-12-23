import React from 'react'
import CurrentWeather from "../components/CurrentWeather"
import WeatherChart from "../components/WeatherChart"
import WeeklyForcast from "../components/WeeklyForcast"
import WeatherDetails from "../components/WeatherDetails"
import SunriseSunset from "../components/SunriseSunset"
import HourlyForcast from '../components/HourlyForcast'
import WeatherAlerts from '../components/WeatherAlerts'
import AirQuality from '../components/AirQuality'

const Dashboard = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
      <div className="min-w-0 grid xl:col-span-7">
        <CurrentWeather />
      </div>
      <div className="min-w-0 flex flex-col gap-4 xl:col-span-5">
        <WeatherDetails />
        <WeatherAlerts />
      </div>
      <div className="min-w-0 xl:col-span-12">
        <HourlyForcast />
      </div>
      <div className="min-w-0 xl:col-span-12">
        <WeeklyForcast />
      </div>
      <div className="min-w-0 xl:col-span-12">
        <WeatherChart />
      </div>
      <div className="min-w-0 grid xl:col-span-6">
        <AirQuality />
      </div>
      <div className="min-w-0 grid xl:col-span-6">
        <SunriseSunset />
      </div>
    </div>
  )
}

export default Dashboard
