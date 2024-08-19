import React, { useRef, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import axios from 'axios';
import {
  Button,
  Card,
  FormGroup,
  Form,
  Input,
  InputGroup,
  Container,
  Row,
  Col,
} from "reactstrap";
import DemoNavbar from "components/Navbars/DemoNavbar.js";
import SimpleFooter from "components/Footers/SimpleFooter.js";
import { useParams, useNavigate } from "react-router-dom";

// Validation schema
const validationSchema = Yup.object().shape({
  date: Yup.date()
    .required('Date is required')
    .min(new Date(), 'Date and time must be in the future'),
  location: Yup.string().required('Location is required'),
  title: Yup.string().required('Title is required'),
  status: Yup.string().default('In Progress'),
});

const ModifyEnretient = () => {
  const { id } = useParams(); // Get ID from the route
  const navigate = useNavigate(); // For navigation
  const { handleSubmit, control, formState: { errors }, reset } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const mainRef = useRef(null);

  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  
    // Fetch existing data
    const fetchData = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/entretiens/get/${id}`);
        
        // Format the date to yyyy-MM-ddTHH:mm
        const formattedData = {
          ...response.data,
          date: response.data.date ? new Date(response.data.date).toISOString().slice(0, 16) : ''
        };
  
        reset(formattedData);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
  
    fetchData();
  }, [id, reset]);
  

  const onSubmit = async data => {
    try {
      const response = await axios.put(`http://localhost:5000/entretiens/update/${id}`, data);
      console.log('Update success:', response.data);
      navigate('/get-candidature'); // Redirect to the GetCandidature page after update
    } catch (error) {
      console.error('Error updating interview:', error);
    }
  };

  const handleDelete = async () => {
    try {
      const response = await axios.delete(`http://localhost:5000/entretiens/delete/${id}`);
      console.log('Delete success:', response.data);
      navigate('/list-entretien'); // Redirect to the GetCandidature page after deletion
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  return (
    <>
      <DemoNavbar />
      <main className="profile-page" ref={mainRef}>
        <section className="section-profile-cover section-shaped my-0">
          <div className="shape shape-style-1 shape-default alpha-4"></div>
        </section>
        <section className="section">
          <Container>
            <Card className="card-profile shadow custom-margin">
              <div className="px-4">
                <Row className="justify-content-center">
                  <Col className="order-lg-1" lg="4"></Col>
                </Row>
                <div className="text-center mt-5">
                  <h3>Modify Interview</h3>
                </div>
                <div className="mt-5 py-5 border-top text-center">
                  <Row className="justify-content-center">
                    <Col lg="9">
                      <Form role="form" onSubmit={handleSubmit(onSubmit)}>
                        <FormGroup>
                          <div className="row">
                            <div className="col-md-6">
                              Date and Time
                            </div>
                            <div className="col-md-6">
                              <InputGroup className="input-group-alternative mb-3">
                                <Controller
                                  name="date"
                                  control={control}
                                  render={({ field }) => (
                                    <Input {...field} placeholder="" type="datetime-local" />
                                  )}
                                />
                              </InputGroup>
                              {errors.date && <p className="text-danger">{errors.date.message}</p>}
                            </div>
                          </div>
                        </FormGroup>
                        <FormGroup>
                          <div className="row">
                            <div className="col-md-6">
                              Location
                            </div>
                            <div className="col-md-6">
                              <InputGroup className="input-group-alternative mb-3">
                                <Controller
                                  name="location"
                                  control={control}
                                  render={({ field }) => (
                                    <Input {...field} placeholder="" type="text" />
                                  )}
                                />
                              </InputGroup>
                              {errors.location && <p className="text-danger">{errors.location.message}</p>}
                            </div>
                          </div>
                        </FormGroup>
                        <FormGroup>
                          <div className="row">
                            <div className="col-md-6">
                              Title
                            </div>
                            <div className="col-md-6">
                              <InputGroup className="input-group-alternative mb-3">
                                <Controller
                                  name="title"
                                  control={control}
                                  render={({ field }) => (
                                    <Input {...field} placeholder="" type="text" />
                                  )}
                                />
                              </InputGroup>
                              {errors.title && <p className="text-danger">{errors.title.message}</p>}
                            </div>
                          </div>
                        </FormGroup>
                        <FormGroup>
                          <div className="row">
                            <div className="col-md-6">
                              Status
                            </div>
                            <div className="col-md-6">
                              <InputGroup className="input-group-alternative mb-3">
                                <Controller
                                  name="status"
                                  control={control}
                                  render={({ field }) => (
                                    <Input {...field} placeholder="" type="text" defaultValue="In Progress" />
                                  )}
                                />
                              </InputGroup>
                              {errors.status && <p className="text-danger">{errors.status.message}</p>}
                            </div>
                          </div>
                        </FormGroup>
                        <div className="text-center">
                          <Button className="mt-4" color="primary" type="submit">
                            Save changes
                          </Button>
                          <Button className="mt-4 ml-3" color="danger" onClick={handleDelete}>
                            Delete
                          </Button>
                        </div>
                      </Form>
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

export default ModifyEnretient;
