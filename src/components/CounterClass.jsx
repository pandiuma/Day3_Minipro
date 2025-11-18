import React, { Component } from "react";

class CounterClass extends Component {
  constructor(props) {
    super(props);
    this.state = {
      counter: 0
    };
  }

  incrementCounter = () => {
    this.setState({ counter: this.state.counter + 1 });
  };
   render() {
    return (
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h2>Counter: {this.state.counter}</h2>
        <button onClick={this.incrementCounter}>Increment</button>
      </div>
    );
  }
}

export default CounterClass;