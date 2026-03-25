import React, { use, useState } from 'react';
import Country from '../Country/Country';

const Countries = ({ countriesPromise }) => {
    // visited countries
    const [visitedCountries, setVisitedCountries] = useState([]);
    const handleVisitedCountries = (visitedCountry, add) => {
        if (add) {
            const newVisitedCountries = [...visitedCountries, visitedCountry];
            setVisitedCountries(newVisitedCountries)
        } else {
            const newVisitedCountries = visitedCountries.filter(country => country !== visitedCountry);
            setVisitedCountries(newVisitedCountries);
        }
    }

    const countries = (use(countriesPromise)).countries;
    return (
        <div>
            <h1>Total Countries: {countries.length}</h1>
            <h1>Visted Countries: {visitedCountries.length}</h1>
            <div className='grid'>
                {
                    countries.map(country => <Country key={country.ccn3.ccn3} country={country} handleVisitedCountries={handleVisitedCountries}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;