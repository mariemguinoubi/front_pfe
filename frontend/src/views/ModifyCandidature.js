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

// Validation schema
const validationSchema = Yup.object().shape({
  disponibilite: Yup.string().required('Availability is required'),
  cv: Yup.mixed()
    .required('CV is required'),
  lettreDeMotivation: Yup.mixed()
    .required('Motivation letter is required')
});

const ModifyCandidature = () => {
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

    // Fake data for testing
    const fakeData = {
      disponibilite: 'Available from June 2024',
      cv: new File(['dummy content'], 'fake-cv.pdf', { type: 'application/pdf' }), // Fake CV file
      lettreDeMotivation: new File(['dummy content'], 'fake-motivation-letter.pdf', { type: 'application/pdf' }) // Fake motivation letter file
    };

    // Populate form with fake data
    reset({
      disponibilite: fakeData.disponibilite,
      cv: [],
      lettreDeMotivation: []
    });
  }, [reset]);

  const onSubmit = async data => {
    const formData = new FormData();
    formData.append('disponibilite', data.disponibilite);

    if (data.cv.length > 0) {
      formData.append('cv', data.cv[0]); // Append the file object
    }
    if (data.lettreDeMotivation.length > 0) {
      formData.append('lettreDeMotivation', data.lettreDeMotivation[0]); // Append the file object
    }

    // Get the current date
    const currentDate = new Date().toISOString();
    formData.append('dateSoumission', currentDate);

    // Set the status to 'Non traité'
    formData.append('etat', 'Non traité');

    console.log('Submitted Data:', data);

    // Commented out for backend integration
    /*
    try {
      const response = await axios.put('/api/modify-candidature', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      console.log('Success:', response.data);
    } catch (error) {
      console.error('Error:', error);
    }
    */
  };

  const handleDelete = async () => {
    const candidatureId = "ID_OF_THE_CANDIDATURE_TO_DELETE"; // Replace with the actual ID

    // Commented out for backend integration
    /*
    try {
      const response = await axios.delete(`/api/delete-candidature/${candidatureId}`);
      console.log('Delete success:', response.data);
      // Optionally, you can redirect or show a success message here
    } catch (error) {
      console.error('Delete error:', error);
    }
    */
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
                  <h3>Modify Application</h3>
                </div>
                <div className="mt-5 py-5 border-top text-center">
                  <Row className="justify-content-center">
                    <Col lg="9">
                      <Form role="form" onSubmit={handleSubmit(onSubmit)}>
                        <FormGroup>
                          <div className="row">
                            <div className="col-md-6">
                              Availability
                            </div>
                            <div className="col-md-6">
                              <InputGroup className="input-group-alternative mb-3">
                                <Controller
                                  name="disponibilite"
                                  control={control}
                                  render={({ field }) => (
                                    <Input {...field} placeholder="" type="text" />
                                  )}
                                />
                              </InputGroup>
                              {errors.disponibilite && <p className="text-danger">{errors.disponibilite.message}</p>}
                            </div>
                          </div>
                        </FormGroup>
                        <FormGroup>
                          <div className="row">
                            <div className="col-md-6">
                              CV
                            </div>
                            <div className="col-md-6">
                              <InputGroup className="input-group-alternative mb-3">
                                <Controller
                                  name="cv"
                                  control={control}
                                  render={({ field }) => (
                                    <Input {...field} placeholder="" type="file" accept="application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" />
                                  )}
                                />
                              </InputGroup>
                              {errors.cv && <p className="text-danger">{errors.cv.message}</p>}
                            </div>
                          </div>
                        </FormGroup>
                        <FormGroup>
                          <div className="row">
                            <div className="col-md-6">
                              Motivation Letter
                            </div>
                            <div className="col-md-6">
                              <InputGroup className="input-group-alternative mb-3">
                                <Controller
                                  name="lettreDeMotivation"
                                  control={control}
                                  render={({ field }) => (
                                    <Input {...field} placeholder="" type="file" accept="application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" />
                                  )}
                                />
                              </InputGroup>
                              {errors.lettreDeMotivation && <p className="text-danger">{errors.lettreDeMotivation.message}</p>}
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

export default ModifyCandidature;
