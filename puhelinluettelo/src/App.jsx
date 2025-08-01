import { useState, useEffect } from "react";
import "./app.css";
import axios from "axios";
import personService from "./services/personService";
import Filter from "./components/Filter";
import AddPersonForm from "./components/AddPersonForm";
import FilterForm from "./components/FilterForm";

const App = () => {
  //Tallentaa tiedot
  const [persons, setPersons] = useState([]);
  //Input kentät tila (state)
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [search, setSearch] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  //Käsittelee GET kutsun palvelimelta
  const getPersons = () => {
    personService.getPersons().then((res) => {
      setPersons(res);
    });
  };

  useEffect(getPersons, []);

  //Error message komponentti
  const NotifyError = ({ message }) => {
    if (message === null || message === "") {
      return null;
    }
    return <div className="error">{message}</div>;
  };

  const changeError = (content) => {
    setErrorMessage(content);
    setTimeout(() => {
      setErrorMessage(null);
    }, 5000);
  };

  //PUT METODI
  const putPerson = () => {
    if (
      window.confirm(
        `${newName} is already added to phonebook, replace the older number with a new one?`
      )
    ) {
      let existingPerson = persons.find((p) => p.name === newName);
      const updatedPerson = { ...existingPerson, number: newNumber };
      changeError(`Updated ${updatedPerson.name}`);
      personService
        .updatePerson(existingPerson.id, updatedPerson)
        .then(() => {
          setPersons(
            persons.map((person) =>
              person.id !== updatedPerson.id ? person : updatedPerson
            )
          );
        })
        .catch((error) => {
          changeError(
            `Information of ${updatedPerson.name} is already being modified`
          );
        });
    }
  };

  //POST METODI
  const postPerson = (event) => {
    event.preventDefault();
    const personObject = {
      name: newName, //Nimi on input kentän nykyinen tila
      number: newNumber,
    };
    const found = persons.some((person) => person.name === newName);
    console.log("found ", found);

    if (found) {
      putPerson(); //Kutsutaan put metodia.
    } else {
      console.log("create Person kutsuttu");
      personService
        .createPerson(personObject)
        .then((res) => {
          //Lisätään henkilöt - taulukkoon uusi henkilö
          setPersons(persons.concat(res));
          changeError(`Added ${personObject.name}`);
        })
        .catch((error) => {
          changeError(
            `Information of ${personObject.name} has already been added to the server`
          );
        });
    }
    setNewName("");
    setNewNumber("");
  };

  //DELETE metodi
  const deletePerson = (id, name) => {
    if (window.confirm(`Delete ${name}?`)) {
      changeError(`Deleted ${name}`);
      personService
        .deletePerson(id)
        .then(() => {
          setPersons(persons.filter((p) => p.id !== id));
        })
        .catch((error) => {
          changeError(
            `Information of ${name} has already been removed from the server`
          );
        });
    }
  };

  //Reagoi input kentän muutoksiin
  const handleInputChange = (event) => {
    setNewName(event.target.value);
  };

  const handleNumberChange = (event) => setNewNumber(event.target.value);

  const handleSearchChange = (event) => setSearch(event.target.value);

  return (
    <div>
      <h2>Phonebook</h2>
      <NotifyError message={errorMessage} />
      <FilterForm search={search} handleSearchChange={handleSearchChange} />
      <AddPersonForm
        newName={newName}
        newNumber={newNumber}
        handleInputChange={handleInputChange}
        handleNumberChange={handleNumberChange}
        addPerson={postPerson}
      />
      <h2>Numbers</h2>
      <Filter persons={persons} search={search} deletePerson={deletePerson} />
    </div>
  );
};

export default App;
