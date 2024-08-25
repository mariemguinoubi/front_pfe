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
  Label,
  Row,
  Col,
  Alert,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  InputGroup,
  InputGroupText
} from 'reactstrap';
import DemoNavbar from 'components/Navbars/DemoNavbar.js';

const Offres = () => {
  const [cards, setCards] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newCard, setNewCard] = useState({ title: '', description: '', date: '', type: '', userId: '' });
  const [editIndex, setEditIndex] = useState(null);
  const [validationMessage, setValidationMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const currentDate = new Date().toISOString().split('T')[0];

  useEffect(() => {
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

    const fetchUser = () => {
      const user = localStorage.getItem('user');
      if (user) {
        const parsedUser = JSON.parse(user);
        setLoggedInUser(parsedUser);
        setNewCard(prev => ({ ...prev, userId: parsedUser._id }));
      }
    };

    fetchOffers();
    fetchUser();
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
        setSuccessMessage('Offer updated successfully!');
      } else {
        const response = await axios.post('http://localhost:5000/offres', newCard);
        setCards(prevCards => [...prevCards, response.data]);
        setSuccessMessage('Offer added successfully!');
      }
      setNewCard({ title: '', description: '', date: '', type: '', userId: loggedInUser?._id || '' });
      setShowForm(false);
    } catch (error) {
      console.error('Error saving offer:', error);
    } finally {
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleUpdate = (index) => {
    const selectedCard = cards[index];
    const formattedDate = new Date(selectedCard.date).toISOString().split('T')[0];
    setNewCard({ ...selectedCard, date: formattedDate });
    setEditIndex(index);
    setShowForm(true);
  };
  

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/offres/${cards[deleteIndex]._id}`);
      setCards(prevCards => prevCards.filter((_, i) => i !== deleteIndex));
      setSuccessMessage('Offer deleted successfully!');
      setShowModal(false);
    } catch (error) {
      console.error('Error deleting offer:', error);
    } finally {
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const confirmDelete = (index) => {
    setDeleteIndex(index);
    setShowModal(true);
  };

  const getPriority = (type) => {
    const priorityMap = {
      emploi: 1,
      pack: 2,
      formation: 3,
      stage: 4
    };
    return priorityMap[type] || 5;
  };

  const sortedCards = [...cards].sort((a, b) => {
    const priorityDiff = getPriority(a.type) - getPriority(b.type);
    if (priorityDiff !== 0) return priorityDiff;
    return new Date(a.date) - new Date(b.date);
  });

  const filteredCards = sortedCards.filter(card =>
    card.type ? card.type.toLowerCase().includes(searchQuery.toLowerCase()) : false
  );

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
                    {loggedInUser && loggedInUser._id === card.userId && (
                      <>
                        <Button
                          color="primary"
                          onClick={() => handleUpdate(index)}
                        >
                          {editIndex === index ? 'Editing...' : 'Update'}
                        </Button>
                        <Button
                          color="danger"
                          className="ml-2"
                          onClick={() => confirmDelete(index)}
                        >
                          Delete
                        </Button>
                      </>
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

        <section className="section">
          <Container>
            <Row className="mb-4">
              <Col md="12">
                <Card className="bg-white shadow-sm border-0 p-4">
                  {/* Alerts */}
                  {successMessage && (
                    <Alert color="success" className="mt-4 text-center">
                      {successMessage}
                    </Alert>
                  )}
                  {validationMessage && (
                    <Alert color="danger" className="mt-2 text-center">
                      {validationMessage}
                    </Alert>
                  )}
                  
                  <Row>
                    <Col md="8">
                      <Button
                        color="primary"
                        onClick={() => setShowForm(!showForm)}
                        className="mb-3"
                      >
                        {editIndex !== null ? 'Edit Offer' : 'Add New Offer'}
                      </Button>

                      {showForm && (
                        <Form onSubmit={handleSubmit} className="mt-4">
                          <FormGroup>
                            <Label for="title">Title</Label>
                            <Input
                              type="text"
                              name="title"
                              id="title"
                              placeholder="Title"
                              value={newCard.title}
                              onChange={handleInputChange}
                            />
                          </FormGroup>
                          <FormGroup>
                            <Label for="description">Description</Label>
                            <Input
                              type="textarea"
                              name="description"
                              id="description"
                              placeholder="Description"
                              value={newCard.description}
                              onChange={handleInputChange}
                            />
                          </FormGroup>
                          <FormGroup>
                            <Label for="date">Date</Label>
                            <Input
                                  placeholder="Date"
                                  type="date"
                                  name="date"
                                  value={newCard.date}
                                  onChange={handleInputChange}
                                  required
                                  min={currentDate}
                                />
                          </FormGroup>
                          <FormGroup>
                            <Label for="type">Type</Label>
                            <Input
                              type="select"
                              name="type"
                              id="type"
                              value={newCard.type}
                              onChange={handleInputChange}
                            >
                              <option value="">Select Type</option>
                              <option value="emploi">Offre d'emploi</option>
                              <option value="pack">Pack</option>
                              <option value="formation">Formation</option>
                              <option value="stage">Stage</option>
                            </Input>
                          </FormGroup>
                          <div className="text-center">
                            <Button type="submit" color="primary">
                              {editIndex !== null ? 'Update Offer' : 'Create Offer'}
                            </Button>
                          </div>
                        </Form>
                      )}
                    </Col>
                    <Col md="4">
                      <InputGroup className="mb-4">
                        <InputGroupText>
                          <i className="ni ni-zoom-split-in" />
                        </InputGroupText>
                        <Input
                          placeholder="Search by type..."
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </InputGroup>
                    </Col>
                  </Row>
                </Card>
              </Col>
            </Row>

            {loading ? (
              <div className="text-center">
                <i className="fas fa-spinner fa-spin"></i>
              </div>
            ) : (
              renderOffers()
            )}

            <Modal isOpen={showModal} toggle={() => setShowModal(!showModal)}>
              <ModalHeader toggle={() => setShowModal(!showModal)}>
                Confirm Delete
              </ModalHeader>
              <ModalBody>
                Are you sure you want to delete this offer?
              </ModalBody>
              <ModalFooter>
                <Button color="danger" onClick={handleDelete}>
                  Yes, Delete
                </Button>{' '}
                <Button color="secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </Button>
              </ModalFooter>
            </Modal>
          </Container>
        </section>
      </main>
    </>
  );
};

export default Offres;