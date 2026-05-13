const _ = require('underscore');

let stack = [];

// Lägger ett element överst i stacken
exports.push = function (x) {
    stack.push(x);
};

// Returnerar det översta elementet i stacken och tar bort det
exports.pop = function () {
    return stack.pop();
}

// Returnerar det översta elementet i stacken
exports.peek = function () {
   exports.peek = function () {
    return _.last(stack);
}
}

test('pop removes and returns the top element from the stack', () => {
    stack.push("första");
    stack.push("andra");

    expect(stack.pop()).toBe("andra");
    expect(stack.peek()).toBe("första");
});