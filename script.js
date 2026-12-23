// Create a js program capable of generating a password which contains atleast one lowercase one uppercase and one special characters create a password class

class password {
  checkPassword() {
    let a = document.getElementById("password1").value;
    let hasUpper = 0;
    let hasLower = 0;
    let hasNum = 0;
    let hasSymbol = 0;
    let hasSpace = 0;

    Array.from(a).forEach((char) => {
      if (/^[A-Z]$/.test(char)) {
        hasUpper++;
      } else if (/^[a-z]$/.test(char)) {
        hasLower++;
      } else if (/^[0-9]$/.test(char)) {
        hasNum++;
      } else if (/^\s$/.test(char)) {
        hasSpace++;
      } else {
        hasSymbol++;
      }
    })

    console.log(`This password has ${hasUpper} Uppercase characters; ${hasLower} Lowercases characters; ${hasNum} Number characters; ${hasSpace} whitespaces; ${hasSymbol} special characters`);

    this.printRemark(hasLower, hasNum, hasSpace, hasSymbol, hasUpper);
  }

  printRemark(lower, numb, space, symbol, upper) {
    let allGoodDiv = document.getElementById("allGood");
    allGoodDiv.hidden = true;
    let lowerDiv = document.getElementById("lower");
    lowerDiv.hidden = true;
    let spaceDiv = document.getElementById("space");
    spaceDiv.hidden = true;
    let upperDiv = document.getElementById("upper");
    upperDiv.hidden = true;
    let numbDiv = document.getElementById("numb");
    numbDiv.hidden = true;
    let symbolDiv = document.getElementById("symbol");
    symbolDiv.hidden = true;

    if (upper !== 0 && lower !== 0 && numb !== 0 && symbol !== 0 && space === 0) {
      console.log("Password is very strong.");
      allGoodDiv.hidden = false;
    } else if (space !== 0) {
      console.log("Password cannot have spaces in between them. Please remove whitespaces.");
      spaceDiv.hidden = false;
    } else {
      if (lower === 0) {
        console.log("Please add some lowercase characters to your password");
        lowerDiv.hidden = false;
      }
      if (upper === 0) {
        console.log("Please add some uppercase characters to your password");
        upperDiv.hidden = false;
      }
      if (numb === 0) {
        console.log("Please add some Number characters to your password");
        numbDiv.hidden = false;
      }
      if (symbol === 0) {
        console.log("Please add some Special characters to your password");
        symbolDiv.hidden = false;
      }
    }
  }

  showPassword() {
    let a = document.getElementById("password1");
    if (a.type == "text") {
      a.type = "password";
    } else {
      a.type = "text";
    }
  }

  createPassword(type) {
    let pass = "";

    if (type === "weak") {
      console.log("weak")
      for (let i = 0; i < 18; i++) {
        pass += this.charRandomiser(2);
      }
    }
    if (type === "moderate") {
      console.log("moderate")
      for (let i = 0; i < 18; i++) {
        pass += this.charRandomiser(3);
      }
    }
    if (type === "strong") {
      console.log("strong")
      for (let i = 0; i < 18; i++) {
        pass += this.charRandomiser(4);
      }
    }

    let passwordgen = document.getElementById('passwordGen');
    passwordgen.innerText = pass;
  }

  charRandomiser(range) {
    const alphabetLower = "abcdefghijklmnopqrstuvwxyz";
    const alphabetUpper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numb = "1234567890";
    const symbol = "!@#$%^&+=-*/?><:;~`.,'";
    let randomIndex;
    let character;

    const randomCharType = Math.floor(Math.random() * range);

    if (randomCharType === 0) {
      randomIndex = Math.floor(Math.random() * alphabetLower.length);
      character = alphabetLower[randomIndex];
    }
    if (randomCharType === 1) {
      randomIndex = Math.floor(Math.random() * alphabetUpper.length);
      character = alphabetUpper[randomIndex];
    }
    if (randomCharType === 2) {
      randomIndex = Math.floor(Math.random() * numb.length);
      character = numb[randomIndex];
    }
    if (randomCharType === 3) {
      randomIndex = Math.floor(Math.random() * symbol.length);
      character = symbol[randomIndex];
    }

    return character;
  }
}

let obj = new password;