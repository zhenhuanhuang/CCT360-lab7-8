// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables
const studentName = "Zhenhuan Huang";
const city = "Toronto";
let visits = 0;

visits = visits + 1;
show(`Hello, ${studentName} from ${city}. Visits: ${visits}.`);


// Task 2: Function and if (ticketLabel)
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  }
  return "Senior";
}

show(`Ages 8, 30 and 70: ${ticketLabel(8)}, ${ticketLabel(30)}, ${ticketLabel(70)}.`);

// Task 3: Array of places
const places = ["Library", "Student Centre", "Campus Cafe", "Gym", "Bookstore"];

show(`There are ${places.length} places. The last place is ${places[places.length - 1]}.`);

for (const place of places) {
  show(place);
}

// Task 4: Array of objects
const cafeItems = [
  { title: "Coffee", category: "Drinks", price: 3 },
  { title: "Tea", category: "Drinks", price: 2 },
  { title: "Muffin", category: "Snacks", price: 4 },
  { title: "Sandwich", category: "Meals", price: 7 }
];

for (const item of cafeItems) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: Function with a loop (totalPrice)
function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total = total + item.price;
  }
  return total;
}

show(`Total price: $${totalPrice(cafeItems)}`);