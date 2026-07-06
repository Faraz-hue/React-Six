const data = [
    {
        id: "1",
        question: "What is React?",
        answer:
            "React is an open-source JavaScript library developed by Facebook for building fast and interactive user interfaces using reusable components."
    },
    {
        id: "2",
        question: "What is JSX?",
        answer:
            "JSX (JavaScript XML) is a syntax extension that allows developers to write HTML-like code inside JavaScript. It is transpiled into React.createElement() calls."
    },
    {
        id: "3",
        question: "What is the Virtual DOM?",
        answer:
            "The Virtual DOM is a lightweight copy of the real DOM. React compares the Virtual DOM with the previous version and updates only the changed elements in the real DOM, improving performance."
    },
    {
        id: "4",
        question: "What are React components?",
        answer:
            "Components are reusable, independent pieces of UI. React applications are built by combining multiple components."
    },
    {
        id: "5",
        question: "What is the difference between state and props?",
        answer:
            "Props are read-only data passed from a parent component to a child component. State is managed within a component and can change over time, causing the component to re-render."
    },
    {
        id: "6",
        question: "What is the useState Hook?",
        answer:
            "useState is a React Hook that allows functional components to store and update state. Updating the state triggers a re-render."
    },
    {
        id: "7",
        question: "What is useEffect used for?",
        answer:
            "useEffect is used to perform side effects such as fetching data, updating the document title, subscribing to events, or cleaning up resources."
    },
    {
        id: "8",
        question: "Why are keys important in React lists?",
        answer:
            "Keys help React identify which list items have changed, been added, or removed. Stable, unique keys improve rendering performance and prevent unexpected behavior."
    },
    {
        id: "9",
        question: "What is conditional rendering?",
        answer:
            "Conditional rendering allows React components to display different UI based on conditions using if statements, the ternary operator, or logical &&."
    },
    {
        id: "10",
        question: "What is lifting state up?",
        answer:
            "Lifting state up means moving shared state to the closest common parent component so multiple child components can access and update the same data."
    }
];

export default data;