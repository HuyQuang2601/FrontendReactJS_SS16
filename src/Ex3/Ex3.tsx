import "bootstrap/dist/css/bootstrap.min.css";

const ButtonList = () => {
  return (
    <div style={{ padding: "20px", backgroundColor: "#2c2c2c" }}>
      <button className="btn btn-primary m-1">Primary</button>
      <button className="btn btn-secondary m-1">Secondary</button>
      <button className="btn btn-success m-1">Success</button>
      <button className="btn btn-warning m-1">Warning</button>
      <button className="btn btn-danger m-1">Danger</button>
      <button className="btn btn-info m-1">Info</button>
      <button className="btn btn-light m-1">Light</button>
      <button className="btn btn-dark m-1">Dark</button>
      <button className="btn btn-link m-1">Link</button>
    </div>
  );
};

export default ButtonDemo;
