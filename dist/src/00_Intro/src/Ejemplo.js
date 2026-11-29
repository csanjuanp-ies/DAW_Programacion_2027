import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
const rl = readline.createInterface({ input, output });
const num1 = Number(await rl.question("Primer Valor:"));
const num2 = Number(await rl.question("Segundo Valor:"));
console.log("La suma es:", num1 + num2);
rl.close();
//# sourceMappingURL=Ejemplo.js.map