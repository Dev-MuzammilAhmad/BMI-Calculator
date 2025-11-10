let weight = document.getElementById("weight");
let feets = document.getElementById("feets");
let inches = document.getElementById("inches");
let btn = document.getElementById("submit");
let resultBox = document.getElementById("result");
let bmiValue = document.getElementById("bmiValue");

let bmiCategory = document.getElementById("bmiCategory"); 

let clearBtn = document.getElementById("clearBtn"); 


// BMI Calculation & Category Logic 
btn.addEventListener("click", (event) => {
    event.preventDefault(); 
    
    // Input validation
    if(weight.value=="" || feets.value=="" || inches.value==""){
        alert("Please fill all the boxes to calculate your BMI.");
        return;
    }

    let totalInches = (parseFloat(feets.value) * 12) + parseFloat(inches.value);
    let inCm = totalInches * 2.54;
    let inM = inCm / 100; 

    // Calculate BMI
    let BMI = parseFloat(weight.value) / (inM ** 2);

    // Determine the BMI category 
    let category = "";
    if (BMI < 18.5) {
        category = "Underweight";
    } else if (BMI >= 18.5 && BMI < 25) {
        category = "Normal weight";
    } else if (BMI >= 25 && BMI < 30) {
        category = "Overweight";
    } else {
        category = "Obesity";
    }

    bmiValue.innerText = BMI.toFixed(2); 
    bmiCategory.innerText = category;
    
    resultBox.style.display = "block";
    
    // Show the Clear button after calculation
    clearBtn.style.display = "block";
});

// Clear Button Logic 
clearBtn.addEventListener("click", () => {
    window.location.reload(); 
});