import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardBody,
  CardTitle,
  CardText,
  Button,
  Container,
  Form,
  FormGroup,
  Input,
  InputGroupAddon,
  InputGroupText,
  InputGroup,
  Label,
  Row,
  Col,
  Alert
} from 'reactstrap';
import DemoNavbar from 'components/Navbars/DemoNavbar.js';

const Offres = () => {
  const [cards, setCards] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newCard, setNewCard] = useState({ title: '', description: '', date: '', type: '' });
  const [editIndex, setEditIndex] = useState(null);
  const [validationMessage, setValidationMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [userID, setUserID] = useState(null);
  const currentDate = new Date().toISOString().split('T')[0];
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch user ID from localStorage
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) {
      setUserID(storedUser._id);
    }

    const fetchOffers = async () => {
      try {
        const response = await axios.get('http://localhost:5000/offres');
        setCards(response.data);
      } catch (error) {
        console.error('Error fetching offers:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOffers();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCard({ ...newCard, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newCard.title) {
      setValidationMessage('Please enter a title');
      return;
    }

    const wordCount = newCard.description.trim().split(/\s+/).length;
    if (wordCount < 5) {
      setValidationMessage('Please fill out the description field with at least 5 words');
      return;
    }

    if (new Date(newCard.date) <= new Date(currentDate)) {
      setValidationMessage('The date must be greater than today\'s date');
      return;
    }

    setValidationMessage('');

    try {
      if (editIndex !== null) {
        await axios.put(`http://localhost:5000/offres/${cards[editIndex]._id}`, newCard);
        setCards(prevCards => {
          const updatedCards = [...prevCards];
          updatedCards[editIndex] = { ...newCard, _id: cards[editIndex]._id };
          return updatedCards;
        });
        setEditIndex(null);
      } else {
        const response = await axios.post('http://localhost:5000/offres', newCard);
        setCards(prevCards => [...prevCards, response.data]);
      }
      setNewCard({ title: '', description: '', date: '', type: '' });
      setShowForm(false);
    } catch (error) {
      console.error('Error saving offer:', error);
    }
  };

  const handleUpdate = (index) => {
    setNewCard({ ...cards[index] });
    setEditIndex(index);
    setShowForm(true);
  };

  const handleDelete = async (index) => {
    try {
      await axios.delete(`http://localhost:5000/offres/${cards[index]._id}`);
      setCards(prevCards => prevCards.filter((_, i) => i !== index));
    } catch (error) {
      console.error('Error deleting offer:', error);
    }
  };

  const handleApply = (id) => {
    navigate(`/create-candidature/${id}`); // Navigate to CreateCandidature with offer ID
  };

  const renderOffers = () => {
    return (
      <Row>
        {cards.length === 0 ? (
          <Col className="text-center">
            <p>No offers available.</p>
          </Col>
        ) : (
          cards.map((card, index) => (
            <Col md="4" key={card._id} className="mb-4">
              <Card className="card-lift--hover shadow border-0">
                <CardBody className="py-5 text-center">
                  <CardTitle tag="h5" className="text-primary">
                    {card.title}
                  </CardTitle>
                  <CardText>{card.description}</CardText>
                  <CardText><small className="text-muted">{card.date}</small></CardText>
                  <div className="d-flex flex-column align-items-center mt-4">
                    {userID ? (
                      <>
                        <div className="mb-2">
                          <Button
                            color="primary"
                            onClick={() => handleUpdate(index)}
                          >
                            {editIndex === index ? 'Editing...' : 'Update'}
                          </Button>
                          <Button
                            color="danger"
                            onClick={() => handleDelete(index)}
                          >
                            Delete
                          </Button>
                        </div>
                        <div className="mb-2">
                          <Button
                            color="success"
                            onClick={() => handleApply(card._id)}
                          >
                            Apply
                          </Button>
                        </div>
                        <div className="mb-2">
                          <Button
                            color="info"
                            onClick={() => navigate(`/list-candidat/${card._id}`)}
                          >
                            Check Candidatures
                          </Button>
                        </div>
                      </>
                    ) : (
                      <div className="mb-2">
                        <Button
                          color="success"
                          onClick={() => handleApply(card._id)}
                        >
                          Apply
                        </Button>
                      </div>
                    )}
                  </div>
                </CardBody>
              </Card>
            </Col>
          ))
        )}
      </Row>
    );
  };

  return (
    <>
      <DemoNavbar />
      <main>
        <div className="position-relative">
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
            <div className="separator separator-bottom separator-skew">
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
          </section>
        </div>

        <section className="section section-lg pt-lg-0 mt--200">
          <Container>
            <Row className="justify-content-center">
              <Col lg="12">
                <Card className="bg-white shadow border-0 mb-4">
                  <CardBody className="px-lg-5 py-lg-5">
                    <Button color="primary" onClick={() => setShowForm(!showForm)} className="mb-4">
                      {showForm ? 'Cancel' : (editIndex !== null ? 'Update Offer' : 'Add New Offer')}
                    </Button>

                    {showForm && (
                      <Card className="bg-light shadow border-0 mb-4">
                        <CardBody className="px-lg-5 py-lg-5">
                          <h4 className="mb-4 text-center">
                            {editIndex !== null ? 'Update Offer' : 'Add a New Offer'}
                          </h4>
                          {validationMessage && (
                            <Alert color="danger" className="text-center">
                              {validationMessage}
                            </Alert>
                          )}
                          <Form onSubmit={handleSubmit}>
                            <FormGroup>
                              <Label for="title">Title</Label>
                              <InputGroup className="input-group-alternative mb-3">
                                <Input
                                  placeholder="Title"
                                  type="text"
                                  name="title"
                                  value={newCard.title}
                                  onChange={handleInputChange}
                                  required
                                />
                              </InputGroup>
                            </FormGroup>
                            <FormGroup>
                              <Label for="description">Description</Label>
                              <InputGroup className="input-group-alternative mb-3">
                                <InputGroupAddon addonType="prepend">
                                  <InputGroupText>
                                    <i className="ni ni-description" />
                                  </InputGroupText>
                                </InputGroupAddon>
                                <Input
                                  placeholder="Description"
                                  type="textarea"
                                  name="description"
                                  value={newCard.description}
                                  onChange={handleInputChange}
                                  rows="5"
                                  required
                                />
                              </InputGroup>
                            </FormGroup>
                            <FormGroup>
                              <Label for="date">Date</Label>
                              <InputGroup className="input-group-alternative mb-3">
                                <Input
                                  placeholder="Date"
                                  type="date"
                                  name="date"
                                  value={newCard.date}
                                  onChange={handleInputChange}
                                  required
                                />
                              </InputGroup>
                            </FormGroup>
                            <FormGroup>
                              <Label for="type">Type</Label>
                              <InputGroup className="input-group-alternative mb-3">
                                <Input
                                  placeholder="Type"
                                  type="text"
                                  name="type"
                                  value={newCard.type}
                                  onChange={handleInputChange}
                                  required
                                />
                              </InputGroup>
                            </FormGroup>
                            <Button
                              color="primary"
                              type="submit"
                              className="btn-block"
                            >
                              {editIndex !== null ? 'Update Offer' : 'Add Offer'}
                            </Button>
                          </Form>
                        </CardBody>
                      </Card>
                    )}

                    {!loading ? renderOffers() : <p>Loading...</p>}
                  </CardBody>
                </Card>
              </Col>
            </Row>
          </Container>
        </section>
      </main>
    </>
  );
};

export default Offres;
