
"use strict";

// Задача 1
function getArrayParams(...arr) {
    if (arr.length === 0) {
        return { min: 0, max: 0, avg: 0 };
    }

    let min = Infinity;
    let max = -Infinity;
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }

        if (arr[i] > max) {
            max = arr[i];
        }

        sum += arr[i];
    }

    const avg = Number((sum / arr.length).toFixed(2));

    return { min, max, avg };
}

// Задача 2.1
function summElementsWorker(...arr) {
    if (arr.length === 0) {
        return 0;
    }

    return arr.reduce((sum, item) => sum + item, 0);
}

// Задача 2.2
function differenceMaxMinWorker(...arr) {
    if (arr.length === 0) {
        return 0;
    }

    return Math.max(...arr) - Math.min(...arr);
}

// Задача 2.3
function differenceEvenOddWorker(...arr) {
    if (arr.length === 0) {
        return 0;
    }

    let sumEvenElement = 0;
    let sumOddElement = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            sumEvenElement += arr[i];
        } else {
            sumOddElement += arr[i];
        }
    }

    return sumEvenElement - sumOddElement;
}

// Задача 2.4
function averageEvenElementsWorker(...arr) {
    if (arr.length === 0) {
        return 0;
    }

    let sumEvenElement = 0;
    let countEvenElement = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            sumEvenElement += arr[i];
            countEvenElement++;
        }
    }

    if (countEvenElement === 0) {
        return 0;
    }

    return sumEvenElement / countEvenElement;
}

// Задача 3
function makeWork(arrOfArr, func) {
    if (arrOfArr.length === 0) {
        return 0;
    }

    let maxWorkerResult = -Infinity;

    for (let i = 0; i < arrOfArr.length; i++) {
        const result = func(...arrOfArr[i]);

        if (result > maxWorkerResult) {
            maxWorkerResult = result;
        }
    }

    return maxWorkerResult;
}
