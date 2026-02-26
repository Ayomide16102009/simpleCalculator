import { question } from "readline-sync";

function main(): void {
  const firstStr: string = question("Enter first number:\n ");
  const operator: string = question("Enter operator:\n ");
  const secondStr: string = question("Enter second number:\n ");

  
}

function isNumber(str: string): boolean {
  const maybeNum = parseInt(str);  // 33 NaN
  const isNum: boolean = Boolean(!isNaN(maybeNum));
  return isNum;
}

main();