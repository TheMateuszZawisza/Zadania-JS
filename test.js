// # Zad. 1
// # Napisz program, który doda do siebie dwie liczby: 12 i 8.
let a = 12;
let b = 8;
let suma = 20;
//console.log(suma);


// # Zad. 2
// # Oblicz różnicę między liczbą 50 a 23.
let a2 = 50;
let b2 = 23;
let roznica = a2 - b2;
//console.log(roznica);

// # Zad. 3
// # Pomnóż liczbę 7 przez 9 i wypisz wynik.
let a3 = 7;
let b3 = 9;
let iloczyn = a3 * b3;
//console.log(iloczyn);

// # Zad.4
// # Podziel liczbę 20 przez 5 i wypisz wynik.
let a4 = 20;
let b4 = 5;
let iloraz = a4 / b4;
//console.log(iloraz);

// # Zad. 5
// # Przy pomocy ternary operator sprawdź czy liczba -20 jest "dodatnia" lub "ujemna".
let liczba = -20;
let check = (liczba > 0) ? "dodatnia" : "ujemna" ;

// # Zad. 6
// # Oblicz resztę z dzielenia liczby 29 przez 5.
let a5 = 29;
let b5 = 5;
let reszta = 29%5;
//console.log(reszta);


// # Zad. 7
// # Podnieś liczbę 3 do potęgi 4.
let liczba2 =  3;
let potega = 4;
let wynik = liczba2 ** potega;
//console.log(wynik);

// # Zad. 8
// # Sprawdź, czy liczby 10 i 15 są sobie równe.
let liczba3 = 10;
//console.log(liczba3 == 15);

// # Zad.9
// # Sprawdź, czy liczby 20 i 25 są różne.
//console.log(20 != 25);


// # Zad. 10
// # Sprawdź, czy liczba 18 jest większa od liczby 12.
//console.log(18 > 12);

// # Zad. 11
// # Sprawdź, czy liczba 5 jest mniejsza od liczby 9.
//console.log(5 < 9);

// # Zad. 12
// # Sprawdź, czy liczba 15 jest większa lub równa liczbie 15.
//console.log(15>=15);

// # Zad. 13
// # Sprawdź, czy liczba 8 jest mniejsza lub równa liczbie 10.
//console.log(8 <= 10);

// # Zad. 14
// # Sprawdź, czy liczba 5 jest większa od 2 i mniejsza od 10.
//console.log(5 > 2 && 5 < 10);

// # Zad. 15
// # Sprawdź, czy liczba 8 jest mniejsza od 5 lub większa od 6.
//console.log(8 < 5 || 5 > 6);

// # Zad. 16
// # Sprawdź, czy liczba 3 nie jest większa od 5.
//console.log(5 > 3);

// # Zad. 17
// # Przy pomocy operatora przypisania, zwiększ wartość liczby 10 o 5.
let x = 10;
//console.log(x += 5);

// # Zad. 18
// # Przy pomocy operatora przypisania, zmniejsz wartość liczby 20 o 7.
let x2 = 20;
//console.log(x2 -= 7);

// # Zad. 19
// # Połącz dwa napisy: "Cześć, " i "Świecie!".
let frist = "Cześć";
let second = "Świecie";
//console.log(frist + " " + second);

// # Zad. 20
// const first = 10;
// const array = [20, 30, 40, 50];
function showFirstAndOthers(one, ...two) {
    //console.log("Pierwszy element:", one);
   //console.log("Pozostałe elementy:", two);
}


// Dla podanych wartośći, przy pomocy operatora rest, stwórz nową zmienną i przypisz do niej
// podane wyżej wartości.

// # Zad. 21
// # Napisz program, który sprawdzi, czy dwie zmienne a i b wskazują na ten sam obiekt.
let A =[1,2,3];
let B =[...A,4,5];
//console.log(B);


// # Zad. 22
// # Podstaw wartość domyślną w zmiennej result, jeśli zmienna test jest null lub undefined:

 const test = null;
 const result = 2; 
//console.log(test ?? result);

// # Zad. 23
// # Przesuń cyfrę 4 o dwa bity w lewo.
//console.log(4 << 2);

// # Zad. 24
// # Przesuń liczbę 16 o jeden bit w prawo.
//console.log(16 >> 1)

// # Zad. 25
// # Sprawdź, czy liczba 50 jest równa liczbie 55.
//console.log(50 == 55);

// # Zad. 26
// # Sprawdź, czy liczba 51 jest różna od liczby 37.
//console.log(51 != 37);