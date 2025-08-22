function capitalise(string) {
    if (string === "") return ""; 
    return string.charAt(0).toUpperCase() + string.slice(1);
}

console.log(capitalise("potato"));

function reverse(string) {
    return string.split("").reverse().join("");
}

console.log(reverse("potatoes are good"));

function calculator() {
    return {
        add(num1, num2) {
            return num1 + num2;
        },
        subtract(num1, num2) {
            return  num1 - num2;
        },
        multiply(num1, num2) {
            return  num1 * num2;
        },
        divide(num1, num2) {
            if (num2 === 0) return null;
            return  num1 / num2;
        }
    }
}

const calc = calculator();
console.log(calc.add(2,1));
console.log(calc.subtract(2,1));
console.log(calc.multiply(2,1));
console.log(calc.divide(2,1));

function caesarCipher(string, shiftFactor) {
    const shifted = Array.from(string, char => {
        if (/[a-zA-Z]/.test(char)) {
            if (char >= "a" && char <= "z") {
                return String.fromCharCode(((char.codePointAt(0) - 97 + shiftFactor) % 26) + 97);
            } else if (char >= "A" && char <= "Z") {
                return String.fromCharCode(((char.codePointAt(0) - 65 + shiftFactor) % 26) + 65);
            }
        }
        return char;
    }).join("");
    return shifted;
}

console.log(caesarCipher("heLLo ! Potato zzz ZZZ", 3));

function analyseArray(arr) {
    let total = 0;
    let small = arr[0];
    let large = arr[0];
    for (num of arr) {
        total += num;
        if (num < small) {
            small = num;
        }
        if (num > large) {
            large = num;
        }
    }
    const average = total / arr.length;
    return { average: average, min: small, max: large, length: arr.length };
}

console.log(analyseArray([1,8,3,4,2,6]));

module.exports = { capitalise, reverse, calculator, caesarCipher, analyseArray };