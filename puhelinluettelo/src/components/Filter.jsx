import Person from "./Person";

const Filter = ({ persons, search, deletePerson }) => {
  const filteredPersons = persons.filter((person) =>
    person.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <ul>
      {filteredPersons.map((person) => (
        <Person key={person.name} person={person} deletePerson={deletePerson} />
      ))}
    </ul>
  );
};

export default Filter;
