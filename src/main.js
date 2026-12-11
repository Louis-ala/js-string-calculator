const MAX_NUMBER = 1000;

function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function extractDelimiter(header) {
    if (!header.startsWith('[')) {
        return new RegExp(escapeRegExp(header));
    }

    const delimiters = [...header.matchAll(/\[([^\]]+)\]/g)]
        .map((match) => match[1])
        .sort((a, b) => b.length - a.length)
        .map(escapeRegExp);

    return new RegExp(delimiters.join('|'));
}

function parseInput(numbersStr) {
    if (!numbersStr.startsWith('//')) {
        return { delimiter: /[,\n]/, body: numbersStr };
    }

    const newLineIndex = numbersStr.indexOf('\n');
    const header = numbersStr.slice(2, newLineIndex);

    return {
        delimiter: extractDelimiter(header),
        body: numbersStr.slice(newLineIndex + 1),
    };
}

function checkNegatives(numbers) {
    const negatives = numbers.filter((num) => num < 0);
    if (negatives.length > 0) {
        throw new Error(`Negatives not allowed: ${negatives.join(', ')}`);
    }
}

export function add(numbersStr) {
    const { delimiter, body } = parseInput(numbersStr);
    const numbers = body.split(delimiter).map(Number);

    checkNegatives(numbers);

    return numbers
        .filter((num) => num <= MAX_NUMBER)
        .reduce((somme, num) => somme + num, 0);
}