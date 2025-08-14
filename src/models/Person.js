// Classe que representa uma pessoa com os dados cadastrais
class Person {
    constructor(name, birthdate, phone, email) {
        this.name = name;
        this.birthdate = birthdate;
        this.phone = phone;
        this.email = email;
        this.id = Date.now(); // ID único baseado no timestamp
    }
}