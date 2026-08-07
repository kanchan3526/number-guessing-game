// while (true) {
//     chances++;

//     let num = Number(prompt("Enter Your number:"));

//     if (random == num) {
//         console.log("Congrats Number is Matched..🥳");
//         break;
//     }
//     else if (num > random) {
//         console.log("Your Number is Greater than Random Number..");
//     }
//     else {
//         console.log("Your Number is Less Than Random Number..");
//     }
// }

// console.log(`You attempted ${chances} times`);


const random = Math.floor(Math.random() * 10) + 1;

const guessInput = document.getElementById("guess");
const checkBtn = document.getElementById("checkBtn");
const message = document.getElementById("message");
const attempts = document.getElementById("attempts");

let chances = 0;

checkBtn.addEventListener("click", function () {

    const num = Number(guessInput.value);

    if (num < 1 || num > 10 || isNaN(num)) {
        message.innerText = "⚠️ Please enter a number between 1 and 10.";
        return;
    }

    chances++;

    if (num === random) {
        message.innerText = "🎉 Congrats! Number Matched.";
        attempts.innerText = `You guessed the number in ${chances} attempts.`;
        checkBtn.disabled = true;
    }
    else if (num > random) {
        message.innerText = "📈 Your number is greater than the random number.";
    }
    else {
        message.innerText = "📉 Your number is less than the random number.";
    }

    guessInput.value = "";
    guessInput.focus();

});