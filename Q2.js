// Student Number: 225215605


document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("blend-btn").addEventListener("click", blendNow);
    document.getElementById("apply-btn").addEventListener("click", applyStyle);

    document.getElementById("letter-spacing").addEventListener("input", function () {
        document.getElementById("spacing-val").textContent = this.value;
    });

    document.getElementById("line-height").addEventListener("input", function () {
        document.getElementById("line-val").textContent = this.value;
    });
});


function blendNow() {

    const surname = document.getElementById("surname").value;
    const font    = document.getElementById("font").value;
    const color   = document.getElementById("color-select").value;

    const fontSize  = document.getElementById("font-size").value || 16;
    const spacing   = document.getElementById("letter-spacing").value || 0;

   
    let position = "seq";
    const radios = document.querySelectorAll('input[surname="pos"]');
    radios.forEach(function (radio) {
        if (radio.checked) {
            position = radio.value;
        }
    });


    const outputDiv = document.getElementById("output");
    outputDiv.innerHTML = "";

    let chars = surname.split("");


    if (position === "rev") {
        chars = chars.reverse();
    }

   
    chars.forEach(function (char, index) {
        const span = document.createElement("span");
        span.textContent = char;


        span.style.fontFamily   = font;
        span.style.fontSize     = fontSize + "px";
        span.style.color        = color;
        span.style.letterSpacing = spacing + "px";

        span.style.position = "absolute";

        if (position === "seq" || position === "rev") {
           
            const step = 15;
            span.style.left = ((index + 1) * step) + "px";
            span.style.top  = ((index + 1) * step) + "px";
        } 
        else {
          
            span.style.left = Math.floor(Math.random() * 301) + "px";
            span.style.top  = Math.floor(Math.random() * 101) + "px";
        }

        outputDiv.appendChild(span);
    });
}


function applyStyle() {


    const fontSize   = document.getElementById("font-size").value || 16;
    const spacing    = document.getElementById("letter-spacing").value || 0;
    

    let color = document.getElementById("color-select").value;
 

    const spans = document.querySelectorAll("#output span");
    spans.forEach(function (span) {
        span.style.color        = color;
        span.style.fontSize     = fontSize + "px";
        span.style.letterSpacing = spacing + "px";
        
    });
}