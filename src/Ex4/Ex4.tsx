import React, { Component } from "react";

class ClickCounter extends Component {
  state = {
    count: 0,
  };

  handleClick = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div className="counter-container">
        <h2>Bạn đã click {this.state.count} lần</h2>
        <button onClick={this.handleClick} >
          Click me
        </button>
      </div>
    );
  }
}

export default ClickCounter;
