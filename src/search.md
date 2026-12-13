1-  What is React?: React is a JavaScript library used to build user interfaces. It allows developers to create reusable UI components and manage how data is displayed on the screen.
2- What does Vite do? : vite is a frontend build tool used to create and run modern web applications. It provides a fast development server and builds the project for production.
3-What is the difference between main.tsx and App.tsx? : main.tsx is the entry point of a React application. It creates the React root and renders the main App component into the HTML page.
4- How does JSX differ from HTML? : JSX is a syntax extension for JavaScript that allows developers to write HTML-like markup inside JavaScript or TypeScript files 
5- Why do we use className? : React uses className instead of class in JSX to assign CSS classes to elements. This is because JSX represents DOM elements using JavaScript properties, where the property name is className.
6- Why must component names start with a capital letter? : React uses capitalization to distinguish custom components from built-in HTML elements. 
7- How do you display values using ? : In JSX, curly braces {} are used to embed JavaScript expressions inside the markup. They allow developers to display variables, perform calculations, and call functions.
8- What is the difference between an expression and a statement? : An expression is a piece of code that produces a value. 
A statement is an instruction that performs an action or controls the program flow. 
9- How do you pass strings, numbers, booleans, and objects as props? : React allows developers to pass different JavaScript values to components using props.
- Strings are passed using quotation marks.
- Numbers are passed using curly braces.
- Booleans are passed using curly braces.
10- Why should you avoid modifying props? : Props should not be modified because they are read-only. React expects components to treat props as immutable values
11- How do you define props using type or interface? : In TypeScript, we can define component props using either type or interface. Both provide type checking and help prevent incorrect data from being passed to components
12- How do you define optional props and provide default values? : In TypeScript, we use the question mark ? to make a prop optional. 
13 - How do ternary expressions and && work in JSX? :React uses JavaScript conditional expressions to display content based on conditions.

The ternary operator ? : displays one of two values depending on a condition.

The logical AND operator && displays content only when the condition is true. 

14- How do ?? and || behave differently with an empty string? :Both ?? and || are used to provide fallback values, but they behave differently.
15- Why does React need keys? : React uses keys to identify elements in a list. Keys help React understand which items have been added, removed, or changed 
16- Why can array indexes cause problems as keys? : Using array indexes as keys can cause problems when items are added, removed, or reordered.

This happens because indexes represent positions rather than unique identities.

React may associate the wrong data with a component after the list changes 
17- Can a component access key through its props? : No. React treats key as a special property used internally to identify elements in a list.

The key prop is not passed to the component as a normal prop.
18- What is the children prop? How can you type it using ReactNode? :The children prop is a special prop used to pass content between the opening and closing tags of a React component.
 