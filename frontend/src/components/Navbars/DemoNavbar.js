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
    this.setState({ role: null }); // Reset role to null on logout
    this.props.navigate("/"); // Redirect to home page
  };

  render() {
    const { role } = this.state;
    const navbarStyle = {
      backgroundColor: "#5e72e4", // Blue background color
      color: "#5e72e4",
      position: "fixed", // Fix the navbar at the top
      width: "100%", // Full width
      top: 0,
      left: 0,
      zIndex: 9999, // Ensure it stays above other content
    };

    const navLinkStyle = {
      color: "#ffffff",
      padding: "10px 15px",
    };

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
                        <NavLink to="/" tag={Link} style={navLinkStyle}>
                          Home
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink
                          to="/#about-section"
                          tag={Link}
                          style={navLinkStyle}
                          onClick={() => {
                            const aboutSection = document.getElementById("about-section");
                            if (aboutSection) {
                              aboutSection.scrollIntoView({ behavior: "smooth" });
                            }
                          }}
                        >
                          About
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink href="/contact" onClick={this.handleContactClick} style={navLinkStyle}>
                          Contact
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink
                          to="/#offres-section"
                          tag={Link}
                          style={navLinkStyle}
                          onClick={() => {
                            const offresSection = document.getElementById("offres-section");
                            if (offresSection) {
                              offresSection.scrollIntoView({ behavior: "smooth" });
                            }
                          }}
                        >
                          Our Offers
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink to="/formuser-page" tag={Link} style={navLinkStyle}>
                          Sign Up
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink to="/login-page" tag={Link} style={navLinkStyle}>
                          Sign In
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
                          to="/Offres-page"
                          className="nav-link-inner--text"
                        >
                          Offres
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink
                          tag={Link}
                          to="/List-Entretien"
                          className="nav-link-inner--text"
                        >
                          Entretient
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink
                          tag={Link}
                          to="/mytask"
                          className="nav-link-inner--text"
                        >
                          Task
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink
                          tag={Link}
                          to="/list-candida"
                          className="nav-link-inner--text"
                        >
                          Applications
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
                          to="/offres-page"
                          className="nav-link-inner--text"
                        >
                          Offres
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink
                          tag={Link}
                          to="/entretien"
                          className="nav-link-inner--text"
                        >
                          Entretient
                        </NavLink>
                      </NavItem>
                      <NavItem>
                        <NavLink
                          tag={Link}
                          to="/list-task"
                          className="nav-link-inner--text"
                        >
                          Task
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
