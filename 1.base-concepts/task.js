
"use strict";

function solveEquation(a, b, c) {
    const d = b ** 2 - 4 * a * c;

    if (d < 0) {
        return [];
    }

    if (d === 0) {
        return [-b / (2 * a)];
    }

    return [
        (-b + Math.sqrt(d)) / (2 * a),
        (-b - Math.sqrt(d)) / (2 * a)
    ];
}

function calculateTotalMortgage(percent, contribution, amount, countMonths) {
    const creditAmount = amount - contribution;

    if (creditAmount <= 0) {
        return 0;
    }

    const monthlyPercent = percent / 100 / 12;

    if (monthlyPercent === 0) {
        return Number(creditAmount.toFixed(2));
    }

    const monthlyPayment = creditAmount * (
        monthlyPercent +
        monthlyPercent / ((1 + monthlyPercent) ** countMonths - 1)
    );

    return Number((monthlyPayment * countMonths).toFixed(2));
}
