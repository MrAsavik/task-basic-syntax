export function romanToInteger(str) {
    const values = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let result = 0;

    for (let index = 0; index < str.length; index += 1) {
        const current = values[str[index]];
        const next = values[str[index + 1]] ?? 0;
        result += current < next ? -current : current;
    }

    return result;
}
