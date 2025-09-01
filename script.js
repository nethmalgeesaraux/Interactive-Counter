let count = 0;


const counterElement = document.getElementById('counter');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');
const historyLog = document.getElementById('historyLog');


function updateCounter() {
    counterElement.textContent = count;


    counterElement.style.transform = 'scale(1.1)';
    setTimeout(() => {
        counterElement.style.transform = 'scale(1)';
    }, 100);
}


function addToHistory(action) {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    const historyItem = document.createElement('p');
    historyItem.textContent = `${timeString}: ${action} - Count is now ${count}`;
    historyLog.prepend(historyItem);
}

// Increment counter
incrementBtn.addEventListener('click', () => {
    count++;
    updateCounter();
    addToHistory('Incremented');
});

// Decrement counter
decrementBtn.addEventListener('click', () => {
    count--;
    updateCounter();
    addToHistory('Decremented');
});

// Reset counter
resetBtn.addEventListener('click', () => {
    count = 0;
    updateCounter();
    addToHistory('Reset');
});


updateCounter();