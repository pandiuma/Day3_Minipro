import React from "react";

function ShowHideText() {
    const isVisible = true;
    return (
    <div style={{ textAlign: "center", marginTop: "10px" }}>
        {isVisible && <h2>Hello, World!</h2>}
    </div>
    );
}

export default ShowHideText;