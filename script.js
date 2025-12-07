function confirmEnding(string_check,string_check_against){

    let lengthStrnigCheckAgainst = string_check_against.length;
    console.log(lengthStrnigCheckAgainst);

    let sliceStringCheck = string_check.slice(-lengthStrnigCheckAgainst);
    console.log(sliceStringCheck);

    const result = sliceStringCheck.includes(string_check_against);

   return result;

    //let result = string_check.endsWith(string_check_against);
    //console.log(result);
    //return result;
}

const isEnding = confirmEnding("Bastian","n");
console.log(isEnding);

const isEnding1 = confirmEnding("Congratulation","on");
console.log(isEnding1);

const isEnding2 = confirmEnding("Conner","n");
console.log(isEnding2);

const isEnding3 = confirmEnding("Walking on water and developing software from a specification are easy if both are frozen","specification");
console.log(isEnding3);

const isEnding4 = confirmEnding("He has to give me a new name","name");
console.log(isEnding4);

const isEnding5 = confirmEnding("He has to give me a new name","name");
console.log(isEnding5);

const isEnding6 = confirmEnding("Open sesame","sage");
console.log(isEnding6);

const isEnding7 = confirmEnding("If you want to save our world, you must hurry. We don't know how much longer we can withstand the nothing","mountain");
console.log(isEnding7);

const isEnding8 = confirmEnding("Abstraction","action");
console.log(isEnding8);