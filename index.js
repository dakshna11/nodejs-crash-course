import superHero from './super-hero.js';

const hero = new superHero('Batman');
console.log(hero.getName());
hero.setName('Superman');
console.log(hero.getName());

const newSuperHero = new superHero('Wonder Woman');
console.log(newSuperHero.getName());