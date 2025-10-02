let speedTypingTestEl = document.getElementById('speedTypingTest');
let timerEl = document.getElementById('timer');
let quoteDisplayEl = document.getElementById('quoteDisplay');
let resultEl = document.getElementById('result');
let quoteInputEl = document.getElementById('quoteInput');
let submitBtnEl = document.getElementById('submitBtn');
let resetBtnEl = document.getElementById('resetBtn');
let spinnerEl = document.getElementById('spinner');

let counter = 0;
spinnerEl.classList.toggle('d-none');

function startCounting() {
    counter += 1
    timerEl.textContent = counter;
}
let counterval = setInterval(startCounting, 1000);

function getQotation() {
    let options = {
        method: 'GET'
    };
    fetch("https://apis.ccbp.in/random-quote", options)
        .then(function(response) {
            return response.json();
        })
        .then(function(jsonData) {
            spinnerEl.classList.add('d-none');

            let quote = jsonData.content;
            quoteDisplayEl.textContent = quote;

        });
}

getQotation();
startCounting();

resetBtnEl.onclick = function() {
    spinnerEl.classList.remove('d-none');
    getQotation();
    startCounting();
    counter = 0;
    resultEl.textContent = '';
    quoteInputEl.textContent = '';
}

submitBtnEl.onclick = function() {
    let quoteInputVal = quoteInputEl.value

    if (quoteDisplayEl.textContent !== quoteInputVal) {
        resultEl.textContent = 'You Type incorrect sentence'
    } else if (quoteDisplayEl.textContent === quoteInputVal) {
        clearInterval(counterval)
        resultEl.textContent = "You typed in " + counter + " Seconds"

    }

};