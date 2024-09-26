const { execSync } = require('child_process');
const readline = require('readline');

// Configurar la interfaz de lectura
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Preguntar al usuario por el nombre de la nueva rama
rl.question('Ingrese el nombre de la nueva rama: ', (branchName) => {
  try {
    // Cambiar a la rama dev
    execSync('git checkout dev');
    console.log('Cambiado a la rama dev');

    // Crear la nueva rama
    execSync(`git checkout -b ${branchName}`);
    console.log(`Nueva rama '${branchName}' creada a partir de dev`);

  } catch (error) {
    console.error('Error ejecutando los comandos:', error.message);
  }

  rl.close();
});
