/* Crea un oggetto agenda con una proprietà che comprenda una lista di contatti con un nome e un numero di telefono, ed abbia diverse funzionalità tra cui:

-mostrare tutti i contatti dell’agenda
-mostrare un singolo contatto
-eliminare un contatto dall’agenda
-aggiungere un nuovo contatto

Extra:
-modificare un contatto esistente  

Se non riesci a fare l'extra in autonomia, puoi visionare il video-selfwork associato a questa esercitazione.

Suggerimento:

let rubrica = {
'contacts': [
{'nome': 'Nicola', 'telefono': '3331111111'},
{'nome': 'Lorenzo', 'telefono': '3332222222'},
{'nome': 'Paola', 'telefono': '3333333333'},
{'nome': 'Jenny', 'telefono': '3334444444'}
],
...
} */


let name;
let number;
let check;


let rubrica = {
  contacts : [
    {name: `Domenico`, number: 3334465786},
    {name: `Pasquale`, number: 3326578324},
    {name: `Elio`, number: 3344876265},
    {name: `Osvaldo`, number: 3356786576},
  ],
  
  showAll : function(){
    this.contacts.forEach((contact, i) => 
      console.log(`${i + 1}. Nome: ${contact.name}, Numero: ${contact.number}`));
    
  },
  
  showOne : function(name){
    let contact = this.contacts.find(contact => contact.name.toLowerCase() === name.toLowerCase());
    if (contact) {
      console.log(`Nome: ${contact.name}, Numero: ${contact.number}`);
    } else {
      console.log(`Contatto con nome "${name}" non trovato.`);
    }
  },
  
  removeContact : function(name){
    let contactrm = this.contacts.find(contactrm => contactrm.name.toLowerCase() === name.toLowerCase());
    
    if (contactrm) {
      let index = this.contacts.indexOf(contactrm);
      this.contacts.splice(index, 1);
    } else {
      console.log(`Contatto con nome "${name}" non trovato.`);
    }
  },
  
  addContact : function(name, number) {
    this.contacts.push({name, number});
  },
  
  editContact : function(name, newNumber) {
    let contact = this.contacts.find(contact => contact.name.toLowerCase() === name.toLowerCase());
    
    if(contact) {
      contact.number = newNumber;
    } else {
      console.log(`Contatto con nome "${name}" non trovato.`);
    }
  }
  
  
}

do {
  
  let input = prompt(`Digita 1 per cercare un contatto. \nDigita 2 per eliminare un contatto.\nDigita 3 per aggiungere un contatto.\nDigita 4 per modificare un contatto.`);

  if (input === null) {
    check = null;
    console.log(`Operazione annullata`);
  } else {
    check = Number(input);
  }

  if(check !== null) {
  
  switch (check) {
    case 1:
    rubrica.showOne(prompt(`Inserisci il contatto da cercare.`));
    break;
    
    case 2:
    name = prompt(`Inserisci il nome del contatto`);
    number = prompt(`Inserisci il numero del contatto`);
    rubrica.removeContact(name, number);
    break;
    
    case 3:
    name = prompt(`Inserisci il nome del contatto`);
    number = prompt(`Inserisci il numero del contatto`);
    rubrica.addContact(name, number);
    break;
    
    case 4:
    name = prompt(`Inserisci il nome del contatto da modificare`);
    number = prompt(`Inserisci il nuovo numero del contatto`);
    rubrica.editContact(name, number);
    break;
  }
  
  rubrica.showAll();
  } 
  
} while (check !== null);








