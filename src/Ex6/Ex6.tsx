import "./Ex6.css";
import { Component } from "react";

class ThemeSwitcher extends Component  {
  constructor(props) {
    super(props);
    this.state = {
      isDarkMode: false,
    };
  }

  toggleTheme = () => {
    this.setState((prevState) => ({
      isDarkMode: !prevState.isDarkMode,
    }));
  };

  render() {
    const { isDarkMode } = this.state;
    return (
      <div className={isDarkMode ? "dark-mode" : "light-mode"}>
        <h1>
          {isDarkMode ? " Chế độ Tối đang bật" : " Chế độ Sáng đang bật"}
        </h1>
        <button onClick={this.toggleTheme}>Chuyển theme</button>
      </div>
    );
  }
}

export default ThemeSwitcher;
