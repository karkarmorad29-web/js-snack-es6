const bikes = [
    {
        nome: 'Bici A',
        peso: 8
    },
    {
        nome: 'Bici B',
        peso: 6
    },
    {
        nome: 'Bici C',
        peso: 7
    }
];

let biciLeggera = bikes[0];

for (let i = 1; i < bikes.length; i++) {
    const biciCorrente = bikes[i];
    if (biciCorrente.peso < biciLeggera.peso) {
        biciLeggera = biciCorrente;
    }
}

console.log(`La bici più leggera è ${biciLeggera.nome} con un peso di ${biciLeggera.peso} kg.`);



//Creare un array di oggetti di squadre di calcio.
//Ogni squadra avrà diverse proprietà: nome, punti fatti, falli subiti.
//Il nome sarà l’unica proprietà da compilare, le altre saranno tutte settate a 0.
//Per ogni elemento dell'array, generate numeri random al posto degli 0 nelle proprietà “punti fatti” e “falli subiti”.
//Infine, creiamo un nuovo array di stringhe in cui pushiamo solo i nomi delle squadre.

const squadre = [
    {
        nome: 'Squadra A',
        puntiFatti: 0,
        falliSubiti: 0
    },
    {
        nome: 'Squadra B',
        puntiFatti: 0,
        falliSubiti: 0
    },
    {
        nome: 'Squadra C',
        puntiFatti: 0,
        falliSubiti: 0
    }
];
const nomiSquadre = [];

for (let i = 0; i < squadre.length; i++) {
    const squadraCorrente = squadre[i];
    squadraCorrente.puntiFatti = Math.floor(Math.random() * 101);
    squadraCorrente.falliSubiti = Math.floor(Math.random() * 51);
    nomiSquadre.push(squadraCorrente.nome);
}
console.log(squadre);
console.log(nomiSquadre);

//Nello snack 2, invece di pushare le stringhe, pushate un NUOVO oggetto che conterrà: il nome della squadra e i falli subiti.
const squadre2 = [
    {
        nome: 'Squadra A',
        puntiFatti: 20,
        falliSubiti: 6
    },
    {
        nome: 'Squadra B',
        puntiFatti: 10,
        falliSubiti: 4
    },
    {
        nome: 'Squadra C',
        puntiFatti: 30,
        falliSubiti: 8
    }
];
const squadreFalli = [];

for (let i = 0; i < squadre2.length; i++) {
    const squadraCorrente = squadre2[i];
    const squadraFalli = {
        nome: squadraCorrente.nome,
        falliSubiti: squadraCorrente.falliSubiti
    };
    squadreFalli.push(squadraFalli);
}
console.log(squadreFalli);




