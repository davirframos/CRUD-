// Classe responsável por gerenciar o armazenamento no localStorage
class StorageManager {
    constructor(key = 'people') {
        this.key = key;
    }

    // Obtém todas as pessoas armazenadas
    getAll() {
        const peopleJSON = localStorage.getItem(this.key);
        return peopleJSON ? JSON.parse(peopleJSON) : [];
    }

    // Salva uma nova pessoa no localStorage
    save(person) {
        const people = this.getAll();
        people.push(person);
        localStorage.setItem(this.key, JSON.stringify(people));       
    }

    // Busca uma pessoa pelo ID
    findById(id) {
        const people = this.getAll();
        return people.find(person => person.id === id);
    }

    // Busca pessoas pelo nome (parcial)
    findByName(name) {
        const people = this.getAll();
        return people.filter(person => person.name.toLowerCase().includes(name.toLowerCase()));
    }

    // Deleta uma pessoa pelo ID
    delete(id) {
        let people = this.getAll();
        people = people.filter(person => person.id !== id);
        localStorage.setItem(this.key, JSON.stringify(people));        
    }
}