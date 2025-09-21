import fs from "fs";
import path from "path";

const inputPath = path.join("data", "input.txt");
const outputPath = path.join("data", "output.txt");

let FileContent = [];

try {
  const data = fs.readFileSync(inputPath, "utf8");
  FileContent = data.split("\n");
  console.log("Файл успешно прочитан");
} catch (err) {
  console.log(FileContent);
  console.error("Ошибка при чтении файла:", err);
}

FileContent.sort((a, b) => {
  // Убираем только пробелы по краям, но не трогаем знаки препинания
  let wordsA = a.trim().split(/\s+/);
  let wordsB = b.trim().split(/\s+/);

  let thirdA = wordsA[2] || "";
  let thirdB = wordsB[2] || "";

  if (thirdA < thirdB) return -1;
  if (thirdA > thirdB) return 1;

  let fourthA = wordsA[3] || "";
  let fourthB = wordsB[3] || "";

  if (fourthA < fourthB) return -1;
  if (fourthA > fourthB) return 1;
  return 0;
});

console.log(FileContent.join("\n"));

fs.writeFile(outputPath, FileContent.join("\n"), "utf8", (err) => {
  if (err) {
    console.error("Ошибка при записи файла:", err);
  } else {
    console.log("✅ Результат записан в:", outputPath);
  }
});