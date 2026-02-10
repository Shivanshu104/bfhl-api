export const getFibonacciSeries = (n) => {
  if (typeof n !== "number" || n < 0) return [];
  if (n === 1) return [0];

  const series = [0, 1];
  for (let i = 2; i < n; i++) {
    series.push(series[i - 1] + series[i - 2]);
  }
  return series;
};

export const checkPrime = (num) => {
  if (num < 2) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
};

const getGCD = (a, b) => {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
};

export const getHCF = (arr) => arr.reduce((acc, curr) => getGCD(acc, curr));
export const getLCM = (arr) => arr.reduce((acc, curr) => (acc * curr) / getGCD(acc, curr));