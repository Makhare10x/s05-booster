// Delivery app: works out the order total and the payment line.
// It has 6 bugs: 3 crash the program, 3 give wrong answers.
// Run it, read the error (where, what kind, what happened), fix one bug, run again.

const pricePerItem = 8;
let itemCount = "3"; // the number the customer typed in the form
itemCount = itemCount + 1; // the customer taps + once
const subtotal = (itemCount * pricePerItem;

const distanceKm = 12;
let deliveryFee;
if (distanceKm > 5) {
  deliveryFee = 4;
} else if (distanceKm > 10) {
  deliveryFee = 7;
} else {
  deliveryFee = 0;
}

const isMember = false;
if (isMember = true) {
  deliveryFee = 0;
}

const payMethod = "card";
let payText;
switch (payMethod) {
  case "card":
    payText = "Paid by card";
  case "cash":
    payText = "Pay the courier in cash";
    break;
  default:
    payText = "Unknown payment";
}

const total = subtotal + deliveryFee;

console.log(`Items: ${itemCount}
Subtotal: ${subtotal} GEL
Delivery: ${deliveryFee} GEL
Total: ${totl} GEL
Payment: ${payText}`);
