const { sayHello } = require('./index');

test('should greet properly', () => {
    const result = sayHello("Mohammed");
    expect(result).toMatch(/Hello Mohammed/);
});