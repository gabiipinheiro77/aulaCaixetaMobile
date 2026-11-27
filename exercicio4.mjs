function lerSensor(nome) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const valor = Math.random();
      resolve({ sensor: nome, valor });
    }, 1000);
  });
}

async function executarLeituras() {
  console.log('A iniciar leituras...');

  const leitura1 = await lerSensor('acelerômetro');
  console.log(`${leitura1.sensor}: ${leitura1.valor}`);

  const leitura2 = await lerSensor('giroscópio');
  console.log(`${leitura2.sensor}: ${leitura2.valor}`);

  const leitura3 = await lerSensor('proximidade');
  console.log(`${leitura3.sensor}: ${leitura3.valor}`);
}

executarLeituras();