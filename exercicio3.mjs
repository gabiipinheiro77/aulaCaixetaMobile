import { Smartphone } from './smartphone.mjs';

const celular = new Smartphone('Redmi Note 13', 'Android', ['infravermelho', 'acelerômetro', 'giroscópio']);

console.log(celular.descricao());
console.log('Tem infravermelho?', celular.temSensor('infravermelho'));
