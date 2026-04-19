# 🍽️ Lunch Menu Manager (JavaScript)

## 📌 Description

This project is a simple JavaScript application that demonstrates **array manipulation** by managing a lunch menu. It allows adding, removing, displaying, and randomly selecting lunch items using different array methods.

---

## 🚀 Features

* Add lunch items to the end of the menu (`push`)
* Add lunch items to the start of the menu (`unshift`)
* Remove last lunch item (`pop`)
* Remove first lunch item (`shift`)
* Display all lunch items in order
* Select a random lunch item

---

## 🧠 Concepts Covered

* Arrays
* Functions
* Parameters and arguments
* Conditional statements
* Template literals
* Array methods (`push`, `pop`, `shift`, `unshift`, `join`)
* Random selection using `Math.random()`

---

## 💻 Code

```javascript id="lunch1"
const lunches = [];

function addLunchToEnd(arr, str) {
  arr.push(str);
  console.log(`${str} added to the end of the lunch menu.`);
  return arr;
}

function addLunchToStart(arr, str) {
  arr.unshift(str);
  console.log(`${str} added to the start of the lunch menu.`);
  return arr;
}

function removeLastLunch(arr) {
  if (arr.length === 0) {
    console.log("No lunches to remove.");
  } else {
    const removedItem = arr.pop();
    console.log(`${removedItem} removed from the end of the lunch menu.`);
  }
  return arr;
}

function removeFirstLunch(arr) {
  if (arr.length === 0) {
    console.log("No lunches to remove.");
  } else {
    const removeFirst = arr.shift();
    console.log(`${removeFirst} removed from the start of the lunch menu.`);
  }
  return arr;
}

function getRandomLunch(arr) {
  if (arr.length === 0) {
    console.log("No lunches available.");
  } else {
    const randomIndex = Math.floor(Math.random() * arr.length);
    const randomLunch = arr[randomIndex];
    console.log(`Randomly selected lunch: ${randomLunch}`);
  }
}

function showLunchMenu(arr) {
  if (arr.length === 0) {
    console.log("The menu is empty.");
  } else {
    console.log(`Menu items: ${arr.join(", ")}`);
  }
}
```

---

## 📊 Example Usage

```javascript id="lunch2"
addLunchToEnd(lunches, "Rice");
addLunchToEnd(lunches, "Pizza");
addLunchToStart(lunches, "Burger");

showLunchMenu(lunches);

getRandomLunch(lunches);

removeLastLunch(lunches);
removeFirstLunch(lunches);

showLunchMenu(lunches);
```

---

## 🎯 Learning Outcome

By completing this project, you learn how to:

* Manipulate arrays dynamically
* Build reusable functions
* Handle edge cases (empty arrays)
* Work with random selection logic
* Format and display data cleanly

---

## 🏁 Conclusion

This project simulates a simple **menu management system**, helping strengthen core JavaScript skills that are essential for real-world applications and interviews.
