import React, { useState } from 'react';
import './Country.css'

const Country = ({ country, handleVisitedCountries }) => {
    // console.log(country.name.common);
    const image = country.flags.flags.png;
    const name = country.name.official;
    const capital = country.capital.capital;
    const continents = country.continents.continents;
    const population = country.population.population;

    const [visited, setVisited] = useState(false);
    const handleClick = () => {
        if (visited) {
            setVisited(false);
            handleVisitedCountries(country, false)
        } else {
            setVisited(true);
            handleVisitedCountries(country, true)
        }
    }
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={image} alt=""></img>
            <div >
                <h3>{name}</h3>
                <p>Capital: {capital}</p>
                <p>Continents: {continents}</p>
                <p>Population: {population}</p>
                <button onClick={handleClick}>
                    {
                        visited ? 'VISITED' : 'NOT VISITED'
                    }
                </button>
            </div>
        </div>
    );
};

export default Country;