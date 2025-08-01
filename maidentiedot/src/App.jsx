import { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";
import countriesService from "./services/countries";
import Country from "./components/Country";
import CountryInfo from "./components/CountryInfo";
import CountriesFilter from "./components/CountriesFilter";

function App() {
  const [Countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    countriesService.getAll().then((res) => {
      setCountries(res);
    });
  }, []);

  const handleSearchChange = (event) => setSearch(event.target.value);

  return (
    <>
      <div>
        <h1>Country search</h1>
        <form>
          <div>
            Find countries
            <input
              value={search}
              placeholder="Type country here.."
              onChange={handleSearchChange}
            ></input>
          </div>
        </form>
      </div>
      <CountriesFilter countries={Countries} search={search} />
      <div></div>
    </>
  );
}

export default App;
