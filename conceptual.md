### Conceptual Exercise

Answer the following questions below:

- What is React? When and why would you use it?
React is a JavaScript library for building user interfaces, particularly single-page applications. It was created by Facebook and focuses on building reusable UI components. You would use React when you need to build interactive, dynamic web applications with complex state management. It's especially useful when you have data that changes over time and you want the UI to efficiently update in response to those changes. React's component-based architecture makes it easier to maintain large applications and reuse code.

- What is Babel?

Babel is a JavaScript compiler (or transpiler) that converts modern JavaScript code into backwards-compatible JavaScript that can run in older browsers. It allows developers to use the latest JavaScript features without worrying about browser compatibility. In React development, Babel is essential for converting JSX syntax into regular JavaScript function calls that browsers can understand.

- What is JSX?

JSX (JavaScript XML) is a syntax extension for JavaScript that allows you to write HTML-like code directly in your JavaScript files. It looks like HTML but is actually JavaScript. For example, <h1>Hello World</h1> in JSX gets compiled by Babel into React.createElement('h1', null, 'Hello World'). JSX makes React components more readable and intuitive to write, as you can see the structure of your UI directly in your code.

- How is a Component created in React?

A component in React can be created in two main ways:

Function Component: A JavaScript function that returns JSX. This is the modern, preferred approach. Example: function MyComponent() { return <div>Hello</div>; }

Class Component: An ES6 class that extends React.Component and has a render() method. Example: class MyComponent extends React.Component { render() { return <div>Hello</div>; } }

- What are some difference between state and props?
  *State:

Data that is managed within a component. Can be changed by the component itself. When state changes, the component re-renders. Used for data that changes over time (like form inputs, toggles, etc.)

  *Props:

Data passed from a parent component to a child component. Read-only (immutable) from the child's perspective. Cannot be modified by the component receiving them. Used to pass data and event handlers down the component tree

- What does "downward data flow" refer to in React?

Downward data flow (also called "unidirectional data flow") means that data in React flows in one direction: from parent components down to child components through props. Child components cannot directly modify data in parent components. This makes the application more predictable and easier to debug because you can trace where data comes from. If a child needs to update parent data, the parent passes down a callback function via props that the child can invoke.

- What is a controlled component?

A controlled component is a form element (like input, textarea, or select) whose value is controlled by React state. The component's value is set by state, and any changes to the input trigger an onChange handler that updates the state. This makes React the "single source of truth" for the form data. Example:

const [value, setValue] = useState('');
<input value={value} onChange={(e) => setValue(e.target.value)} />

- What is an uncontrolled component?

An uncontrolled component is a form element that maintains its own internal state in the DOM, rather than having its value controlled by React state. You typically use a ref to access the value when needed (like on form submission) rather than tracking it with state on every change. Uncontrolled components are closer to traditional HTML form elements.

- What is the purpose of the `key` prop when rendering a list of components?

The key prop helps React identify which items in a list have changed, been added, or been removed. Keys give elements a stable identity across re-renders, allowing React to efficiently update the DOM by reusing existing elements when possible rather than recreating them. This improves performance and prevents bugs, especially when list items have their own state or include form inputs.

- Why is using an array index a poor choice for a `key` prop when rendering a list of components?

Using array indices as keys can cause problems when the list can be reordered, filtered, or modified. If items are added or removed, the indices change, which can lead to React associating the wrong state with the wrong component. This can cause rendering bugs, poor performance, or loss of component state. For example, if you delete the first item in a list, all subsequent items shift indices, causing React to incorrectly reuse components. It's better to use unique, stable identifiers from your data (like an ID field).

- Describe useEffect.  What use cases is it used for in React components?

useEffect is a Hook that lets you perform side effects in function components. It runs after the component renders and can optionally clean up before the component unmounts or before the effect runs again. Common use cases include:

-Fetching data from an API
-Setting up subscriptions or event listeners
-Manually manipulating the DOM
-Setting up timers
-Logging or analytics

useEffect takes two arguments: a function to run (the effect), and an optional dependency array that controls when the effect runs. If the dependency array is empty [], the effect runs only once after the initial render.

- What does useRef do?  Does a change to a ref value cause a rerender of a component?

useRef returns a mutable ref object whose .current property can hold any value. The key characteristic is that changing a ref's value does NOT cause a re-render of the component. The ref object persists across renders, maintaining the same reference. This makes refs useful for storing values that need to persist but shouldn't trigger re-renders when they change.

- When would you use a ref? When wouldn't you use one?

I would use a ref when im trying to access DOM elements directly, storing values that need to persist across renders but shouldnt trigger re-renders. Integrating with third-party DOM libraires and storing mutable values that dont affect rendering

I would not use a ref for any data that should be displayed in the UI (i would use state instead). When i dont need the component to re-render when the value changes. For data that should flow down to child components. Generalyl just not using refs to bypass React's data flow patterns.

- What is a custom hook in React? When would you want to write one?

A custom hook is a JavaScript function whose name starts with "use" and that can call other hooks. Custom hooks let you extract component logic into reusable functions, allowing you to share stateful logic between components without changing the component hierarchy. I would write a custom hook when:
-multiple components need the same stateful logic
-I want to simplify complex components by extracting logic
-I want to make my code more testable and maintainable.






