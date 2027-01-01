import "./header.css";

function Header(props) {
  return (
    <>
      {" "}
      <div className="container">
        <img src={props.src} alt="backgroundimage" className="bgImage" />
        <div className="overlay">
          <div>
            <div className="text">
              <h2>Local. Natural. Sustainable</h2>

              <form className="example" action="action_page.php">
                <input type="text" placeholder="Search..." name="search" />
                <button type="submit">
                  <i className="fa fa-search"></i>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
