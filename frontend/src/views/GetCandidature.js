import React from "react";
import {
  Button,
  Card,
  Container,
  Row,
  Col,
  Pagination,
  PaginationItem,
  PaginationLink
} from "reactstrap";
import DemoNavbar from "components/Navbars/DemoNavbar.js";
import SimpleFooter from "components/Footers/SimpleFooter.js";

// Import the images
import team1 from "assets/img/theme/team-1-800x800.jpg";
import team2 from "assets/img/theme/team-2-800x800.jpg";
import team3 from "assets/img/theme/team-3-800x800.jpg";
import team4 from "assets/img/theme/team-4-800x800.jpg";

class GetCandidature extends React.Component {
  state = {
    currentPage: 1,
    itemsPerPage: 3,
    people: [],
    totalItems: 0 // To keep track of the total number of items
  };

  componentDidMount() {
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
    this.refs.main.scrollTop = 0;

    this.fetchData();
  }

  fetchData = () => {
    fetch('http://localhost:5000/candidatures')
      .then(response => response.json())
      .then(data => {
        this.setState({ people: data, totalItems: data.length });
      })
      .catch(error => console.error('Error fetching data:', error));
  };

  handlePageChange = (pageNumber) => {
    this.setState({ currentPage: pageNumber });
  };

  render() {
    const { people, currentPage, itemsPerPage, totalItems } = this.state;
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = people.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    return (
      <>
        <DemoNavbar />
        <main ref="main">
          <section className="section section-lg section-shaped pb-250">
            <div className="shape shape-style-1 shape-default">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="separator separator-bottom separator-skew zindex-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
                version="1.1"
                viewBox="0 0 2560 100"
                x="0"
                y="0"
              >
                <polygon
                  className="fill-white"
                  points="2560 0 2560 100 0 100"
                />
              </svg>
            </div>
            <section className="section section-lg">
              <Container>
                <Row className="justify-content-center text-center mb-lg">
                  <Col lg="8">
                    <h2 className="display-3">Meet the Candidate</h2>
                  </Col>
                </Row>
                <Row className="row-cols-1 row-cols-md-3 g-4">
                  {currentItems.map((person) => (
                    <Col key={person.id} className="mb-4">
                      <Card className="h-100">
                        <div className="card-body text-center">
                          {/* Image - use a placeholder or dynamic source */}
                          <img
                            alt={person.name}
                            className="rounded-circle img-center img-fluid shadow shadow-lg--hover"
                            src={team1} // Replace with dynamic image source if available
                            style={{ width: "150px", height: "150px" }}
                          />
                          <h5 className="card-title mt-3 mb-3">{person.name}</h5>
                          {/* Displaying attributes relevant to the candidature */}
                          <p className="card-text"><strong>Description:</strong> {person.role}</p>
                          <p className="card-text"><strong>Submission Date:</strong> {person.dateSoumission}</p>
                          <p className="card-text"><strong>Availability:</strong> {person.disponibilite}</p>
                          <p className="card-text"><strong>Skills:</strong></p>
                          <div>
                            {/* Handle undefined competence gracefully */}
                            {person.competence ? person.competence.split(' ').map((comp, i) => (
                              <span
                                key={i}
                                className="badge mr-1"
                                style={{ backgroundColor: ['#BEE5B4', '#91DAF0', '#F26A77', '#F9A936'][i % 4] }}
                              >
                                {comp}
                              </span>
                            )) : 'No skills listed'}
                          </div>
                          <p className="card-text mt-3">
                            <a href={`path/to/cvs/${person.cv}`} className="btn btn-warning" download>Download CV</a>
                          </p>
                          <p className="card-text mt-3">
                            <a href={`path/to/letters/${person.lettreDeMotivation}`} className="btn btn-info" download>Download Motivation Letter</a>
                          </p>
                          <hr />
                          <p className="card-text"><strong>Email:</strong> {person.email}</p>
                          <p className="card-text">
                            <strong>Status:</strong> 
                            <span
                              className={`badge ${person.etat === 'Accepted' ? 'bg-success' : person.etat === 'Not Processed' ? 'bg-warning' : 'bg-danger'}`}
                              style={{ backgroundColor: person.etat === 'Accepted' ? '#28a745' : person.etat === 'Not Processed' ? '#ffc107' : '#dc3545' }}
                            >
                              {person.etat}
                            </span>
                          </p>
                          {/* Uncomment the following lines if these attributes are relevant for your application */}
                          {/* <p className="card-text"><strong>CV File:</strong> {person.cvFile}</p> */}
                          {/* <p className="card-text"><strong>Motivation Letter File:</strong> {person.motivationLetterFile}</p> */}
                        </div>
                      </Card>
                    </Col>
                  ))}
                </Row>
                {/* Pagination Controls */}
                <Row className="justify-content-center mt-4">
                  <Col lg="8">
                    <nav aria-label="Page navigation">
                      <Pagination>
                        <PaginationItem disabled={currentPage === 1}>
                          <PaginationLink
                            previous
                            href="#pablo"
                            onClick={(e) => {
                              e.preventDefault();
                              this.handlePageChange(currentPage - 1);
                            }}
                          />
                        </PaginationItem>
                        {[...Array(totalPages).keys()].map((pageNumber) => (
                          <PaginationItem
                            key={pageNumber + 1}
                            active={pageNumber + 1 === currentPage}
                          >
                            <PaginationLink
                              href="#pablo"
                              onClick={(e) => {
                                e.preventDefault();
                                this.handlePageChange(pageNumber + 1);
                              }}
                            >
                              {pageNumber + 1}
                            </PaginationLink>
                          </PaginationItem>
                        ))}
                        <PaginationItem disabled={currentPage === totalPages}>
                          <PaginationLink
                            next
                            href="#pablo"
                            onClick={(e) => {
                              e.preventDefault();
                              this.handlePageChange(currentPage + 1);
                            }}
                          />
                        </PaginationItem>
                      </Pagination>
                    </nav>
                  </Col>
                </Row>
              </Container>
            </section>
          </section>
        </main>
        <SimpleFooter />
      </>
    );
  }
}

export default GetCandidature;
