
// program-1
function showColors(){

      let color1 = document.getElementById("color1").value;
    let color2 = document.getElementById("color2").value;
    let color3 = document.getElementById("color3").value;
    let color4 = document.getElementById("color4").value;

    if(
        color1 === "" ||
        color2 === "" ||
        color3 === "" ||
        color4 === ""
    ){
          document.getElementById("result").innerHTML =
        "<span style='color:red;'>Please enter all colors.</span>";
    }else{

        let myColor = [
             color1,
            color2,
            color3,
            color4
        ];
    
        document.getElementById("result").innerHTML =
        `
        <b>${myColor.join(",")}</b><br><br>
    
        <b>${myColor.join("+")}</b><br><br>
    
        <b>${myColor.slice(0,3).join(",")}</b><br><br>
    
        <b>${myColor[0]}</b><br><br>
    
        <b>${myColor.slice(1,3).join(",")}</b><br><br>
    
        <b>${myColor.concat("orange").join(",")}</b>
        `;
    }
}

//program-2
function sumArray(){

    let input = document.getElementById("arrayInput").value;

    if(input === ""){

        document.getElementById("result2").innerHTML =
        "Please enter array values.";

    }
    else{

        let arr = input.split(",");

        let forSum = 0;

        for(let i = 0; i < arr.length; i++){

            forSum += Number(arr[i]);
        }

        let foreachSum = 0;

        arr.forEach(function(num){

            foreachSum += Number(num);
        });

        document.getElementById("result2").innerHTML =
        `
        Array : [${arr}] <br><br>

        For Loop Sum = ${forSum} <br><br>

        forEach Sum = ${foreachSum}
        `;
    }
}
//program-3
function findMaxMin(){

    let input = document.getElementById("maxMinInput").value;

    if(input === ""){

        document.getElementById("result3").innerHTML =
        "Please enter array values.";
    }
    else{

        let arr = input.split(",").map(Number);

        let max = arr[0];
        let min = arr[0];

        for(let i = 1; i < arr.length; i++){

            if(arr[i] > max){
                max = arr[i];
            }

            if(arr[i] < min){
                min = arr[i];
            }
        }

        document.getElementById("result3").innerHTML =
        `
        Maximum = ${max}
        <br><br>
        Minimum = ${min}
        `;
    }
}

//program-4
function asciiValue(){

    let input = document.getElementById("asciiInput").value;

    if(input === ""){

        document.getElementById("result4").innerHTML =
        "Please enter characters.";
    }
    else{

        let arr = input.split(",");

        let result = arr.map(function(char){

            return char.trim().charCodeAt(0);

        });

        document.getElementById("result4").innerHTML =
        `
        Characters : ${arr.join(", ")}
        <br><br>
        ASCII Values : ${result.join(", ")}
        `;
    }
}

//program-5
function sortArray(){

    let input = document.getElementById("sortInput").value;

    if(input === ""){
        document.getElementById("result7").innerHTML =
        "Please enter numbers.";
    }
    else{

        let arr = input.split(",").map(Number);

        let asc = [...arr].sort((a,b)=>a-b);

        let desc = [...arr].sort((a,b)=>b-a);

        document.getElementById("result7").innerHTML =
        `
        Ascending: ${asc}<br><br>
        Descending: ${desc}
        `;
    }
}

//prpogram-6
function sortArray(){

    let input = document.getElementById("sortInput").value;

    if(input === ""){
        document.getElementById("result7").innerHTML =
        "Please enter numbers.";
    }
    else{

        let arr = input.split(",").map(Number);

        let asc = [...arr].sort((a,b)=>a-b);

        let desc = [...arr].sort((a,b)=>b-a);

        document.getElementById("result7").innerHTML =
        `
        Ascending: ${asc}<br><br>
        Descending: ${desc}
        `;
    }
}

//program 7
function sortArray(){

    let input = document.getElementById("sortInput").value;

    if(input === ""){
        document.getElementById("result7").innerHTML =
        "Please enter numbers.";
    }
    else{

        let arr = input.split(",").map(Number);

        let asc = [...arr].sort((a,b)=>a-b);

        let desc = [...arr].sort((a,b)=>b-a);

        document.getElementById("result7").innerHTML =
        `
        Ascending: ${asc}<br><br>
        Descending: ${desc}
        `;
    }
}

//program 8
function filterWords(){

    let input = document.getElementById("wordInput").value;

    if(input === ""){
        document.getElementById("result8").innerHTML =
        "Please enter words.";
    }
    else{

        let words = input.split(",");

        let result = words.filter(word => word.trim().length >= 8);

        document.getElementById("result8").innerHTML =
        result.join(", ");
    }
}

//program 9
function stringProgram(){

    let input = document.getElementById("stringInput").value;

    if(input === ""){
        document.getElementById("result9").innerHTML =
        "Please enter a string.";
    }
    else{

        document.getElementById("result9").innerHTML =
        `
        Character at Index 2 : ${input[2]}<br><br>

        Replace x with X : ${input.replaceAll("x","X")}<br><br>

        Lowercase : ${input.toLowerCase()}<br><br>

        Uppercase : ${input.toUpperCase()}
        `;
    }
}
//program 10
function reverseArray(){

    let input = document.getElementById("reverseInput").value;

    if(input === ""){
        document.getElementById("result10").innerHTML =
        "Please enter values.";
    }
    else{

        let arr = input.split(",");

        document.getElementById("result10").innerHTML =
        arr.reverse().join(", ");
    }
}

//program 11
function checkValue(){

    let arrInput =
    document.getElementById("searchArray").value;

    let value =
    document.getElementById("searchValue").value;

    if(arrInput === "" || value === ""){

        document.getElementById("result11").innerHTML =
        "Please fill all fields.";
    }
    else{

        let arr = arrInput.split(",").map(Number);

        if(arr.includes(Number(value))){

            document.getElementById("result11").innerHTML =
            "✅ Value Found";
        }
        else{

            document.getElementById("result11").innerHTML =
            "❌ Value Not Found";
        }
    }
}

//program 12

function showName(){

    let name =
    document.getElementById("nameInput").value;

    if(name === ""){

        document.getElementById("result12").innerHTML =
        "Please enter a name.";
    }
    else{

        document.getElementById("result12").innerHTML =
        `
        Name : ${name}<br><br>

        Total Characters :
        ${name.length}
        `;
    }
}

//program 13

function replaceWord(){

    let text =
    document.getElementById("replaceInput").value;

    if(text === ""){

        document.getElementById("result13").innerHTML =
        "Please enter text.";
    }
    else{

        let result =
        text.replaceAll("dog","cat");

        document.getElementById("result13").innerHTML =
        result;
    }
}

//program 14

function stringToArray(){

    let str =
    document.getElementById("stringArrayInput").value;

    if(str === ""){

        document.getElementById("result14").innerHTML =
        "Please enter text.";
    }
    else{

        let result =
        str.split(" ").slice(0,4);

        document.getElementById("result14").innerHTML =
        JSON.stringify(result);
    }
}

//program 15
function arrayToString(){

    let input =
    document.getElementById("arrayStringInput").value;

    if(input === ""){

        document.getElementById("result15").innerHTML =
        "Please enter values.";
    }
    else{

        let arr = input.split(",");

        document.getElementById("result15").innerHTML =
        arr.toString();
    }
}