// Fábrica para criar objetos do tipo Person
class PersonFactory {
    createPerson(name, birthdate, phone, email) {     
        return new Person(name, birthdate, phone, email); 
    }
}