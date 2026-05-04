// Global array to store current array
let currentArray = [];

// Set array from input
function setArray() {
    const input = document.getElementById('arrayInput').value;
    
    if (!input.trim()) {
        alert('Please enter array elements!');
        return;
    }
    
    // Parse input and convert to numbers
    currentArray = input.split(',').map(item => {
        const num = parseFloat(item.trim());
        return isNaN(num) ? item.trim() : num;
    });
    
    updateArrayDisplay();
    clearAllResults();
}

// Update array display
function updateArrayDisplay() {
    document.getElementById('currentArray').textContent = `[${currentArray.join(', ')}]`;
}

// Clear all result displays
function clearAllResults() {
    document.getElementById('reverseResult').textContent = '';
    document.getElementById('sortResult').textContent = '';
    document.getElementById('searchResult').textContent = '';
    document.getElementById('additionalResult').textContent = '';
}

// ========== REVERSE OPERATIONS ==========

function reverseArray() {
    if (currentArray.length === 0) {
        alert('Please set an array first!');
        return;
    }
    
    const reversed = [...currentArray].reverse();
    document.getElementById('reverseResult').innerHTML = `
        <strong>Original:</strong> [${currentArray.join(', ')}]<br>
        <strong>Reversed:</strong> [${reversed.join(', ')}]
    `;
}

// ========== SORTING OPERATIONS ==========

function sortAscending() {
    if (currentArray.length === 0) {
        alert('Please set an array first!');
        return;
    }
    
    const sorted = [...currentArray].sort((a, b) => a - b);
    document.getElementById('sortResult').innerHTML = `
        <strong>Original:</strong> [${currentArray.join(', ')}]<br>
        <strong>Sorted (Ascending):</strong> [${sorted.join(', ')}]
    `;
}

function sortDescending() {
    if (currentArray.length === 0) {
        alert('Please set an array first!');
        return;
    }
    
    const sorted = [...currentArray].sort((a, b) => b - a);
    document.getElementById('sortResult').innerHTML = `
        <strong>Original:</strong> [${currentArray.join(', ')}]<br>
        <strong>Sorted (Descending):</strong> [${sorted.join(', ')}]
    `;
}

function bubbleSort() {
    if (currentArray.length === 0) {
        alert('Please set an array first!');
        return;
    }
    
    const arr = [...currentArray];
    const n = arr.length;
    let swaps = 0;
    
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap elements
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swaps++;
            }
        }
    }
    
    document.getElementById('sortResult').innerHTML = `
        <strong>Original:</strong> [${currentArray.join(', ')}]<br>
        <strong>Bubble Sorted:</strong> [${arr.join(', ')}]<br>
        <strong>Swaps Made:</strong> ${swaps}
    `;
}

// ========== SEARCHING OPERATIONS ==========

function linearSearch() {
    if (currentArray.length === 0) {
        alert('Please set an array first!');
        return;
    }
    
    const searchValue = document.getElementById('searchValue').value;
    
    if (!searchValue) {
        alert('Please enter a value to search!');
        return;
    }
    
    const value = isNaN(searchValue) ? searchValue : parseFloat(searchValue);
    let found = false;
    let position = -1;
    let comparisons = 0;
    
    for (let i = 0; i < currentArray.length; i++) {
        comparisons++;
        if (currentArray[i] == value) {
            found = true;
            position = i;
            break;
        }
    }
    
    if (found) {
        document.getElementById('searchResult').innerHTML = `
            <strong>Search Value:</strong> ${value}<br>
            <strong>Method:</strong> Linear Search<br>
            <strong>Result:</strong> Found at index ${position}<br>
            <strong>Comparisons:</strong> ${comparisons}
        `;
    } else {
        document.getElementById('searchResult').innerHTML = `
            <strong>Search Value:</strong> ${value}<br>
            <strong>Method:</strong> Linear Search<br>
            <strong>Result:</strong> Not found<br>
            <strong>Comparisons:</strong> ${comparisons}
        `;
    }
}

function binarySearch() {
    if (currentArray.length === 0) {
        alert('Please set an array first!');
        return;
    }
    
    const searchValue = document.getElementById('searchValue').value;
    
    if (!searchValue) {
        alert('Please enter a value to search!');
        return;
    }
    
    const value = parseFloat(searchValue);
    
    if (isNaN(value)) {
        alert('Binary search requires numeric values!');
        return;
    }
    
    // Sort array first for binary search
    const sortedArray = [...currentArray].sort((a, b) => a - b);
    
    let left = 0;
    let right = sortedArray.length - 1;
    let found = false;
    let position = -1;
    let comparisons = 0;
    
    while (left <= right) {
        comparisons++;
        const mid = Math.floor((left + right) / 2);
        
        if (sortedArray[mid] === value) {
            found = true;
            position = mid;
            break;
        } else if (sortedArray[mid] < value) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    if (found) {
        document.getElementById('searchResult').innerHTML = `
            <strong>Search Value:</strong> ${value}<br>
            <strong>Method:</strong> Binary Search<br>
            <strong>Sorted Array:</strong> [${sortedArray.join(', ')}]<br>
            <strong>Result:</strong> Found at index ${position}<br>
            <strong>Comparisons:</strong> ${comparisons}
        `;
    } else {
        document.getElementById('searchResult').innerHTML = `
            <strong>Search Value:</strong> ${value}<br>
            <strong>Method:</strong> Binary Search<br>
            <strong>Sorted Array:</strong> [${sortedArray.join(', ')}]<br>
            <strong>Result:</strong> Not found<br>
            <strong>Comparisons:</strong> ${comparisons}
        `;
    }
}

// ========== ADDITIONAL OPERATIONS ==========

function findMin() {
    if (currentArray.length === 0) {
        alert('Please set an array first!');
        return;
    }
    
    const min = Math.min(...currentArray);
    const index = currentArray.indexOf(min);
    
    document.getElementById('additionalResult').innerHTML = `
        <strong>Operation:</strong> Find Minimum<br>
        <strong>Result:</strong> ${min}<br>
        <strong>Position:</strong> Index ${index}
    `;
}

function findMax() {
    if (currentArray.length === 0) {
        alert('Please set an array first!');
        return;
    }
    
    const max = Math.max(...currentArray);
    const index = currentArray.indexOf(max);
    
    document.getElementById('additionalResult').innerHTML = `
        <strong>Operation:</strong> Find Maximum<br>
        <strong>Result:</strong> ${max}<br>
        <strong>Position:</strong> Index ${index}
    `;
}

function calculateSum() {
    if (currentArray.length === 0) {
        alert('Please set an array first!');
        return;
    }
    
    const sum = currentArray.reduce((acc, val) => acc + val, 0);
    
    document.getElementById('additionalResult').innerHTML = `
        <strong>Operation:</strong> Calculate Sum<br>
        <strong>Result:</strong> ${sum}<br>
        <strong>Array:</strong> [${currentArray.join(', ')}]
    `;
}

function calculateAverage() {
    if (currentArray.length === 0) {
        alert('Please set an array first!');
        return;
    }
    
    const sum = currentArray.reduce((acc, val) => acc + val, 0);
    const average = sum / currentArray.length;
    
    document.getElementById('additionalResult').innerHTML = `
        <strong>Operation:</strong> Calculate Average<br>
        <strong>Result:</strong> ${average.toFixed(2)}<br>
        <strong>Sum:</strong> ${sum}<br>
        <strong>Count:</strong> ${currentArray.length}
    `;
}

// Initialize with sample array
window.onload = function() {
    document.getElementById('arrayInput').value = '5, 2, 8, 1, 9, 3, 7, 4, 6';
    setArray();
};
