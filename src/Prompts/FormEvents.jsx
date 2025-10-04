import React, { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // ✅ Required toastify styles

const FormEvents = () => {
    const [userName, setUsername] = useState("");

    const getUsername = (event) => {
        setUsername(event.target.value);
    };

    const handleSubmit = () => {
        if (userName.trim() === "") {
            toast.error("Name cannot be empty!");
        } else {
            toast.success(`Submitted: ${userName}`);
            console.log("Submitted:", userName);
        }
    };

    const styles = {
        container: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100vh",
            background: "linear-gradient(to right, #e0c3fc, #8ec5fc)",
            fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
        },
        heading: {
            fontSize: "2.5rem",
            color: "#333",
            marginBottom: "20px",
        },
        label: {
            fontSize: "1.2rem",
            marginBottom: "10px",
        },
        input: {
            padding: "10px",
            fontSize: "1rem",
            width: "250px",
            border: "1px solid #ccc",
            borderRadius: "5px",
            outline: "none",
            marginBottom: "20px",
        },
        button: {
            padding: "10px 20px",
            fontSize: "1rem",
            fontWeight: "bold",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            transition: "background-color 0.3s ease",
        },
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.heading}>{userName || "Your Name Appears Here"}</h1>
            <label style={styles.label}>Enter Name:</label>
            <input
                type="text"
                value={userName}
                onChange={getUsername}
                placeholder="Type your name"
                style={styles.input}
            />
            <button
                style={styles.button}
                onClick={handleSubmit}
                onMouseOver={(e) => (e.target.style.backgroundColor = "#45a049")}
                onMouseOut={(e) => (e.target.style.backgroundColor = "#4CAF50")}
            >
                Submit
            </button>

            {/* ✅ Required to render toast notifications */}
            <ToastContainer position="top-center" autoClose={3000} />
        </div>
    );
};

export default FormEvents;
