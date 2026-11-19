1. Javascript Intro & complete History of JS and ECMA
2. Data Types in detail(Primitive VS Reference)
3. Falsy values in JS
4. var VS let VS const
5. undefine VS something is not defined VS null
6. string methods
7. Operators (Arithmetic, assignment, logical, relational)
8. Difference b/w == & ===
9. Arrays
    - its all methods and properties
    - destructuring
    - Array.from()

10. loops
    - for loop
    - for of loop
    - for in loop

11. Functions
    - Simple
    - Expression
    - Arrow
    - lambda functions
    - functional calling and pointing

12. Callback function
13. DOM and its prpoerties and selectors
14. Objects 
    - The two ways of calling an object
15. this keyword
    - Different behaviour w.r.t the place of usage
16. Associative Array
17. Math and its methods
18. Hoisting
19. reducer functions
20. Dates and its functions
21. What is the default behavior of JS and what is the difference between sync and async programming?
22. API 
23. HTTP Status codes
24. JSON.parse and JSON.stringify
25. Promises and why we use it?
26. fetch, async, await 
27. local VS Session storage
28. What is Scope, Closures (with real world debouncing example with timer variable), lexical scoping
29. prototype
30. modules (import and export)
31. spread vs Rest
32. why [] !== [] ? 
33. Events and event propogation
    - phases of event and its flow
    - bubbling
    - capturing
    - how to stop these effects

34. Shallow copy VS Deep copy
35. nullish coalescing
36. Pure and impure function
37. call, apply and bind 
38. Create our own Custom Event in JS
    - for reference:- https://blog.logrocket.com/custom-events-in-javascript-a-complete-guide/#:~:text=A%20custom%20event%20can%20be%20created%20using%20the%20CustomEvent%20constructor,one%20using%20the%20Event%20constructor.

39. Debouncing VS Throttling        
https://medium.com/@bs903944/debounce-and-throttling-what-they-are-and-when-to-use-them-eadd272fe0be

40. promise.all VS Promise.allSettled
41. hashmap and its implementation, application
42. explain try catch block is synchronous or asynchronous ? and how exception handling behaves in sync and async mode ? role of async await in asynchronous code in try catch block ?
43. HttpOnly cookie ?
44. Difference b/w polling (with its types), websockets, cron jobs
45. How many error types are in JS ?

There are total 7 error types in JS , in which some of are below
    a. Syntax error:-       when you write wrong syntax    (if true {)
    b. Reference Error:-    when you call a variable that is not declared (console.log(a) but a is not declared)
    c. Type Error:-         when you perform an invalid operation  (null.name)
    d. Range Error          value out of range (new Array(-1))

46. what does the output of below code ?
    console.log('1');
    setTimeout(() => console.log('2'), 0);
    Promise.resolve().then(() => console.log('3'));
    queueMicrotask(() => console.log('4'));
    (
    async () => {
        console.log('5'); 
        await null; 
        console.log('6'); }
    )();
    console.log('7');

48. Concurrency limits in javascript?
49. What is CSRF and CSRF token implementation in js
50. What is XSS (Cross site scripting) and XSS token implementation in js
50. what is idempotancy and its implementation in js

