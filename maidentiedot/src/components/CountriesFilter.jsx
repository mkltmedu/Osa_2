import Country from "./Country";
import CountryInfo from "./CountryInfo";

const CountriesFilter = ({ countries, search }) => {
  const filteredCountries = countries.filter((country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  );
  if (filteredCountries.length > 10) {
    return <p>Too many matches, specify another filter</p>;
  } else if (filteredCountries.length < 10 && filteredCountries.length > 1)
    return (
      <ul>
        {filteredCountries.map((country) => (
          <Country
            key={country.cca3}
            country={country}
            forceShow={false}
            resetTrigger={search}
          />
        ))}
      </ul>
    );
  else if (filteredCountries.length === 1) {
    return (
      <ul>
        <Country
          key={filteredCountries[0].cca3}
          country={filteredCountries[0]}
          forceShow={true}
          resetTrigger={search}
        />
      </ul>
    );
  } else {
    return <p>No matches found</p>;
  }
};

export default CountriesFilter;
