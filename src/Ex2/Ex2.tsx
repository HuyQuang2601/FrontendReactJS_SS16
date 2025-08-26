import React, { Component } from "react";
import "./Ex2.css";

class LoginStatus extends Component {
  state = {
    isLoggedIn: false,
  };

  toggleLogin = () => {
    this.setState({ isLoggedIn: !this.state.isLoggedIn });
  };

  render() {
    const { isLoggedIn } = this.state;

    return (
      <div className="card">
        <p className="message">
          {isLoggedIn ? " Xin chào, User!" : " Vui lòng đăng nhập để tiếp tục."}
        </p>
        <button className="btn" onClick={this.toggleLogin}>
          {isLoggedIn ? "Đăng xuất" : "Đăng nhập"}
        </button>
      </div>
    );
  }
}

export default LoginStatus;
