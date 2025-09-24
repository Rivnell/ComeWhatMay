import {test, expect} from '@playwright/test';

function calculateFactorial(n) {
    if (n<0) { return "Nie można obliczyć silni dla liczb ujemnych";}
    else if (n===0) {return 1;}
    else { return n * calculateFactorial(n-1);}}


test('Obliczanie silni', () => {
    const result = calculateFactorial(4); //W nawiasach podaj dowolną liczbę całkowitą, dla której chcesz obliczyć silnię
console.log (result);});
