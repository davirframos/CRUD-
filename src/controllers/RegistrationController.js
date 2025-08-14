// Classe que controla as interações do usuário com o sistema
class RegistrationController {
    constructor() {
        this.factory = new PersonFactory(); 
        this.storage = new StorageManager();
        this.form = document.getElementById('personForm'); 
        this.peopleList = document.getElementById('peopleList'); 
        this.searchInput = document.getElementById('searchInput'); 
        this.formTitle = document.getElementById('formTitle'); 
        this.submitButton = document.getElementById('submitButton'); 
        this.cancelButton = document.getElementById('cancelButton'); 
        this.editingPersonId = null; 
    }

    
    init() {
        
        this.displayPeople();

        // Adiciona um ouvinte de evento para o envio do formulário
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (this.editingPersonId) {
                this.saveEditedPerson(); 
            } else {
                this.addPerson(); 
            }
        });

        // Adiciona um ouvinte de evento para o campo de busca
        this.searchInput.addEventListener('input', () => {
            this.displayPeople(); // Atualiza a lista sempre que o usuário digita
        });

        // Adiciona um ouvinte de evento para o botão de cancelar
        this.cancelButton.addEventListener('click', () => {
            this.cancelEdit(); // Cancela a edição
        });
    }

    // Adiciona uma nova pessoa ao sistema
    addPerson() {
        const name = document.getElementById('name').value;
        const birthdate = document.getElementById('birthdate').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;

        // Validação básica: verifica se todos os campos estão preenchidos
        if (!name || !birthdate || !phone || !email) {
            alert('Por favor, preencha todos os campos.');
            return;
        }

        // Cria uma nova pessoa usando a factory
        const person = this.factory.createPerson(name, birthdate, phone, email);
        this.storage.save(person); 

        // Reseta o formulário e atualiza a lista
        this.form.reset();
        this.displayPeople();
    }

    // Exibe todas as pessoas registradas na lista, aplicando o filtro de busca
    displayPeople() {
        const people = this.storage.getAll();
        const searchTerm = this.searchInput.value.toLowerCase(); 
        this.peopleList.innerHTML = ''; 

        // Filtra as pessoas com base no termo de busca (nome ou email)
        const filteredPeople = people.filter(person => 
            person.name.toLowerCase().includes(searchTerm) || 
            person.email.toLowerCase().includes(searchTerm)
        );

        // Exibe as pessoas filtradas
        filteredPeople.forEach(person => {
            const li = document.createElement('li');
            li.classList.add('person-item'); 
            li.innerHTML = `
                <div class="person-details">
                    <strong>Nome:</strong> ${person.name}<br>
                    <strong>Data de Nascimento:</strong> ${person.birthdate}<br>
                    <strong>Telefone:</strong> ${person.phone}<br>
                    <strong>Email:</strong> ${person.email}
                </div>
                <div class="action-buttons">
                    <button class="edit-btn" onclick="controller.editPerson(${person.id})">Editar</button>
                    <button class="delete-btn" onclick="controller.deletePerson(${person.id})">Deletar</button>
                </div>
            `;
            this.peopleList.appendChild(li);
        });
    }

    // Carrega os dados de uma pessoa no formulário para edição
    editPerson(id) {
        const person = this.storage.findById(id); 
        if (person) {
            // Preenche o formulário com os dados da pessoa
            document.getElementById('name').value = person.name;
            document.getElementById('birthdate').value = person.birthdate;
            document.getElementById('phone').value = person.phone;
            document.getElementById('email').value = person.email;

            // Altera o título do formulário e o texto do botão
            this.formTitle.textContent = 'Editar Pessoa';
            this.submitButton.textContent = 'Salvar Alterações';
            this.cancelButton.style.display = 'inline-block'; 
            this.editingPersonId = id; 
        }
    }

    // Salva as alterações de uma pessoa editada
    saveEditedPerson() {
        const id = this.editingPersonId;
        const updatedPerson = {
            id: id,
            name: document.getElementById('name').value,
            birthdate: document.getElementById('birthdate').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value
        };

        // Validação básica: verifica se todos os campos estão preenchidos
        if (!updatedPerson.name || !updatedPerson.birthdate || !updatedPerson.phone || !updatedPerson.email) {
            alert('Por favor, preencha todos os campos.');
            return;
        }

        // Remove a pessoa antiga e adiciona a pessoa atualizada
        let people = this.storage.getAll();
        people = people.filter(person => person.id !== id); 
        people.push(updatedPerson); 
        localStorage.setItem('people', JSON.stringify(people)); 

        
        this.cancelEdit();
        this.displayPeople();
    }

    // Cancela a edição e retorna ao modo de adição
    cancelEdit() {
        this.form.reset();
        this.formTitle.textContent = 'Adicionar Nova Pessoa';
        this.submitButton.textContent = 'Adicionar Pessoa';
        this.cancelButton.style.display = 'none'; // Esconde o botão de cancelar
        this.editingPersonId = null; 
    }

    // Deleta uma pessoa pelo ID
    deletePerson(id) {
        this.storage.delete(id); 
        this.cancelEdit(); 
        this.displayPeople(); 
    }
}

// Torna o controlador acessível globalmente para os botões e inicializa automaticamente
const controller = new RegistrationController();
window.controller = controller; // Torna o controlador acessível globalmente
controller.init(); // Chama o método init() automaticamente