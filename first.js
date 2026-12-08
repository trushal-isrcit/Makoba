let gamenum = 14;
let usernum = prompt("Enter your Guess Number:");
let username = ("trushal");
while (usernum != gamenum) {
    usernum = prompt("You entered the wrong number, please try again");
}

console.log("Congratulations " + username + "!, \nYou guessed the correct number: " + gamenum);

