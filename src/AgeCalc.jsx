import React, { useState } from 'react';
import './AgeCalc.css'
function AgeCalc() {
    const [result, setResult] = useState("");

    function calc() {
        let date = parseInt(prompt("Enter birth date"));
        let month = parseInt(prompt("Enter birth month"));
        let year = parseInt(prompt("Enter birth year"));

        let today = new Date();

        let currentDate = today.getDate();
        let currentMonth = today.getMonth() + 1; 
        let currentYear = today.getFullYear();

        let age = currentYear - year;

        

        setResult(`Age is ${age} years`);
    }

    return (
        <div className="container">
            <h1>Enter the date of birth (DOB) of the person</h1>
            <button onClick={calc}>Calculate Age</button>

            <p>{result}</p>
        </div>
    );
}

export default AgeCalc;