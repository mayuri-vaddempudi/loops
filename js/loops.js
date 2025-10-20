// don't touch the window.addEventListener line, or the closing }); at the end of the file
window.addEventListener("load", function () {
  /* 
    Excercise 7, 10 and 11 require prompts, everything else requires console logging. 
    Feel free to comment out completed code to stop the previous exercises repeating
  */

  for (i = 0; 7 > i; i++) {
    console.log("Hello")
  }


  for (i = 1; 15 >= i; i++) {
    console.log(i)
  }

  for (i = 1; 15 >= i; i += 3) {
    console.log(i)
  }

  for (i = 1; 15 >= i; i += 3) {
    console.log(i)
  }

  for (i = 15; i >= 1; i--) {
    console.log(i)
  }

  for (i = 15; i >= 1; i -= 3) {
    console.log(i)
  }

  /*for (i = 0; i < 5; i++) {
    console.log("hello")
  }
  for (i = 0; i < 2; i++) {
    console.log("Good bye")
  }
  for (i = 0; i < 3; i++) {
    console.log("hello")
  }*/

  for (i = 0; i < 10; i++) {
    if (i < 5) {
      console.log("Hello")
    } else if (i < 7) {
      console.log("Good Bye")
    } else {
      console.log("Hello")
    }
  }

  /*let number = prompt("Enter your number between 1 - 100")
  if (number >= 0 && number <= 100) {
    for (let i = 1; i <= number; i++) {
      console.log(i)
    }
  }*/

  /*let country = prompt("Enter a Nordic country (Denmark, Norway, Sweden, Finland, Iceland):");
  country = country.toLowerCase(); // Make input case-insensitive
  let capital;
  switch (country) {
    case "denmark":
      capital = "Copenhagen";
      break

    case "norway":
      capital = "Oslo";
      break

    case "sweden":
      capital = "Stockholm";
      break

    case "finland":
      capital = "Helsinki";
      break

    case "iceland":
      capital = "Reykjavik";
      break

  }
  console.log(`the capital city is ${capital}`)*/

  let a = 0, b = 1;
  while (a <= 144) console.log(a), [a, b] = [b, a + b];

  const letters = ["A", "B", "C",]
  for (let i = 0; i < letters.length; i++) {
    for (j = 0; j <= 10; j++) {
      console.log(letters[i] + j)
    }
  }


  for (x = 0; x <= 3; x++) {
    console.log("a0");
    console.log("a2")
    console.log("a3")
    console.log("x" + x)
  }


  // Generate a random number between 1 and 100 inclusive
  /*const target = Math.floor(Math.random() * 100) + 1;
  let guess;

  do {
    // Ask the user for a number
    guess = Number(prompt("Guess a number between 1 and 100:"));

    if (guess < target) {
      alert("Higher!");
    } else if (guess > target) {
      alert("Lower!");
    } else if (guess === target) {
      alert("You Win!");
    } else {
      alert("Please enter a valid number.");
    }

  } while (guess !== target);*/


  // Generate a random number between 1 and 100 inclusive
  const target = Math.floor(Math.random() * 100) + 1;
  let guess;
  let previousGuesses = [];

  do {
    // Ask the user for a number
    guess = Number(prompt("Guess a number between 1 and 100:"));

    if (guess < target) {
      previousGuesses.push(guess);
      alert("Higher! Previous guesses: " + previousGuesses.join(", "));
    } else if (guess > target) {
      previousGuesses.push(guess);
      alert("Lower! Previous guesses: " + previousGuesses.join(", "));
    } else if (guess === target) {
      alert("You Win! Total guesses: " + (previousGuesses.length + 1));
    } else {
      alert("Please enter a valid number.");
    }

  } while (guess !== target);


});