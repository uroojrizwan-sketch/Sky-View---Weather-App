export const getSkyType = (code, isDay) => {
  if ([95, 96, 99].includes(code)) return 'storm'
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snow'
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'rain'
  if ([45, 48].includes(code)) return 'fog'
  if (code === 3) return isDay ? 'cloudy-day' : 'cloudy-night'
  return isDay ? 'clear-day' : 'clear-night'
}
