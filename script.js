const lunches = [];
function addLunchToEnd (arr, str) {
  arr.push(str);
  console.log(`${str} added to the end of the lunch menu.`);
  return arr;
}

function addLunchToStart (arr, str) {
  arr.unshift(str);
  console.log(`${str} added to the start of the lunch menu.`);
  return arr;
}

function removeLastLunch(arr) {
  if (arr.length === 0) {
    console.log("No lunches to remove.")
  } else {
    const removedItem = arr.pop();
    console.log(`${removedItem} removed from the end of the lunch menu.`)
  }
  return arr;
}

function removeFirstLunch(arr) {
  if (arr.length === 0) {
    console.log("No lunches to remove.")
  } else {
    const removeFirst = arr.shift();
    console.log(`${removeFirst} removed from the start of the lunch menu.`)
  }
  return arr;
}

function getRandomLunch(arr) {
  if (arr.length === 0) {
    console.log("No lunches available.")
  } else {
    const randomIndex = Math.floor(Math.random() * arr.length);
    const randomLunch = arr[randomIndex];
    console.log(`Randomly selected lunch: ${randomLunch}`)
  }
}

function showLunchMenu(arr) {
  if (arr.length === 0) {
    console.log("The menu is empty.")
  } else {
    console.log(`Menu items: ${arr.join(", ")}`);
  }
}