function recorrenrArray(a: string[]): string {
  a.forEach((element) => {
    console.log(`element ${element}`);
  });
  return "";
}

const vector: string[] = ["a", "b"];
recorrenrArray(vector);
