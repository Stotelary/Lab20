const calculator = require('./calculator');

test('adds 1 + 2 to equal 3', () => {
  expect(calculator.add(1, 2)).toBe(3);
});

test('adds -4 + 8 to equal 4', () => {
  expect(calculator.add(-4, 8)).toBe(4);
});

test('subtract 5 - 4 to equal 1', () => {
  expect(calculator.subtract(5, 4)).toBe(1);
});

test('subtract -5 - -10 to equal 5', () => {
  expect(calculator.subtract(-5, -10)).toBe(5);
});

//DIVIDE

test('divide 10/3 to equal 3.33', () => {
  expect(calculator.divide(10, 3)).toBeCloseTo(3.33, 2);
});

// Tarea 3

test('divide 5/0 to equal Infinity', () => {
  expect(calculator.divide(5, 0)).toBe(Infinity);
});


//MULTIPLY

test('multiply 4*05 to equal 2', () => {
  expect(calculator.multiply(4, 0.5)).toBe(2);
});

test('multiply -4*5 to equal -20', () => {
  expect(calculator.multiply(-4, 5)).toBe(-20);
});
