import React, { Component } from "react";

class ClockClass extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentTime: new Date().toLocaleTimeString()
    };
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({
        currentTime: new Date().toLocaleTimeString()
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }
   render() {
    return (
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h2>Current Time: {this.state.currentTime}</h2>
      </div>
    );
  }
}

export default ClockClass;