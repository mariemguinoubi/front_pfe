import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Headroom from "headroom.js";
import NotificationsPage from "../../views/NotificationsPage.js";
import {
  Button,
  UncontrolledCollapse,
  NavbarBrand,
  Navbar,
  NavItem,
  NavLink,
  Nav,
  Container,
  Row,
  Col,
} from "reactstrap";

class DemoNavbar extends React.Component {
  state = {
    collapseClasses: "",
    collapseOpen: false,
    role: null, // Add role to state
  };

  componentDidMount() {
    let headroom = new Headroom(document.getElementById("navbar-main"));
    headroom.init();

    // Retrieve user data from localStorage (assuming you store it there)
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      this.setState({ role: user.role });
    }
  }

  handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("authToken");
    this.props.navigate("/"); // Use the navigate function passed from the wrapper
  };

  render() {
    const { role } = this.state;

    return (
      <>
        <header className="header-global">
          <Navbar
            className="navbar-main navbar-transparent navbar-light headroom"
            expand="lg"
            id="navbar-main"
          >
            <Container>
              <NavbarBrand className="mr-lg-5" to="/" tag={Link}>
                <img
                  alt="..."
                  src={require("assets/img/brand/argon-react-white.png")}
                />
              </NavbarBrand>
              <button className="navbar-toggler" id="navbar_global">
                <span className="navbar-toggler-icon" />
              </button>
              <UncontrolledCollapse
                toggler="#navbar_global"
                navbar
                className={this.state.collapseClasses}
                onExiting={this.onExiting}
                onExited={this.onExited}
              >
                <div className="navbar-collapse-header">
                  <Row>
                    <Col className="collapse-brand" xs="6">
                      <Link to="/">
                        <img
                          alt="..."
                          src={require("assets/img/brand/argon-react.png")}
                        />
                      </Link>
                    </Col>
                    <Col className="collapse-close" xs="6">
                      <button className="navbar-toggler" id="navbar_global">
                        <span />
                        <span />
                      </button>
                    </Col>
                  </Row>
                </div>
                <Nav className="navbar-nav-hover align-items-lg-center" navbar>
                  {role === null && (
                    <>
                      {/* Unauthenticated Navbar */}
                      <NavItem>
                        <NavLink
                          tag={Link}
                          to="/login-page"
                          className="nav-link-inner--text"
                        >
                          Login
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink
                          tag={Link}
                          to="/register-page"
                          className="nav-link-inner--text"
                        >
                          Register
                        </NavLink>
                      </NavItem>
                    </>
                  )}

                  {role === "candidat" && (
                    <>
                      {/* Candidat Navbar */}
                      <NavItem>
                        <NavLink
                          tag={Link}
                          to="/"
                          className="nav-link-inner--text"
                        >
                          Home
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink
                          tag={Link}
                          to="/profile-page"
                          className="nav-link-inner--text"
                        >
                          Profile
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NotificationsPage />
                      </NavItem>
                      <NavItem>
                        <Button
                          className="btn-neutral"
                          color="default"
                          onClick={this.handleLogout}
                        >
                          Logout
                        </Button>
                      </NavItem>
                    </>
                  )}

                  {role === "admin" && (
                    <>
                      {/* Admin Navbar */}
                      <NavItem>
                        <NavLink
                          tag={Link}
                          to="/"
                          className="nav-link-inner--text"
                        >
                          Home
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink
                          tag={Link}
                          to="/manage-users"
                          className="nav-link-inner--text"
                        >
                          Manage Users
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink
                          tag={Link}
                          to="/admin-dashboard"
                          className="nav-link-inner--text"
                        >
                          Dashboard
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <Button
                          className="btn-neutral"
                          color="default"
                          onClick={this.handleLogout}
                        >
                          Logout
                        </Button>
                      </NavItem>
                    </>
                  )}
                </Nav>
              </UncontrolledCollapse>
            </Container>
          </Navbar>
        </header>
      </>
    );
  }
}

// Wrapper component to use useNavigate
function DemoNavbarWrapper() {
  const navigate = useNavigate();
  return <DemoNavbar navigate={navigate} />;
}

export default DemoNavbarWrapper;
