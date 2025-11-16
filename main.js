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
