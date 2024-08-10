import React, { useState, useEffect } from 'react';
import axios from 'axios';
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
  const currentDate = new Date().toISOString().split('T')[0];

  useEffect(() => {
    // Fetch all offers when component mounts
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
        // Update existing card
        await axios.put(`http://localhost:5000/offres/${cards[editIndex]._id}`, newCard);
        setCards(prevCards => {
          const updatedCards = [...prevCards];
          updatedCards[editIndex] = { ...newCard, _id: cards[editIndex]._id };
          return updatedCards;
        });
        setEditIndex(null);
      } else {
        // Create new card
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
                  <div className="d-flex justify-content-center mt-4">
                    <Button
                      color="primary"
                      onClick={() => handleUpdate(index)}
                    >
                      {editIndex === index ? 'Editing...' : 'Update'}
                    </Button>
                    <Button
                      color="danger"
                      className="ml-2"
                      onClick={() => handleDelete(index)}
                    >
                      Delete
                    </Button>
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
          {/* Hero section */}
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

        {/* Form and Offers Section */}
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
                                  type="text"
                                  name="description"
                                  value={newCard.description}
                                  onChange={handleInputChange}
                                  required
                                />
                              </InputGroup>
                            </FormGroup>
                            <FormGroup>
                              <Label for="date">Date d'expiration</Label>
                              <InputGroup className="input-group-alternative mb-3">
                                <InputGroupAddon addonType="prepend">
                                  <InputGroupText>
                                    <i className="ni ni-calendar-grid-58" />
                                  </InputGroupText>
                                </InputGroupAddon>
                                <Input
                                  placeholder="Date"
                                  type="date"
                                  name="date"
                                  value={newCard.date}
                                  onChange={handleInputChange}
                                  required
                                  min={currentDate}
                                />
                              </InputGroup>
                            </FormGroup>
                            <FormGroup>
                              <Label for="type">Type</Label>
                              <InputGroup className="input-group-alternative mb-3">
                                <Input
                                  type="select"
                                  name="type"
                                  value={newCard.type}
                                  onChange={handleInputChange}
                                  required
                                >
                                  <option value="">Select Type</option>
                                  <option value="stage">Stage</option>
                                  <option value="formation">Formation</option>
                                  <option value="pack">Pack</option>
                                  <option value="emploi">Offre d'emploi</option>
                                </Input>
                              </InputGroup>
                            </FormGroup>
                            <div className="text-center">
                              <Button
                                className="mt-4"
                                color="primary"
                                type="submit"
                              >
                                {editIndex !== null ? 'Update' : 'Submit'}
                              </Button>
                            </div>
                          </Form>
                        </CardBody>
                      </Card>
                    )}

                    {/* Moved Offers Rendering into the Same Card */}
                    {loading ? <p>Loading...</p> : renderOffers()}
                    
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
