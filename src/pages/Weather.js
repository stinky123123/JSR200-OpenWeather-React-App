import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import List from '../Components/List';
import Searchform from '../Components/searchform';


    const Weather = () => {
    const { id } = useParams(); 

    const [city, setCity] = useState(null);
    const [weather, setWeather] = useState(null);
    // variabler för lat och lon eftersom vi behöver dem för att hitta rätt plats och väder 
    const [lat, setLat] = useState(null);
    const [lon, setLon] = useState(null);

  
    const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;

  // fetch för openweather geocoding API som hämtar stadens latitud och longitud
  // https://openweathermap.org/api/geocoding-api
    useEffect(() => {
        fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${id}&limit=1&appid=${apiKey}`)
        .then(response => response.json())
        .then(data => {
            if (data.length > 0) {
                setCity(data[0]);
                setLat(data[0].lat);
                setLon(data[0].lon);
            } else {
                console.error("No results.");
            }
        })
        .catch(error => console.error("Errorfetching city:", error));
    }, [id]);



    // hämtar openweather API för current weather, och använder lat och lon från tidigare för att hitta rätt plats/väder
    // https://openweathermap.org/current
    useEffect(() => {
        if (lat && lon) {
        fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`)
            .then(response => response.json())
            .then(data => {setWeather(data)})
            .catch(error => console.error("Error fetching weather:", error));
        }
    }, [lat, lon]);


    // variabler för visibility för att kunna toggla på/av sidebaren
    const [Visibility, setVisibility] = useState(true);
    const toggleVisibility = () => {
        setVisibility(!Visibility);
    };

    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleTimeString#using_options
    const Timestamp = (timestamp, timezone) => {
        const date = new Date((timestamp + timezone) * 1000); // omvandla UNIX till millisekunder för javascript 
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); 
    };

    return (
        <div className="weatherWrapper">

            <div className="siteBanner weatherBanner"><h1>Weather</h1></div>

            {/* sidebar som döljs med toggle, samt döljs på mobil */}
            <div className="weatherSidebar mobileHidden" style={{
                width: Visibility ? '25%' : '0',
                height: Visibility ? 'auto' : '0',
                padding: Visibility ? '20px' : '0',
                visibility: Visibility ? 'visible' : 'hidden',
                opacity: Visibility ? 1 : 0, }}>
                <List />
            </div>

            <div className="weatherSearchbar mobileView">
                <Searchform />
            </div>

            {/* En div för knappen för att visa/dölja sidebaren */}
            <div className="sidebarToggle mobileHidden">
                <button className="sidebarToggleButton" onClick={toggleVisibility} aria-label="Toggle sidebar">
                    {Visibility ? (
                        <i className="fa-solid fa-angles-left"></i>
                    ) : (
                        <i className="fa-solid fa-angles-right"></i>
                    )}
                </button>
            </div>

            <div className="weatherContent" style={{ width: Visibility ? '70%' : '95%'}}>
                {city ?  (
                <div className="weatherContainer">
                    {/*
                    <p>Weather information for ID: {id}</p>
                    <p>Latitude: {lat}</p>
                    <p>Longitude: {lon}</p>
                        */}

                    {weather?.weather?.map((item, key) => (
                        <div key={item.id}>
                            <div className="weatherFlexContainer" key={key}>
                                <div className="weatherFlexContainerImage">
                                    <img src={`https://openweathermap.org/img/wn/${item.icon}@2x.png`} alt={item.description} />
                                </div>

                                <div className="weatherFlexContainerText">
                                    <h2>{id}</h2>
                                    <h3>{item.main}</h3>
                                </div>
                            </div>

                            <div className="weatherTable">
                                <div className="weatherTableContent">
                                    <p className="weatherTableTitle">Temperature</p>
                                    <p className="weatherTableInfo">{weather.main.temp}°C</p>
                                </div>
                                <div className="weatherTableContent">
                                    <p className="weatherTableTitle">Feels like</p>
                                    <p className="weatherTableInfo">{weather.main.feels_like}°C</p>
                                </div>
                                <div className="weatherTableContent">
                                    <p className="weatherTableTitle">Wind</p>
                                    <p className="weatherTableInfo">{weather.wind.speed} m/s</p>
                                </div>
                                <div className="weatherTableContent">
                                    <p className="weatherTableTitle">Sunrise</p>
                                    <p className="weatherTableInfo">{Timestamp(weather.sys.sunrise, weather.timezone)}</p>
                                </div>
                                <div className="weatherTableContent">
                                    <p className="weatherTableTitle">Sunset</p>
                                    <p className="weatherTableInfo">{Timestamp(weather.sys.sunset, weather.timezone)}</p>
                                </div>
                            </div>

                            {/* Bortkommenterad för det inte ser bra ut på mobil
                            <table>
                                <tbody>
                                    <tr>
                                        <th>Temperature</th>
                                        <th>Feels like</th>
                                        <th>Wind</th>
                                        <th>Sunrise</th>
                                        <th>Sunset</th>
                                    </tr>
                                    <tr>
                                        <td>{weather.main.temp}°C</td>
                                        <td>{weather.main.feels_like}°C</td>
                                        <td>{weather.wind.speed} m/s</td>
                                        <td>{Timestamp(weather.sys.sunrise, weather.timezone)}</td>
                                        <td>{Timestamp(weather.sys.sunset, weather.timezone)}</td>
                                    </tr>
                                </tbody>
                            </table>*/}
                            
                            <div className="weatherFlexContainerBanner" style={{backgroundImage: `url(./weather-backgrounds/${item.icon}.webp)`}}>

                        </div>
                    </div>
                ))}

                


                {/*
                skriver ut json filen för att testa och se så att datan hämtas rätt
                <pre>{JSON.stringify(city, null, 2)}</pre>  
                <pre>{JSON.stringify(weather, null, 2)}</pre>  
                */}
            </div>
            ): (
                <div className="weatherHome">
                    <h2>Search for a location or pick a city from the list</h2>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fuga minima maxime quo excepturi quam aliquam ipsam voluptatem delectus, quas, incidunt sed qui ducimus, laboriosam velit? Perferendis, quod itaque! Vitae, enim?</p>
                </div>
                )}
            </div>

            <div className="weatherSidebar mobileView">
                <List />
            </div>
            <div className="siteBanner homeBanner"></div>
        </div>
    );
};

export default Weather;