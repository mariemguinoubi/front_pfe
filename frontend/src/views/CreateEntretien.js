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

const validationSchema = Yup.object().shape({
  date: Yup.date()
    .required('La date est obligatoire')
    .min(new Date(new Date().setDate(new Date().getDate() + 1)), 'La date et l\'heure doivent être dans le futur'),
  location: Yup.string().required('Le lieu est obligatoire'),
  title: Yup.string().required('Le titre est obligatoire'),
  status: Yup.string().default('Pending'),
});

const CreateEntretien = () => {
  const { handleSubmit, control, formState: { errors } } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const mainRef = useRef(null);

  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, []);

  const onSubmit = async data => {
    // Convert date to ISO string
    const isoDate = new Date(data.date).toISOString();
  
    const formData = {
      date: isoDate,
      location: data.location,
      title: data.title,
      status: data.status,
    };
  
    console.log('Données du formulaire:', formData);
  
    try {
      const response = await axios.post('http://localhost:5000/entretiens/create', formData, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      console.log('Succès:', response.data);
    } catch (error) {
      console.error('Erreur:', error);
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
                  <h3>Create an Interview</h3>
                </div>
                <div className="mt-5 py-5 border-top text-center">
                  <Row className="justify-content-center">
                    <Col lg="9">
                      <Form role="form" onSubmit={handleSubmit(onSubmit)}>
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
                              Date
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
                              Status
                            </div>
                            <div className="col-md-6">
                              <InputGroup className="input-group-alternative mb-3">
                                <Controller
                                  name="status"
                                  control={control}
                                  render={({ field }) => (
                                    <Input {...field} placeholder="" type="text" defaultValue="Pending" />
                                  )}
                                />
                              </InputGroup>
                              {errors.status && <p className="text-danger">{errors.status.message}</p>}
                            </div>
                          </div>
                        </FormGroup>
                        <div className="text-center">
                          <Button className="mt-4" color="primary" type="submit">
                            Create Interview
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

export default CreateEntretien;
