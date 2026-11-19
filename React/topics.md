1. React Intro and why we move from VanillaJS to ReactJS
2. SPA (Single Page Application)
3. Components.
4. Virtual DOM
    - its importance
    - Real Dom VS Virtual DOM
    - 
5. imperative VS Declarative approach
6. What is JSX
7. What is props
8. What is composition
9. children
10. Two way data Binding
11. Data Passing
    - parent to child
    - child to parent
    - What is meant by State Lifting up
12. Fragments & Portals
13. What is the difference b/w Controlled and Un Controlled Component
14. Debouncing
15. The Two Types of state in React JS
16. Context API
17. Custom Hooks
18. Barrel Approach of import and export of components
19. Suspense and fallback
20. Higher Order Components 
21. Custom hooks
22. what are stale closures in ReactJS

18. Redux(Simple/toolkit)
    - Why redux?
    - The 4 principles of Redux
    - Redux Flow
    - Actions
    - reducers
        - Combine Reducers
    - redux Constants
    - store
    - middlewares in Redux
    - difference b/w mutable and immutable states in Redux and redux toolkit
    - synchronous and asyncronous working change in Core Redux
    - synchronous and asyncronous working change in toolkit

19. react-redux
    - Why react-redux if we have already redux installed. 
    - useDispatch()
    - useSelector
    




# HOOKS
1. useState()
    - 1st method is directly update the state for eg:- setState([...state, newState])
    - update state on the behalf of the reference of the previous value 
       for eg:- setState((prev)=> [...prev, newSate])

2. useRef
    - Its work as an alternate of document.getElementById() method to target in JS

3. useEffect()
    - its purpose
    - its three approaches
    - cleanup function

4. useReducer()
5. useContext()
6. React.memo()
7. useCallback()
8. useMemo()

9. what is the difference between useEffect() and useLayoutEffect().
A) Both the hook sare used to perform side effects whjen the component mount to the dom.useEffect() run when the component mount and browser screen has updated. it is useful for task like data fetching, or subscribing an event.
useLayoutEffect() run when the component mount but before the browser screen gets updated. it is useful for task like target DOM elements before the screen gets updated

Q) What is meant by profiling in React app and how it is done and what change we feel with and without profiling ?
Q) What dengerouslySetInnerHtml do ?

Q) what is meant by code splitting ? and how we can implement in ReactJS by using Suspence and React.lazy()
Q) what is the use of useTransition() and useDeferredValue() in reactJS ?
Q) what is meant by StrictMode in reactjs?
Q) what is middleware in redux and why we need to use this ?

Hooks refernce:- https://github.com/devahtesham/Complex-Hooks-ReactJS
