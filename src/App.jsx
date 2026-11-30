import './App.css';
import axios from 'axios';
import {useState} from "react";

function App() {

    const [countries, setCountries]=useState([]);
    async function fetchCountryData() {
        try {
            const result = await axios.get('https://restcountries.com/v3.1/all?fields=name,flags,population');
            setCountries(result.data);

        } catch (error) {
            console.error(error);
        }
    }

    return (
        <>
            <button type='button' onClick ={fetchCountryData}>Load data</button>
            <ul>
                {countries.map((country) => (
                    <li key={country.name.common}>
                        <img src={country.flags.svg} alt={country.flags.alt} width="30" /> {country.name.common}: {country.population} inwoners
                    </li>
                ))}
            </ul>
        </>
    )
}

export default App
