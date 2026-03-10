function idCheck() {
    let confirm = String(prompt("Did you bring your id child "));

    if (confirm.toLowerCase() === "yes") {
        document.getElementById("fahh").innerHTML = "Good. Welcome to the event boy.";
    } else {
        document.getElementById("fahh").innerHTML = "";
    }
}

function disCheck() {
    let checkSen = String(prompt("Are you a senior, child? "));
    let checkStud = String(prompt("Ok child, are you a student? "));

    if (checkSen.toLowerCase() === "yes" || checkStud.toLowerCase() === "yes") {
        document.getElementById("fahhh").innerHTML = "I see. Discount for you.";
    } else {
        document.getElementById("fahhh").innerHTML = "Know your place, child. No discount.";
    }
}

function grades() {
    let score = Number(prompt("What is your quiz score, child? "));

    if (score > 100) {
        document.getElementById("fahhhh").innerHTML = "Impossible...THIS IS SORCERY!";
    } else if (score >= 90) {
        document.getElementById("fahhhh").innerHTML = "Excellent work, child.";
    } else if (score >=74) {
        document.getElementById("fahhhh").innerHTML = "Not bad, not bad at all.";
    } else if (score >= 60) {
        document.getElementById("fahhhh").innerHTML = "Well, atleast you passed, child.";
    } else if (score >=1) {
        document.getElementById("fahhhh").innerHTML = "Is that all you got? Do better next time, child.";
    }  else if (score == 0) {
        document.getElementById("fahhhh").innerHTML = "You disappoint me.";
    } else {
        document.getElementById("fahhhh").innerHTML = "Ok how the heck did you LOSE POINTS CHILD, DID U SRSLY GET MINUS POINTS FOR SPELLING YOUR NAME WRONG??? EINSTEIN DIDNT DIE SO YOU CAN DISPROVE HIS THEORIES WITH YOUR POOR PERFORMANCE";
    }
}

function dataPls() {
    let choice = prompt("Child, pick from A, B, or C. A → 1GB for 1 day, B → 5GB for 7 days, C → 10GB for 30 days ");
    choice = choice.toUpperCase();

    switch(choice) {
    case "A": document.getElementById("fah").innerHTML = "Child, you get 1GB for 1 day.";
        break;
    case "B": document.getElementById("fah").innerHTML = "Child, you get 5GB for a week.";
        break;
    case "C": document.getElementById("fah").innerHTML = "Child, you get 10GB for a month.";
        break;
    default: document.getElementById("fah").innerHTML = "Child, that's not one of the options. Try again child, and do it better.";
}

}

