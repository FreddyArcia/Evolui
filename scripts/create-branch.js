const { execSync } = require('child_process');
const readline = require('readline');

// Configurar la interfaz de lectura
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Preguntar al usuario por el nombre de la nueva rama
rl.question('Enter the name of the new branch: ', (branchName) => {
  try {
    // Cambiar a la rama dev
    execSync('git checkout dev');
    console.log('Changed to dev branch');

    // Crear la nueva rama
    execSync(`git checkout -b ${branchName}`);
    console.log(`New branch '${branchName}' created from dev`);

  } catch (error) {
    console.error('Error executing commands:', error.message);
  }

  rl.close();
});
