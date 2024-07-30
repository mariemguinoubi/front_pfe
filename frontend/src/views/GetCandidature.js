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
    people: [
      {
        id: 1,
        name: "Ryan Tompson",
        role: "Web Developer",
        imgSrc: team1,
        competence: "React Node.js JavaScript",
        date: "2024-07-30",
        availability: "Immediate",
        cvFile: "cv-ryan.pdf",
        motivationLetterFile: "motivation-letter-ryan.pdf",
        status: "Not Processed",
        email: "user1@example.com"
      },
      {
        id: 2,
        name: "Romina Hadid",
        role: "Marketing Strategist",
        imgSrc: team2,
        competence: "SEO Content Creation Branding",
        date: "2024-07-28",
        availability: "Available in August",
        cvFile: "cv-romina.pdf",
        motivationLetterFile: "motivation-letter-romina.pdf",
        status: "Accepted",
        email: "user2@example.com"
      },
      {
        id: 3,
        name: "Alex Johnson",
        role: "Data Scientist",
        imgSrc: team3,
        competence: "Python Machine Learning Data Analysis",
        date: "2024-07-20",
        availability: "Available in September",
        cvFile: "cv-alex.pdf",
        motivationLetterFile: "motivation-letter-alex.pdf",
        status: "Rejected",
        email: "user3@example.com"
      },
      {
        id: 4,
        name: "John Doe",
        role: "Full Stack Developer",
        imgSrc: team4,
        competence: "HTML CSS JavaScript",
        date: "2024-07-25",
        availability: "Available in July",
        cvFile: "cv-john.pdf",
        motivationLetterFile: "motivation-letter-john.pdf",
        status: "Pending",
        email: "user4@example.com"
      }
      // Add more people as needed
    ]
  };

  componentDidMount() {
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
    this.refs.main.scrollTop = 0;

    // Uncomment the following lines when ready to use API data
    /*
    fetch('YOUR_API_ENDPOINT')
      .then(response => response.json())
      .then(data => {
        this.setState({ people: data });
      })
      .catch(error => console.error('Error fetching data:', error));
    */
  }

  handlePageChange = (pageNumber) => {
    this.setState({ currentPage: pageNumber });
  };

  render() {
    const { people, currentPage, itemsPerPage } = this.state;
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = people.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(people.length / itemsPerPage);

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
                          <img
                            alt={person.name}
                            className="rounded-circle img-center img-fluid shadow shadow-lg--hover"
                            src={person.imgSrc}
                            style={{ width: "150px", height: "150px" }}
                          />
                          <h5 className="card-title mt-3 mb-3">{person.name}</h5>
                          <p className="card-text"><strong>Description:</strong> {person.role}</p>
                          <p className="card-text"><strong>Submission Date:</strong> {person.date}</p>
                          <p className="card-text"><strong>Availability:</strong> {person.availability}</p>
                          <p className="card-text"><strong>Skills:</strong></p>
                          <div>
                            {person.competence.split(' ').map((comp, i) => (
                              <span
                                key={i}
                                className="badge mr-1"
                                style={{ backgroundColor: ['#BEE5B4', '#91DAF0', '#F26A77', '#F9A936'][i % 4] }}
                              >
                                {comp}
                              </span>
                            ))}
                          </div>
                          <p className="card-text mt-3">
                            <a href={`path/to/cvs/${person.cvFile}`} className="btn btn-warning" download>Download CV</a>
                          </p>
                          <p className="card-text mt-3">
                            <a href={`path/to/letters/${person.motivationLetterFile}`} className="btn btn-info" download>Download Motivation Letter</a>
                          </p>
                          <hr />
                          <p className="card-text"><strong>Email:</strong> {person.email}</p>
                          <p className="card-text">
                            <strong>Status:</strong> 
                            <span
                              className={`badge ${person.status === 'Accepted' ? 'bg-success' : person.status === 'Not Processed' ? 'bg-warning' : 'bg-danger'}`}
                              style={{ backgroundColor: person.status === 'Accepted' ? '#28a745' : person.status === 'Not Processed' ? '#ffc107' : '#dc3545' }}
                            >
                              {person.status}
                            </span>
                          </p>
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
