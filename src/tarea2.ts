class Animal {
    sonar(): void {
        console.log("El animal está sonando.");
    }
}

class Perro extends Animal {
    sonar(): void {
        console.log("El perro está ladrando.");
    }
}

class Gato extends Animal {
    sonar(): void {
        console.log("El gato está maullando.");
    }
}

const animales: Animal[] = [
    new Perro(),
    new Gato(),
    new Animal(),
];

animales.forEach(animal => {
    animal.sonar();
});
