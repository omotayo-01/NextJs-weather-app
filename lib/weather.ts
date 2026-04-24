export async function getWeather(city: string) {
  const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${"5e57c110521e1faa3f2fd1398c187244"}&units=metric`,
  );

  if (!res.ok) throw new Error("Failed to fetch weather");

  return res.json();
}
