import React, { useEffect, useState } from "react";

const USER_DETAILS_URL = "https://jsonplaceholder.typicode.com/posts";

const Fetch = () => {
    const [user, setUser] = useState([]);

    const fetchUsers = async () => {
        try {
            const response = await fetch(USER_DETAILS_URL);
            const data = await response.json();
            setUser(data);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div>
            {user.map((item) => (
                <div key={item.id}>{item.title}</div>
            ))}
        </div>
    );
};

export default Fetch;
