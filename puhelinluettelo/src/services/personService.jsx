import axios from "axios";
const baseUrl = "http://localhost:3001/persons";

const getPersons = () => {
  const req = axios.get(baseUrl);
  return req.then((res) => res.data);
};

const createPerson = (newPerson) => {
  const req = axios.post(baseUrl, newPerson);
  return req.then((res) => res.data);
};

const deletePerson = (id) => {
  const req = axios.delete(`${baseUrl}/${id}`);
  return req.then((res) => res.data);
};

const updatePerson = (id, newPerson) => {
  const req = axios.put(`${baseUrl}/${id}`, newPerson);
  console.log("request in updateperson is ", req);
  console.log("with params ", id, newPerson);
  return req.then((res) => res.data);
};

export default {
  getPersons,
  createPerson,
  deletePerson,
  updatePerson,
};
