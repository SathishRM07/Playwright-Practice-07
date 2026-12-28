

export function getFutureDate(daysToAdd) {

    const date = new Date();

    date.setDate(date.getDate() + daysToAdd);

    return date.toISOString().split('T')[0];  // Returns YYYY-MM-DD
}
























