let persona = {

    nome : 'Simone',
    cognome : 'Mandorlini',
    età : 40,
    saluta : function(){

        console.log(`Ciao a tutti mi chiamo ${this.nome} ${this.cognome}`);
        
    }
}

console.log(persona);

persona.saluta();
