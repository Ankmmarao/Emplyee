import React, { useState } from "react";

const Basic = () => {
    const [number, setNumber] = useState(0);

    const increment = () => {
        setNumber(number + 1);
    };
   const Reset=()=>{
    setNumber(0);
   }
    const decrement = () => {
        if(number>=1){
 setNumber(number - 1);
        }
       
    };

    const styles = {
        container: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh',
            background: 'linear-gradient(135deg, #fdfcfb, #e2d1c3)',
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
        },
        title: {
            fontSize: '2.5rem',
            color: '#333',
            marginBottom: '20px',
        },
        numberBox: {
            fontSize: '4rem',
            fontWeight: 'bold',
            color: '#2c3e50',
            backgroundColor: '#ecf0f1',
            borderRadius: '12px',
            padding: '20px 40px',
            margin: '20px 0',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        },
        buttonGroup: {
            display: 'flex',
            gap: '20px',
        },
        button: {
            padding: '12px 24px',
            fontSize: '1rem',
            fontWeight: '600',
            color: '#fff',
            backgroundColor: '#3498db',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
        },
        decrementButton: {
            backgroundColor: '#e74c3c',
        },
        buttonHover: {
            backgroundColor: '#2980b9',
        }
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Basic React Application</h1>
            <div style={styles.numberBox}>{number}</div>
            <div style={styles.buttonGroup}>
                <button
                    style={{ ...styles.button, ...styles.decrementButton }}
                    onClick={decrement}
                >
                    Decrement
                </button>
                <button
                    style={styles.button}
                    onClick={increment}
                >
                    Increment
                </button>
                <button
                    style={styles.button}
                    onClick={Reset}
                >
                    Reset
                </button>
            </div>
        </div>
    );
};

export default Basic;
