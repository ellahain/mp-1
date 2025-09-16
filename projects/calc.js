
function addition () {
    let input1 = document.getElementById('first-number').value;
    let input2 = document.getElementById('second-number').value;
    let result = Number(input1) + Number(input2);
    let output = document.getElementById("output");
    output.innerHTML = String(result);
    if (result < 0){
        output.style.color = 'red';
    } else {
        output.style.color = 'white';
    }

}

function subtraction () {
    let input1 = document.getElementById('first-number').value;
    let input2 = document.getElementById('second-number').value;
    let result = Number(input1) - Number(input2);
    let output = document.getElementById("output");
    output.innerHTML = String(result);
    if (result < 0){
        output.style.color = 'red';
    } else {
        output.style.color = 'white';
    }
}


function mult () {
    let input1 = document.getElementById('first-number').value;
    let input2 = document.getElementById('second-number').value;
    let result = Number(input1) * Number(input2);
    let output = document.getElementById("output");
    output.innerHTML = String(result);
    if (result < 0){
        output.style.color = 'red';
    } else {
        output.style.color = 'white';
    }
}

function division () {
    let input1 = document.getElementById('first-number').value;
    let input2 = document.getElementById('second-number').value;
    let result = Number(input1) / Number(input2);
    let output = document.getElementById("output");
    output.innerHTML = String(result);
    if (result < 0){
        output.style.color = 'red';
    } else {
        output.style.color = 'white';
    }
}

function power () {
    let input1 = document.getElementById('first-number').value;
    let input2 = document.getElementById('second-number').value;

    let result = 1;

    for (let i = 0; i<input2;i++){
        result = result*input1
    }
    let output = document.getElementById("output");
    output.innerHTML = String(result);
    if (result < 0){
        output.style.color = 'red';
    } else {
        output.style.color = 'white';
    }
}

function clears () {
    document.getElementById('first-number').value="";
    document.getElementById('second-number').value="";
    document.getElementById("output").innerHTML = "";

}