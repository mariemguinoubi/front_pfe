import React from "react";
import {
  Card,
  Container,
  Row,
  Col,
  Pagination,
  PaginationItem,
  PaginationLink,
  Button,
  Input
} from "reactstrap";
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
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
    itemsPerPage: 1, // Display one candidate per page
    people: [] // Initialize as an empty array
  };

  componentDidMount() {
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
    this.refs.main.scrollTop = 0;

    fetch("http://localhost:5000/entretiens/get")
      .then(response => response.json())
      .then(data => {
        const fakeCandidates = data.map((entretien, index) => ({
          id: index + 1,
          nom: `Candidate ${index + 1}`,
          img: [team1, team2, team3, team4][index % 4],
          entretiens: [{
            id: entretien._id,
            date: entretien.date,
            titre: entretien.title,
            etat: entretien.status,
            justification: entretien.justification || "",
            location: entretien.location || "",
            editingDate: false,
            newDate: ""
          }]
        }));

        this.setState({ people: fakeCandidates });
      })
      .catch(error => {
        console.error("Error fetching data:", error);
      });
  }

  handlePageChange = (pageNumber) => {
    this.setState({ currentPage: pageNumber });
  };

  handleEditDate = (personId, entretienIndex) => {
    const people = [...this.state.people];
    const person = people.find(p => p.id === personId);
    if (person) {
      person.entretiens[entretienIndex].editingDate = true;
      person.entretiens[entretienIndex].newDate = person.entretiens[entretienIndex].date;
      this.setState({ people });
    }
  };

  handleDateChange = (personId, entretienIndex, newDate) => {
    const people = [...this.state.people];
    const person = people.find(p => p.id === personId);
    if (person) {
      person.entretiens[entretienIndex].newDate = newDate;
      this.setState({ people });
    }
  };

  handleSaveDate = (personId, entretienIndex) => {
    const people = [...this.state.people];
    const person = people.find(p => p.id === personId);
    if (person) {
      const entretien = person.entretiens[entretienIndex];
      fetch(`http://localhost:5000/entretiens/update/${entretien.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          date: entretien.newDate,
          etat: "Pending",
        }),
      })
        .then(response => response.json())
        .then(updatedEntretien => {
          console.log("Before update:", entretien.etat);
          console.log("Updated interview:", updatedEntretien);
          entretien.date = updatedEntretien.date;
          entretien.editingDate = false;
          this.setState({ people });
          console.log("After update:", entretien.etat);
        })
        .catch(error => {
          console.error("Error updating date:", error);
        });
    }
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
                    <h2 className="display-3">Candidate Interviews</h2>
                  </Col>
                </Row>
                <Row className="justify-content-center">
                  {currentItems.map((person) => (
                    <Col lg="6" key={person.id}>
                      <Card className="h-100">
                        <div className="card-body">
                          <div className="text-center">
                            <img
                              alt={person.nom}
                              className="rounded-circle img-center img-fluid shadow shadow-lg--hover"
                              src={person.img}
                              style={{ width: "150px", height: "150px" }}
                            />
                            <h5 className="mt-3 mb-3">{person.nom}</h5>
                            <p className="text-muted">Interviews</p>
                          </div>
                          <hr />
                          {person.entretiens && person.entretiens.length > 0 ? (
                            person.entretiens.map((entretien, index) => (
                              <div key={index} className="mb-3">
                                <p><strong>Title:</strong> {entretien.titre}</p>
                                <p><strong>Date & Time:</strong> {new Date(entretien.date).toLocaleString()}</p>
                                <p><strong>Location:</strong> {entretien.location}</p>
                                <p><strong>Status:</strong> 
                                  <span
                                    className={`badge ${
                                      entretien.etat === 'Accepted'
                                        ? 'bg-success'
                                        : entretien.etat === 'Rejected'
                                        ? 'bg-danger'
                                        : entretien.etat === 'Pending'
                                        ? 'bg-warning'
                                        : 'bg-secondary'
                                    }`}
                                  >
                                    {entretien.etat}
                                  </span>
                                </p>
                                {entretien.etat === 'Rejected' && (
                                  <div>
                                    <p><strong>Justification:</strong> {entretien.justification}</p>
                                    {entretien.editingDate ? (
                                      <div>
                                        <Input
                                          type="datetime-local"
                                          value={entretien.newDate}
                                          onChange={(e) => this.handleDateChange(person.id, index, e.target.value)}
                                        />
                                        <Button
                                          color="primary"
                                          onClick={() => this.handleSaveDate(person.id, index)}
                                        >
                                          Save
                                        </Button>
                                      </div>
                                    ) : (
                                      <Button
                                        color="warning"
                                        onClick={() => this.handleEditDate(person.id, index)}
                                      >
                                        Reschedule
                                      </Button>
                                    )}
                                
                                  </div>
                                )}
                                <hr />
                                <Link to={`/modify-enretien/${entretien.id}`}>
                                      <Button color="info" className="mt-2">
                                        Modify
                                      </Button>
                                    </Link>
                              </div>
                            ))
                          ) : (
                            <p>No interviews scheduled.</p>
                          )}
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
          <SimpleFooter />
        </main>
      </>
    );
  }
}

export default GetCandidature;
