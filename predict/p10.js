const temp = 20;
let msg = "Cold";

if (temp > 10) {
  msg = "Warm";
}

if (temp > 25) {
  msg = "Hot";
} else {
  msg = "Mild";
}
console.log(msg);
