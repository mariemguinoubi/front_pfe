import React, { useState, useEffect, useRef } from 'react';
import {
  Button,
  Card,
  CardBody,
  FormGroup,
  Form,
  Input,
  Container,
  Row,
  Col,
  InputGroup,
  InputGroupAddon,
  InputGroupText
} from 'reactstrap';
import DemoNavbar from 'components/Navbars/DemoNavbar.js';
import SimpleFooter from 'components/Footers/SimpleFooter.js';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const DEFAULT_IMAGE = 'https://via.placeholder.com/150';

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [imagePreview, setImagePreview] = useState(DEFAULT_IMAGE);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState('');
  const navigate = useNavigate();
  const mainRef = useRef(null);

  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }

    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) {
      const fetchUserDetails = async () => {
        try {
          const response = await axios.post('http://localhost:5000/user/consulter', { UserID: storedUser._id });
          setUser(response.data.response);
        } catch (error) {
          console.error('Error fetching user details:', error);
        }
      };
      fetchUserDetails();
    } else {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        competance: user.competance || '',
        birthdate: user.birthdate || '',
        description: user.description || '',
        address: user.address || '',
        image: user.image || ''
      });
      setImagePreview(user.image || DEFAULT_IMAGE);
    }
  }, [user]);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleDeleteClick = async () => {
    try {
      await axios.delete('http://localhost:5000/user/supprimer', {
        data: { userID: user._id }
      });
      alert('User deleted successfully');
      navigate('/login');
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('Error deleting user');
    }
  };

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === 'file') {
      const file = files[0];
      setFormData({ ...formData, [name]: file });
      setImagePreview(URL.createObjectURL(file));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = {};
    if (!formData.name?.trim()) {
      validationErrors.name = 'Name is required';
    }
    if (!formData.email?.trim()) {
      validationErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      validationErrors.email = 'Email is not valid';
    }
    if (!formData.phone?.trim()) {
      validationErrors.phone = 'Phone is required';
    } else if (formData.phone.length < 8) {
      validationErrors.phone = 'Phone should be at least 8 characters';
    }
    if (!formData.description?.trim()) {
      validationErrors.description = 'Description is required';
    }
    if (!formData.birthdate?.trim()) {
      validationErrors.birthdate = 'Birthdate is required';
    }
    if (!formData.competance?.trim()) {
      validationErrors.competance = 'Competance is required';
    }
    if (!formData.address?.trim()) {
      validationErrors.address = 'Address is required';
    }
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      try {
        const updatedUser = { ...formData, image: imagePreview };
        await axios.post('http://localhost:5000/user/modifier', { UserID: user._id, ...updatedUser });
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setIsEditing(false);
      } catch (error) {
        console.error('Error updating user:', error);
      }
    }
  };

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  if (!user) {
    return <p>Loading...</p>;
  }
  
  return (
    <>
      <DemoNavbar />
      <main className="profile-page" ref={mainRef}>
        <section className="section-profile-cover section-shaped my-0">
          <div className="shape shape-style-1 shape-default alpha-4">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="separator separator-bottom separator-skew">
            <svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" version="1.1" viewBox="0 0 2560 100" x="0" y="0">
              <polygon className="fill-white" points="2560 0 2560 100 0 100" />
            </svg>
          </div>
        </section>
        <section className="section">
          <Container>
            <Card className="card-profile shadow mt--300">
              <div className="px-4">
                <div className="mt-5 py-5 border-top text-center">
                  <Row className="justify-content-center">
                    <Col lg="12">
                      <h3>User Profile</h3>
                      {!isEditing ? (
                        <div>
                          <img src={imagePreview} alt="user" style={{ width: '150px', height: 'auto' }} />
                          <p>Name: {user.name}</p>
                          <p>Email: {user.email}</p>
                          <p>Phone: {user.phone}</p>
                          <p>Description: {user.description}</p>
                          <p>Birthdate: {user.birthdate}</p>
                          <p>Competance: {user.competance}</p>
                          <p>Address: {user.address}</p>
                          <Button color="info" onClick={handleEditClick}>Edit</Button>
                          <Button color="danger" onClick={handleDeleteClick}>Delete</Button>
                        </div>
                      ) : (
                        <Form onSubmit={handleSubmit}>
                          <FormGroup>
                            <InputGroup className="input-group-alternative mb-3">
                              <InputGroupAddon addonType="prepend">
                                <InputGroupText>
                                  <i className="ni ni-hat-3" />
                                </InputGroupText>
                              </InputGroupAddon>
                              <Input
                                type="text"
                                name="name"
                                placeholder="Name"
                                autoComplete="off"
                                value={formData.name || ''}
                                onChange={handleChange}
                              />
                            </InputGroup>
                            {errors.name && <span className="text-danger">{errors.name}</span>}
                          </FormGroup>
                          <FormGroup>
                            <InputGroup className="input-group-alternative mb-3">
                              <InputGroupAddon addonType="prepend">
                                <InputGroupText>
                                  <i className="ni ni-email-83" />
                                </InputGroupText>
                              </InputGroupAddon>
                              <Input
                                type="email"
                                name="email"
                                placeholder="example@gmail.com"
                                autoComplete="off"
                                value={formData.email || ''}
                                onChange={handleChange}
                              />
                            </InputGroup>
                            {errors.email && <span className="text-danger">{errors.email}</span>}
                          </FormGroup>
                          <FormGroup>
                            <InputGroup className="input-group-alternative mb-3">
                              <InputGroupAddon addonType="prepend">
                                <InputGroupText>
                                  <i className="ni ni-mobile-button" />
                                </InputGroupText>
                              </InputGroupAddon>
                              <Input
                                type="text"
                                name="phone"
                                placeholder="Phone"
                                autoComplete="off"
                                value={formData.phone || ''}
                                onChange={handleChange}
                              />
                            </InputGroup>
                            {errors.phone && <span className="text-danger">{errors.phone}</span>}
                          </FormGroup>
                          <FormGroup>
                            <InputGroup className="input-group-alternative mb-3">
                              <InputGroupAddon addonType="prepend">
                                <InputGroupText>
                                  <i className="ni ni-align-left" />
                                </InputGroupText>
                              </InputGroupAddon>
                              <Input
                                type="textarea"
                                name="description"
                                placeholder="Description"
                                autoComplete="off"
                                value={formData.description || ''}
                                onChange={handleChange}
                              />
                            </InputGroup>
                            {errors.description && <span className="text-danger">{errors.description}</span>}
                          </FormGroup>
                          <FormGroup>
                            <InputGroup className="input-group-alternative mb-3">
                              <InputGroupAddon addonType="prepend">
                                <InputGroupText>
                                  <i className="ni ni-calendar-grid-58" />
                                </InputGroupText>
                              </InputGroupAddon>
                              <Input
                                type="date"
                                name="birthdate"
                                placeholder="Birthdate"
                                autoComplete="off"
                                value={formData.birthdate || ''}
                                onChange={handleChange}
                              />
                            </InputGroup>
                            {errors.birthdate && <span className="text-danger">{errors.birthdate}</span>}
                          </FormGroup>
                          <FormGroup>
                            <InputGroup className="input-group-alternative mb-3">
                              <InputGroupAddon addonType="prepend">
                                <InputGroupText>
                                  <i className="ni ni-app" />
                                </InputGroupText>
                              </InputGroupAddon>
                              <Input
                                type="text"
                                name="competance"
                                placeholder="Competance"
                                autoComplete="off"
                                value={formData.competance || ''}
                                onChange={handleChange}
                              />
                            </InputGroup>
                            {errors.competance && <span className="text-danger">{errors.competance}</span>}
                          </FormGroup>
                          <FormGroup>
                            <InputGroup className="input-group-alternative mb-3">
                              <InputGroupAddon addonType="prepend">
                                <InputGroupText>
                                  <i className="ni ni-pin-3" />
                                </InputGroupText>
                              </InputGroupAddon>
                              <Input
                                type="text"
                                name="address"
                                placeholder="Address"
                                autoComplete="off"
                                value={formData.address || ''}
                                onChange={handleChange}
                              />
                            </InputGroup>
                            {errors.address && <span className="text-danger">{errors.address}</span>}
                          </FormGroup>
                          <FormGroup>
                            <Input type="file" name="image" onChange={handleChange} />
                            {imagePreview && <img src={imagePreview} alt="preview" style={{ width: '150px', height: 'auto' }} />}
                          </FormGroup>
                          <Button color="primary" type="submit">Save Changes</Button>
                          <Button color="secondary" onClick={() => setIsEditing(false)}>Cancel</Button>
                        </Form>
                      )}
                    </Col>
                  </Row>
                </div>
              </div>
            </Card>
          </Container>
        </section>
      </main>
      <SimpleFooter />
    </>
  );
};

export default UserProfile;
