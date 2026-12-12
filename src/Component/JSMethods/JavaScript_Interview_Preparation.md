# JavaScript Interview Preparation

Point-wise interview answers, examples, and coding exercises from basic through advanced JavaScript. Examples use modern ECMAScript syntax. Host APIs differ between browsers, servers, and other runtimes.

## Table of Contents

1. [Basic JavaScript](#1-basic-javascript)
2. [Intermediate JavaScript](#2-intermediate-javascript)
3. [Advanced JavaScript](#3-advanced-javascript)
4. [Coding Interview Questions](#4-coding-interview-questions)
5. [Output-Based Coding Questions](#5-output-based-coding-questions)

---

## 1. Basic JavaScript

### Question 1: What is JavaScript?

**Answer:**
1. JavaScript is a high-level, dynamically typed programming language standardized as ECMAScript.
2. The language defines syntax and behavior; a runtime provides host APIs such as the browser DOM, timers, or networking.
3. JavaScript is used in browsers, servers, tooling, and applications.
4. The APIs available to JavaScript depend on its host runtime; the language itself does not include browser or native platform APIs.

**Example**

```js
const greet = (name) => `Hello, ${name}!`;
console.log(greet("Ada")); // Output: Hello, Ada!
```

### Question 2: What are JavaScript's data types?

**Answer:**
1. The primitive types are `undefined`, `null`, `boolean`, `number`, `bigint`, `string`, and `symbol`.
2. Objects are non-primitive values; arrays, functions, dates, maps, and sets are objects.
3. Primitive values are immutable; objects are accessed through references and can be mutable.
4. `undefined` commonly represents a missing/unassigned value; `null` is an explicit absence value. Their exact meaning depends on the program's data contract.
5. `typeof null` returns `"object"` for historical reasons. Use `value === null` to test null.
6. Use `Array.isArray(value)` to distinguish arrays from ordinary objects and `Number.isNaN(value)` to test `NaN`.

**Example**

```js
console.log(typeof 12n);          // "bigint"
console.log(typeof null);         // "object" (historic quirk)
console.log(Array.isArray([]));   // true
console.log(Number.isNaN(NaN));   // true
// Output: "bigint", "object", true, true (one value per line).
```

### Question 3: How do `var`, `let`, and `const` differ?

**Answer:**
1. `var` is function-scoped (or global in a script), can be redeclared, and is initialized to `undefined` during declaration instantiation.
2. `let` is block-scoped, can be reassigned, and cannot be redeclared in the same lexical scope.
3. `const` is block-scoped, cannot be reassigned, and must be initialized at declaration.
4. `let` and `const` bindings are inaccessible during their temporal dead zone (TDZ).
5. `const` prevents rebinding, not mutation of the referenced object.
6. Prefer `const` by default, `let` when reassignment is needed, and avoid `var` in new code.

**Example**

```js
const user = { name: "Ada" };
user.name = "Grace"; // allowed: the object itself is not frozen
console.log(user.name); // Output: Grace
// user = {};        // TypeError: cannot reassign the const binding
```

### Question 4: What are scope, hoisting, and the temporal dead zone?

**Answer:**
1. Scope determines where a binding can be read or changed: global, function, or block scope.
2. Lexical scope is determined by where code is written; identifier lookup follows the scope chain.
3. Hoisting describes declaration instantiation before a scope's statements execute; declarations are not literally moved in source code.
4. Function declarations are available throughout their scope.
5. `var` bindings exist and begin as `undefined`; accessing a `let` or `const` binding before initialization throws a `ReferenceError`.

**Example**

```js
console.log(message); // undefined
var message = "ready";

// console.log(value); // ReferenceError: value is in the TDZ
let value = 3;
// Output: undefined
```

### Question 5: What is type conversion and coercion?

**Answer:**
1. Explicit conversion is requested by code, for example `Number("42")`.
2. Coercion is implicit conversion performed by an operator or language operation.
3. `+` can concatenate strings; arithmetic operators such as `-` perform numeric conversion.
4. Prefer `===` to `==` unless coercive equality is intentional and understood.
5. Falsy values include `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, and `NaN`; empty arrays and objects are truthy.

**Example**

```js
console.log(Number("42")); // 42
console.log("5" + 2);      // "52"
console.log("5" - 2);      // 3
console.log(0 == false);   // true
console.log(0 === false);  // false
// Output: 42, "52", 3, true, false (one value per line).
```

### Question 6: How do operators, conditionals, and loops work?

**Answer:**
1. Operators include arithmetic, assignment, comparison, logical, bitwise, and conditional operators.
2. `&&`, `||`, and `??` short-circuit and return operand values, not necessarily booleans.
3. `||` falls back for any falsy value; `??` falls back only for `null` or `undefined`.
4. `if/else`, `switch`, and `?:` express conditional choices.
5. `for`, `while`, and `do...while` repeat statements; `for...of` iterates values and `for...in` iterates enumerable string keys.
6. Use `for...of` for array values. When using `for...in`, account for inherited enumerable properties if they matter.

**Example**

```js
const quantity = 0;
console.log(quantity ?? 10); // 0
console.log(quantity || 10); // 10
// Output: 0, then 10.
```

### Question 7: What are functions, callbacks, and arrow functions?

**Answer:**
1. Functions are first-class values: they can be stored, passed as arguments, and returned.
2. A callback is a function passed to another function to be called later or at a defined point.
3. Function declarations, function expressions, and arrow functions have different syntax and declaration behavior.
4. Arrow functions capture `this` lexically and do not have their own `arguments` or constructor behavior.
5. Default parameters provide values when an argument is `undefined`; `return` provides a function's result.
6. Anonymous functions have no explicit name. An IIFE is a function expression invoked immediately; modules usually remove the need for IIFEs as a scope wrapper.

**Example**

```js
function multiply(a, b = 1) {
  return a * b;
}
const square = (number) => number * number;
console.log(multiply(4), square(3)); // 4 9
// Output: 4 9
```

### Question 8: What are strings, arrays, and common array methods?

**Answer:**
1. Strings are immutable; methods such as `slice`, `includes`, `replace`, `split`, `trim`, and `toLowerCase` return values.
2. Arrays are ordered indexed objects. `map` transforms, `filter` selects, `find` returns the first match, and `reduce` accumulates.
3. `some` checks whether any item matches; `every` checks whether all items match.
4. `slice` returns a shallow copy of a range; `splice` changes the original array.
5. Methods including `push`, `pop`, `shift`, `unshift`, `splice`, `sort`, and `reverse` mutate the array.
6. `sort()` sorts values as strings by default; numeric sorting needs a comparator.

**Example**

```js
const values = [1, 2, 3, 4];
const result = values.filter((value) => value % 2 === 0).map((value) => value * 10);
console.log(result); // [20, 40]
console.log([10, 2, 1].sort((a, b) => a - b)); // [1, 2, 10]
// Output: [20, 40], then [1, 2, 10].
```

### Question 9: How do objects and object methods work?

**Answer:**
1. Objects store properties as keys and values; property keys are strings or symbols.
2. Dot notation is convenient for known identifier keys; bracket notation supports computed keys.
3. `Object.keys`, `Object.values`, and `Object.entries` inspect own enumerable string-keyed properties.
4. `Object.hasOwn(object, key)` checks for an own property without trusting an overridden `hasOwnProperty`.
5. Object methods are functions stored as properties. For ordinary functions, `this` depends on the call site.
6. Spread and `Object.assign` make shallow copies; nested object references remain shared.

**Example**

```js
const person = { name: "Ada", role: "engineer" };
const { name, ...details } = person;
console.log(name, Object.keys(details)); // Ada ["role"]
// Output: Ada ["role"].
```

### Question 10: Explain destructuring, rest, spread, optional chaining, and nullish coalescing.

**Answer:**
1. Destructuring extracts array elements or object properties into bindings.
2. Rest gathers remaining items; spread expands iterable elements or enumerable object properties.
3. Optional chaining (`?.`) stops a property/method access when the left value is nullish.
4. Nullish coalescing (`??`) uses a fallback only for `null` and `undefined`.
5. Spread is shallow and does not deep-clone nested objects.

**Example**

```js
const profile = { name: "Ada", address: { city: "London" } };
const { name, ...other } = profile;
const city = profile.address?.city ?? "Unknown";
console.log(name, other.address.city, city); // Ada London London
// Output: Ada London London.
```

### Question 11: How does JSON serialization work?

**Answer:**
1. `JSON.stringify` converts JSON-compatible values to JSON text; `JSON.parse` parses JSON text and throws on invalid JSON.
2. JSON does not preserve functions, symbols, prototypes, or `undefined` object properties.
3. `NaN` and infinities serialize as `null`; circular references cause serialization to throw.
4. JSON is not a universal deep-copy mechanism and should not be used to clone arbitrary objects.
5. Validate external data after parsing; valid JSON is not necessarily valid application data.

**Example**

```js
const text = JSON.stringify({ id: 7 });
console.log(JSON.parse(text).id); // 7
// Output: 7
```

---

## 2. Intermediate JavaScript

### Question 12: What are execution contexts, the call stack, and closures?

**Answer:**
1. An execution context tracks bindings and the execution state of global code or a function.
2. The call stack tracks nested function calls; a function call pushes a frame and returning removes it.
3. Lexical environments hold bindings and links to outer environments.
4. A closure is a function together with access to bindings in its lexical environment.
5. Closures support private state and callbacks, but can retain objects longer than intended.

**Example**

```js
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const next = makeCounter();
console.log(next(), next()); // 1 2
// Output: 1 2
```

### Question 13: How does `this` work with `call`, `apply`, and `bind`?

**Answer:**
1. For ordinary functions, `this` is generally determined by the call site.
2. `call(receiver, ...args)` invokes immediately with the supplied receiver.
3. `apply(receiver, argsArray)` also invokes immediately but takes arguments in an array-like value.
4. `bind(receiver, ...args)` returns a function with a bound receiver and optional leading arguments.
5. Arrow functions use lexical `this`; `call`, `apply`, and `bind` cannot change it.
6. A detached object method can lose its expected receiver.

**Example**

```js
function greet(prefix) {
  return `${prefix}, ${this.name}`;
}
const person = { name: "Ada" };
console.log(greet.call(person, "Hello")); // Hello, Ada
// Output: Hello, Ada
```

### Question 14: What are promises and `async`/`await`?

**Answer:**
1. A promise represents the eventual fulfillment or rejection of an asynchronous operation.
2. Promise states are pending, fulfilled, or rejected; settlement is final.
3. `.then()` returns a new promise; returned values fulfill it and thrown errors reject it.
4. Promises and `async`/`await` help structure asynchronous code and avoid deeply nested callback chains (often called callback hell).
5. An `async` function always returns a promise; `await` pauses that function's continuation, not the JavaScript thread.
6. Use `try/catch` around awaited operations when the error can be handled meaningfully; otherwise propagate it.
7. Independent operations can run concurrently with `Promise.all`; sequential `await`s are appropriate when later work depends on earlier results.

**Example**

```js
async function loadLabel() {
  const result = await Promise.resolve("ready");
  return result;
}
loadLabel().then(console.log); // ready
// Output: ready (in a later promise reaction).
```

### Question 15: How do `Promise.all`, `allSettled`, `race`, and `any` differ?

**Answer:**
1. `Promise.all` fulfills when every input fulfills and rejects when an input rejects; it does not cancel other work.
2. `Promise.allSettled` waits for every outcome and returns a status record for each input.
3. `Promise.race` settles with the first input to settle, whether fulfilled or rejected.
4. `Promise.any` fulfills with the first fulfillment; if all reject, it rejects with `AggregateError`.
5. Use the combinator that matches the desired failure and completion policy.

### Question 16: Explain the event loop, microtasks, and timers.

**Answer:**
1. Synchronous JavaScript runs to completion on its execution thread.
2. The host runtime coordinates asynchronous I/O, timers, and queued callbacks.
3. Promise reactions are queued as microtasks; timers are scheduled as tasks (often informally called macrotasks).
4. In common browser and Node scheduling, synchronous code runs first, then queued microtasks, then a timer task.
5. `setTimeout` schedules a callback after a minimum delay; `setInterval` requests repeated callbacks until cleared, but neither guarantees exact timing.
6. A zero-delay timer means “not before a later scheduling opportunity,” not “immediately.”
7. Exact scheduling details depend on the host runtime; long synchronous work can block responsiveness.

**Example**

```js
console.log("A");
setTimeout(() => console.log("timer"), 0);
Promise.resolve().then(() => console.log("promise"));
console.log("B");
// Output: A, B, promise, timer.
```

**Typical output:** `A`, `B`, `promise`, `timer`.

### Question 17: What are prototypes, constructor functions, classes, and inheritance?

**Answer:**
1. JavaScript objects can delegate property lookup through a prototype chain.
2. Constructor functions have a `prototype` object used for instances created with `new`.
3. `class` syntax provides a structured way to define constructors and methods on prototypes.
4. `extends` establishes prototype inheritance; `super` calls a parent constructor or method.
5. Prefer composition when it models the design more simply than deep inheritance.

**Example**

```js
class Animal {
  constructor(name) { this.name = name; }
  speak() { return `${this.name} makes a sound`; }
}
class Dog extends Animal {
  speak() { return `${this.name} barks`; }
}
console.log(new Dog("Rex").speak()); // Rex barks
// Output: Rex barks
```

### Question 18: How do shallow copies, deep copies, and object integrity methods differ?

**Answer:**
1. Assigning an object copies its reference, not the object.
2. Spread syntax and `Object.assign` make shallow copies; nested references remain shared.
3. `Object.freeze` prevents changes to an object's own properties but is shallow.
4. `Object.seal` prevents adding/removing own properties but allows writes to existing writable properties.
5. `structuredClone` supports many structured-cloneable values and cycles, but not functions or arbitrary prototype preservation; check runtime support.
6. Choose a clone strategy based on the data types and invariants the application actually uses.

**Example**

```js
const original = { nested: { value: 1 } };
const copy = { ...original };
copy.nested.value = 2;
console.log(original.nested.value); // 2: nested reference is shared
// Output: 2
```

### Question 19: What are `Map`, `Set`, `WeakMap`, and `WeakSet`?

**Answer:**
1. `Map` stores key/value pairs and allows keys of any type.
2. `Set` stores unique values according to SameValueZero equality.
3. `WeakMap` uses weakly held object keys and is not enumerable.
4. `WeakSet` uses weakly held object values and is not enumerable.
5. Weak collections are useful for metadata associated with object lifetimes; they cannot be iterated because entries may be collected at any time.

### Question 20: What are higher-order functions, pure functions, currying, recursion, and memoization?

**Answer:**
1. A higher-order function accepts a function, returns a function, or both.
2. A pure function returns the same result for the same inputs and has no observable side effects.
3. Currying transforms a multi-argument function into a chain of functions that take arguments over multiple calls.
4. Recursion solves a problem by reducing it to smaller cases; it needs a base case and may exhaust the call stack.
5. Memoization caches results; define cache keys and a bounded lifetime when inputs or result sets can grow.
6. Functional patterns can improve composition but should not obscure straightforward code.

**Example**

```js
const add = (a) => (b) => a + b;
console.log(add(2)(3)); // 5
// Output: 5
```

### Question 21: How do debouncing and throttling differ?

**Answer:**
1. Debouncing delays work until calls stop for a configured interval.
2. Throttling limits how often work runs during repeated calls.
3. Debouncing suits search input; throttling can suit frequent scroll or resize events.
4. Production implementations may need cancellation, trailing calls, leading calls, and max-wait behavior.
5. Test timer-based code with fake timers and consider callback errors and component cleanup.

### Question 22: How should errors and ES modules be handled?

**Answer:**
1. Throw meaningful `Error` objects for exceptional failures and preserve causes when wrapping errors.
2. Use `try/catch/finally` for cleanup and handling; do not silently swallow errors.
3. ES modules use named/default `export` and `import`; modules have their own scope.
4. Dynamic `import()` loads a module asynchronously when needed.
5. Error handling should preserve actionable context and avoid logging credentials or personal data.

---

## 3. Advanced JavaScript

### Question 23: How does a JavaScript engine execute and optimize code?

**Answer:**
1. Engines parse source and create internal representations before execution.
2. Modern engines may interpret and compile code, then optimize frequently executed paths.
3. Just-in-time optimization uses assumptions; changed assumptions can cause deoptimization.
4. V8 is used by Chromium and Node.js; other runtimes use different engines.
5. Profile the actual target runtime instead of assuming engine-specific behavior.

### Question 24: How do memory management, garbage collection, and memory leaks relate?

**Answer:**
1. Garbage collectors reclaim objects that are no longer reachable from program roots.
2. A leak occurs when unneeded data remains reachable, not merely because allocation occurred.
3. Common causes include unremoved listeners, retained timers, unbounded caches, subscriptions without cleanup, and closures retaining large values.
4. Compare memory over repeatable workloads and inspect retaining paths with runtime/platform profiling tools.
5. Setting a variable to `null` does not guarantee immediate collection.

### Question 25: What are event bubbling, capturing, propagation, and delegation?

**Answer:**
1. In browser DOM events, propagation commonly has capture, target, and bubble phases.
2. Event delegation uses one ancestor handler to handle events from descendants.
3. `stopPropagation` changes propagation and should be used only when needed.
4. These propagation details are specific to browser DOM events; other hosts expose their own event systems.

**Browser-only example**

```js
document.querySelector("#list").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-id]");
  if (button) console.log(button.dataset.id);
});
// Output: clicking a matching button logs its data-id; other clicks log nothing.
```

### Question 26: What are iterators, generators, symbols, `Proxy`, and `Reflect`?

**Answer:**
1. An iterable provides `[Symbol.iterator]`; an iterator's `next()` returns `{ value, done }`.
2. A generator (`function*`) pauses at `yield` and produces an iterator.
3. A Symbol is a unique primitive used for non-colliding keys and well-known protocols.
4. A Proxy intercepts operations such as property reads and writes; traps must respect object invariants.
5. Reflect provides methods corresponding to many object operations and is useful inside Proxy traps.
6. Prefer ordinary data structures unless metaprogramming solves a concrete problem.

### Question 27: What are lazy evaluation and referential equality?

**Answer:**
1. Lazy evaluation delays computation until a value is needed. `&&`, `||`, `??`, conditional expressions, and generators can avoid unnecessary work.
2. Array methods such as `map` are eager and create their result immediately.
3. Objects compare equal with `===` only when both values reference the same object.
4. Shallow comparison checks top-level values/references; deep comparison recursively inspects contents and may be costly or fail on cycles.
5. Frameworks that rely on reference identity to detect changes can miss mutations; produce new values when updating state.

### Question 28: How do workers and asynchronous race prevention work?

**Answer:**
1. A promise does not make CPU-heavy work parallel.
2. Browser Web Workers run scripts on separate threads and communicate through messages; transferable objects can move ownership of supported data.
3. Worker APIs are host-specific; other runtimes provide their own threading and native integration options.
4. A race occurs when overlapping operations complete in an order that violates the intended result.
5. Cancel obsolete requests when supported, tag requests and ignore stale results, serialize operations when order matters, or make server writes idempotent.
6. `AbortController` support depends on the target runtime/network stack, and client cancellation does not guarantee the server did not process a request.

### Question 29: What are browser storage APIs and common web security risks?

**Answer:**
1. Cookies, `localStorage`, and `sessionStorage` are browser APIs, not part of the JavaScript language itself.
2. Cookies are browser-managed and may be sent automatically with matching requests; use appropriate `Secure`, `HttpOnly`, and `SameSite` settings for the threat model.
3. `localStorage` is persistent origin-scoped string storage; `sessionStorage` is scoped to a browser tab/session.
4. XSS lets injected script execute in a page's context; mitigate with safe rendering, output encoding, and avoiding unsafe HTML injection.
5. CSRF abuses ambient browser credentials; mitigations include SameSite cookie settings, anti-CSRF tokens, and origin validation.
6. Other runtimes need runtime-specific storage APIs; do not assume browser storage exists outside a browser.

---

## 4. Coding Interview Questions

### Question 30: How do you reverse a string, reverse word order, and reverse each word?

**Answer:**
1. `[...text]` iterates Unicode code points; complex grapheme clusters may require `Intl.Segmenter`.
2. Reversing word order and reversing each word are distinct operations.
3. Define whitespace and punctuation handling before coding.

```js
const reverseString = (text) => [...text].reverse().join("");
const reverseWords = (sentence) => sentence.trim().split(/\s+/).reverse().join(" ");
const reverseEachWord = (sentence) =>
  sentence.split(" ").map((word) => [...word].reverse().join("")).join(" ");

console.log(reverseString("hello"));               // "olleh"
console.log(reverseWords("learn JavaScript now")); // "now JavaScript learn"
console.log(reverseEachWord("hi there"));           // "ih ereht"
// Output: "olleh", "now JavaScript learn", "ih ereht" (one value per line).
```

### Question 31: How do you check a palindrome and anagrams?

**Answer:**
1. Normalize input according to the requirements (case, whitespace, punctuation, and locale).
2. A palindrome equals its reverse after normalization.
3. Anagrams have equal character counts after normalization; sorting is simple but typically costs `O(n log n)`.
4. The following example is ASCII-oriented; production multilingual code should use Unicode normalization and locale-aware rules.

```js
const normalize = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
const isPalindrome = (text) => {
  const value = normalize(text);
  return value === [...value].reverse().join("");
};
const areAnagrams = (left, right) =>
  normalize(left).split("").sort().join("") === normalize(right).split("").sort().join("");

console.log(isPalindrome("A man, a plan, a canal: Panama")); // true
console.log(areAnagrams("listen", "silent"));                 // true
// Output: true, then true.
```

### Question 32: How do you find duplicate characters and frequencies?

**Answer:**
1. Traverse once and increment a count for each item.
2. Use `Map` for arbitrary keys; an ordinary object is suitable for carefully constrained string keys.
3. Filter counts greater than one to produce duplicates.

```js
const frequency = (items) => {
  const counts = new Map();
  for (const item of items) counts.set(item, (counts.get(item) ?? 0) + 1);
  return counts;
};
const duplicates = (text) =>
  [...frequency(text)].filter(([, count]) => count > 1).map(([char]) => char);

console.log(duplicates("banana")); // ["a", "n"]
console.log([...frequency(["a", "b", "a"])]); // [["a", 2], ["b", 1]]
// Output: ["a", "n"], then [["a", 2], ["b", 1]].
```

### Question 33: How do you remove duplicates and find min, max, and second-largest values?

**Answer:**
1. `Set` preserves first-seen order while removing duplicate primitive values.
2. Handle empty arrays explicitly for min/max.
3. Clarify whether “second largest” means second distinct value.
4. Sorting is concise but costs `O(n log n)`; a one-pass algorithm is preferable for very large arrays.

```js
const unique = (items) => [...new Set(items)];
const minMax = (numbers) => {
  if (numbers.length === 0) throw new Error("Expected at least one number");
  return { min: Math.min(...numbers), max: Math.max(...numbers) };
};
const secondLargest = (numbers) => {
  const values = [...new Set(numbers)].sort((a, b) => b - a);
  if (values.length < 2) throw new Error("Expected at least two distinct numbers");
  return values[1];
};
console.log(unique([1, 2, 1]), minMax([4, -1, 7]), secondLargest([5, 1, 5, 3]));
// Output: [1, 2] { min: -1, max: 7 } 3
```

### Question 34: How do you find a missing number, even/odd values, and sort numbers?

**Answer:**
1. The sum formula assumes exactly one missing number from `0..n`, with no duplicates or out-of-range values.
2. Use remainder by two to partition even and odd numbers.
3. Supply a comparator for numeric `sort`.

```js
const missingFromZeroToN = (values, n) =>
  (n * (n + 1)) / 2 - values.reduce((sum, value) => sum + value, 0);
const partition = (values) => ({
  even: values.filter((value) => value % 2 === 0),
  odd: values.filter((value) => value % 2 !== 0),
});
console.log(missingFromZeroToN([0, 1, 3, 4], 4)); // 2
console.log(partition([1, 2, 3])); // { even: [2], odd: [1, 3] }
console.log([10, 2, 1].sort((a, b) => a - b)); // [1, 2, 10]
// Output: 2, { even: [2], odd: [1, 3] }, [1, 2, 10] (one value per line).
```

### Question 35: How do you flatten nested arrays and find common elements?

**Answer:**
1. Recursion is concise for moderate nesting but can hit stack limits for extreme depth.
2. A `Set` makes membership tests efficient and removes duplicate common values.
3. Specify whether the result should preserve duplicates and order.

```js
const flatten = (items) =>
  items.reduce((result, item) => result.concat(Array.isArray(item) ? flatten(item) : item), []);
const common = (left, right) => {
  const rightSet = new Set(right);
  return [...new Set(left.filter((item) => rightSet.has(item)))];
};
console.log(flatten([1, [2, [3]], 4])); // [1, 2, 3, 4]
console.log(common([1, 2, 2, 3], [2, 3])); // [2, 3]
// Output: [1, 2, 3, 4], then [2, 3].
```

### Question 36: How do you implement prime, Fibonacci, factorial, and FizzBuzz programs?

**Answer:**
1. A prime integer is at least two and has no divisor up to its square root.
2. Fibonacci iteratively updates two previous values.
3. Factorial accepts non-negative integers; large results can exceed `Number` precision.
4. FizzBuzz checks divisibility by 15 before 3 and 5.

```js
const isPrime = (n) => {
  if (!Number.isInteger(n) || n < 2) return false;
  for (let divisor = 2; divisor <= Math.sqrt(n); divisor++) {
    if (n % divisor === 0) return false;
  }
  return true;
};
const fibonacci = (count) => {
  const result = [];
  for (let i = 0, a = 0, b = 1; i < count; i++) {
    result.push(a);
    [a, b] = [b, a + b];
  }
  return result;
};
const factorial = (n) => {
  if (!Number.isInteger(n) || n < 0) throw new RangeError("Expected a non-negative integer");
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
};
const fizzBuzz = (n) =>
  Array.from({ length: n }, (_, index) => {
    const value = index + 1;
    return value % 15 === 0 ? "FizzBuzz" : value % 3 === 0 ? "Fizz" : value % 5 === 0 ? "Buzz" : value;
  });
console.log(isPrime(11), fibonacci(7), factorial(5), fizzBuzz(5));
// Output: true [0, 1, 1, 2, 3, 5, 8] 120 [1, 2, "Fizz", 4, "Buzz"].
```

### Question 37: How do you implement custom `map`, `filter`, and `reduce`?

**Answer:**
1. Each callback receives the item, index, and original array.
2. Native methods skip sparse-array holes; the examples do as well.
3. This `reduce` implements the optional initial-value behavior and throws for an empty array without an initial value.
4. A production polyfill must also validate the receiver, callback, and full ECMAScript edge cases.

```js
const myMap = (array, callback) => {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    if (i in array) result[i] = callback(array[i], i, array);
  }
  return result;
};
const myFilter = (array, callback) => {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    if (i in array && callback(array[i], i, array)) result.push(array[i]);
  }
  return result;
};
function myReduce(array, callback, initialValue) {
  let i = 0;
  let accumulator = initialValue;
  if (arguments.length < 3) {
    while (i < array.length && !(i in array)) i++;
    if (i >= array.length) throw new TypeError("Reduce of empty array with no initial value");
    accumulator = array[i++];
  }
  for (; i < array.length; i++) {
    if (i in array) accumulator = callback(accumulator, array[i], i, array);
  }
  return accumulator;
}
console.log(myMap([1, 2], (n) => n * 2)); // [2, 4]
console.log(myFilter([1, 2, 3], (n) => n > 1)); // [2, 3]
console.log(myReduce([1, 2, 3], (sum, n) => sum + n, 0)); // 6
// Output: [2, 4], [2, 3], and 6 (one value per line).
```

### Question 38: How do you implement debounce and throttle?

**Answer:**
1. Debounce runs after calls have stopped for the configured interval.
2. Throttle limits execution frequency; this example is leading-edge only.
3. Production variants may require cancellation and trailing execution.

```js
function debounce(callback, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => callback.apply(this, args), delay);
  };
}
function throttle(callback, interval) {
  let lastRun = -Infinity;
  return function (...args) {
    const now = Date.now();
    if (now - lastRun >= interval) {
      lastRun = now;
      callback.apply(this, args);
    }
  };
}
// Output: debounce calls once after a quiet interval; this throttle invokes at most once per interval.
```

---

## 5. Output-Based Coding Questions

### Question 39: What output do hoisting, closures, promises, and reference examples produce?

**Answer:**
1. `var` is initialized to `undefined` before its assignment.
2. `let` is inaccessible during its TDZ, even through `typeof`.
3. `let` in a `for` loop creates a per-iteration binding.
4. Promise reactions run after synchronous code in the common microtask model.
5. Object assignment copies a reference, so both names observe the same mutation.

```js
console.log(typeof value); // "undefined"
var value = 1;

const callbacks = [];
for (let i = 0; i < 3; i++) callbacks.push(() => i);
console.log(callbacks.map((callback) => callback())); // [0, 1, 2]

console.log("start");
Promise.resolve().then(() => console.log("microtask"));
console.log("end"); // order: start, end, microtask
// Output: undefined, [0, 1, 2], then start, end, microtask.
```

**Note:** Do not run `typeof lexicalName` before a `let` declaration; it throws `ReferenceError` because of the TDZ.
