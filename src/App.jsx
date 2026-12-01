import './App.css';
import axios from 'axios';
import {useState} from "react";
import worldMap from './assets/world_map.png';


// Helper-functie: regio -> kleur
function getRegionColor(region) {
    switch (region) {
        case 'Africa':   return 'blue';
        case 'Americas': return 'green';
        case 'Asia':     return 'red';
        case 'Europe':   return 'yellow';
        case 'Oceania':  return 'purple';
        default:         return 'gray'; // uitzonderingen zoals Antarctic / Polar
    }
}

function App() {
    const [countries, setCountries] = useState([]);

    async function fetchCountryData() {
        try {
            const result = await axios.get(
                'https://countries.dev/countries?fields=name,flags,population,region'
            );
            // sorteer op populatie, van laag naar hoog
            const sorted = [...result.data].sort((a, b) => a.population - b.population);
            setCountries(sorted);
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <>
            <img src={worldMap} alt="Wereldkaart" className="worldmap" />

            {countries.length === 0 && (
                <button type="button" onClick={fetchCountryData}>
                    Load data
                </button>
            )}

            <ul>
                {countries.map((country) => (
                    <li key={country.name}>
                        <img src={country.flags.svg} alt={`Vlag van ${country.name}`} width="30" />
                        <strong style={{ color: getRegionColor(country.region) }}>{country.name}</strong>
                        {' '}Has a population of {country.population} people
                    </li>
                ))}
            </ul>
        </>
    );
}

export default App;
