// 1-masla

// function capitalizeWords(str) {
//     let words = str.split(" ");

//     let kattawords = words.map(kattaword => {
//         if (kattaword.length === 0) return "";
//         return kattaword[0].toUpperCase() + kattaword.slice(1).toLowerCase();
//     });

//     return kattawords.join(" ");
// }
// console.log(capitalizeWords("salom dunyo"));

// 2-masala

// function toUpperNames(names) {
//     let name = names.map(ism => ism.toUpperCase());
//     return name;
// }
// let names = ["asror", "sardor"];
// console.log(toUpperNames(names));

// 3-masla

// function countPositive(numbers) {
//     let number = numbers.filter( num => num > 0)
//     let lengths = number.length
//     return lengths
// }
// console.log(countPositive([1, -3, 4, 0, 6]));

// 4-masala

// function removeSpaces(str) {
//   let start = str.trim();
//   let finish = start.replaceAll(" ","")
//   return start;
// }

// let word = "    Assalomu alaukum    ";

// console.log(removeSpaces(word));

// 5-masala

// function hasEvenNumber(arr) {
//     let couple = arr.some(son => son%2==0);
//     return couple
// }
// const sonlar = [1,2,3,4,5,6,]
// console.log(hasEvenNumber(sonlar));

// 6-masala

// function removeZeros(arr) {
//     let result = arr.filter(res => res !== 0);
//     return result
// }
// let number =[0,2,0,25,40]
// console.log(removeZeros(number));

// 7-masal

// function reverseWords(text) {
//     let words = text.split(" ");
//     let reversedWords = words.map(word => word.split("").reverse().join(""));
//     return reversedWords.join(" ");
// }
// console.log(reverseWords("salom dunyo"));

// 8-masala

// function threeLetterWords(words) {
//     let result = words.filter(soz => soz.length ===3)
//     return result
// }
//  let soz =['ali', 'vali', 'Azizbek', 'azi']
//  console.log(threeLetterWords(soz));

// 9-masala

// function doubleNumbers(numbers) {
//     return numbers.map(natija => natija *2)

// }
// let sonlar = [2,3,5,6]
// console.log(doubleNumbers(sonlar));

// 10-masala

// function splitChars(str) {
//     return str.split("")
// }
// let words='Olmaxon'
// console.log(splitChars(words));

// 11-masala

// function onlyIntegers(arr) {
//     return arr.filter(Number.isInteger)
// }

// const sonlar = [1.5, 2, 3.1, 4]
// console.log(onlyIntegers(sonlar));

// 12-masala

// function addIndex(arr) {
//     return arr.map((value, index) => value+index )
// }

// let sonlar =[20,40,60,80,100]
// console.log(addIndex(sonlar));

// 13-masala

// function countA(str) {
//     let lower = str.toLowerCase();
//     let letters = lower.split("");
//     let count = letters.filter(harf => harf === 'a').length;
//     return count;
// }
// let matn = "Assalomu Alaykum";
// console.log(countA(matn));

// 14-masala

// function getInitials(str) {
//     let splitt= str.split(" ")
//     let mapp = splitt.map(words => words[0])
//     let joinn = mapp.join('')
//     return joinn
// }
// let worss="Olmaxon uyiga borish uchun yaqin yol qidiryabdi"
// console.log(getInitials(worss));

// 15-masala

// function flattenArray(arr) {
//     let result = arr.flat()
//     return result
// }
// console.log(flattenArray([1, [2, [[2,[9,8]]]], [4, 5]]));

// 17-masala

// function extractNumbers(str) {
//     let splitt= str.split('');
//     let filterr= splitt.filter(char => !isNaN(char) && char !== ' ')
//     let mapp = filterr.map(num => Number(num))
//     return mapp
// }
// console.log(extractNumbers("ab1c3d2"));

// 18-masal

// function specialReverse(str) {
//     let words = str.split(" ");
//      words = words.map(word => word.split("").reverse().join(""));
//     words[words.length - 1] = words[words.length - 1].toUpperCase();
//     return words.join(" ");
// }
// console.log(specialReverse("salom dunyo js"));

// 19-masala

// function flatMapExample(arr) {
//   return arr.flat(1)
// }
// console.log(flatMapExample([1, [2, [3, 4]], 5]));

// 20-masala

// function allNumbers(arr) {
//   return arr.every(item => typeof item === 'number');
// }
// console.log(allNumbers([1, 2, 3]))
