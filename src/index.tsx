import React from 'react'
import ReactDomClient from 'react-dom/client';
function App() {
    return <h1>Welcome to ultra minimal cli!</h1>
}

const domNode = document.getElementById('root');
const root = ReactDomClient.createRoot(domNode);
root.render(<App />);