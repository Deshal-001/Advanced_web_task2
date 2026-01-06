//1 Case sensitive
const str = "To be or not to be!";
const regex1 = /BE/;

console.log(regex1.test(str))

//2 not Case sensitive
const regex2 = /BE/i;
console.log(regex2.test(str));

//3 Exact match
const regex3 = /^BE$/;
console.log(regex3.test(str));

//4 Only numbers
const n1 = "1245";
const regex4 = /^\d+$/;

console.log(regex4.test(n1)); 

//5 Date format DD-MM-YYYY
const strr = "24-12-2020";
const regex5 = /^(\d{1,2})-(\d{1,2})-(\d{4})$/;
const match = strr.match(regex5);
// test -> const match = regex.match(strr);

if (match) {
  console.log("Valid date!");
  console.log("Day:", match[1]);
  console.log("Month:", match[2]);
  console.log("Year:", match[3]);
} else {
  console.log("Invalid date!");
}
