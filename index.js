const logic = require("logicjs");
const { lvar, run, eq, and, or } = logic;

const heroe = lvar("heroe");
const aliado = lvar("aliado");
const enemigo = lvar("enemigo");
const aprendiz = lvar("aprendiz");
const mentor = lvar("mentor");

function esAliado(x, y) {
    return or(
        and(eq(x, "Batman"), eq(y, "Robin")),
        and(eq(x, "Iron Man"), eq(y, "Spider-Man")),
        and(eq(x, "Wonder Woman"), eq(y, "Superman"))
    );
}

function esEnemigo(x, y) {
    return or(
        and(eq(x, "Batman"), eq(y, "Joker")),
        and(eq(x, "Spider-Man"), eq(y, "Green Goblin")),
        and(eq(x, "Superman"), eq(y, "Lex Luthor"))
    );
}

function esMentor(x, y) {
    return or(
        and(eq(x, "Batman"), eq(y, "Robin")),
        and(eq(x, "Iron Man"), eq(y, "Spider-Man"))
    );
}

console.log("Aliados de Batman:");
console.log(run(aliado, esAliado("Batman", aliado)));

console.log("\nEnemigos de Superman:");
console.log(run(enemigo, esEnemigo("Superman", enemigo)));

console.log("\n¿Quién es mentor de Spider-Man?");
console.log(run(mentor, esMentor(mentor, "Spider-Man")));

console.log("\nTodos los pares héroe-aliado:");
console.log(run([heroe, aliado], esAliado(heroe, aliado)));
