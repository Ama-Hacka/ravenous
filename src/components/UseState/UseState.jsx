import React, { useState } from "react";


function LearnUseState() {
    const [name, setName] = useState('Guest');
    const [age, setAge] = useState(0);
    const [isEmployed, setIsEmployed] = useState(true);

    const incrementAge = () => {
        setAge(age + 1);
    }
    const updateName = () => {
        setName("John");
    }
    let userInput;
    const searchTerm = () => { 
        userInput = document.getElementById('UserImput').value;
        alert(userInput);
    }
    return (
        <div>
            <p>Your name is {name}</p>
            <button onClick={updateName}>Change Name</button>

             <p>Your age is {age}</p>
            <button onClick={incrementAge}>Increment</button>
            
            <input id= 'UserImput' placeholder="Enter"/>
            <button onClick={searchTerm}> submit</button>
        </div>
    );
}   

export default LearnUseState;