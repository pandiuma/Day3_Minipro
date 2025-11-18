import React from "react";



function Welcome () {
    const messageStyle = {
    color: "red",
    fontSize: "24",
    fontWeight:"bold",
    textAlign:"center",
    marginTop:"40px"
    };

    return <h1 style={messageStyle}>Welcome to React Learning!</h1>;
}

export default Welcome;