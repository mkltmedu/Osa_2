import CountryInfo from "./CountryInfo";
import { useState, useEffect } from "react";

const Country = ({ country, forceShow, resetTrigger }) => {
  const [showInfo, setShowInfo] = useState(false);
  useEffect(() => {
    if (!forceShow) {
      setShowInfo(false);
    }
  }, [resetTrigger]);

  useEffect(() => {
    if (forceShow) {
      setShowInfo(true);
    }
  }, [forceShow]);

  return (
    <li>
      {country.name.common}
      <button
        type="button"
        onClick={() => {
          console.log(`Clicked show in ${country.name.common}`);
          setShowInfo(!showInfo);
        }}
      >
        {showInfo ? "Hide" : "Show"}
      </button>
      {showInfo && <CountryInfo country={country} />}
    </li>
  );
};

export default Country;
