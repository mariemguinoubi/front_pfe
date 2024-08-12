import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

import "assets/vendor/nucleo/css/nucleo.css";
import "assets/vendor/font-awesome/css/font-awesome.min.css";
import "assets/scss/argon-design-system-react.scss?v1.1.0";

import Index from "views/Index.js";
import Landing from "views/examples/Landing.js";
import Login from "views/examples/Login.js";
import Profile from "views/examples/Profile.js";
import Register from "views/examples/Register.js";
import ModifyCandidature from "views/ModifyCandidature.js"; // Capitalized name
import CreateCandidature from "views/CreateCandidature.js";
import GetCandidature from "views/GetCandidature.js";
import CreateEntretien from "views/CreateEntretien";
import ModifyEnretien from "views/ModifyEnretien";
import GetEntretien from "views/GetEntretien";
import Formuser from "Formuser";
import EditUser from "views/EditUser";
import UserProfile from "UserProfile";
import Offres from "views/examples/Offres.js";
import AddTaskForm from './views/AddTaskForm';
import ModifyTaskForm from './views/ModifyTaskForm';
import TodoList from './views/TodoList';

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" exact element={<Index />} />
      <Route path="/landing-page" exact element={<Landing />} />
      <Route path="/login-page" exact element={<Login />} />
      <Route path="/profile-page" exact element={<Profile />} />
      <Route path="/register-page" exact element={<Register />} />
      <Route path="/Offres-page" exact element={<Offres />} />
      <Route path="/list-candidat" exact element={<GetCandidature />} />
      <Route path="/create-candidature" exact element={<CreateCandidature />} /> {/* Adjusted path */}
      <Route path="/modify-candidature" exact element={<ModifyCandidature />} /> {/* Adjusted path */}
      <Route path="/create-entretien" exact element={<CreateEntretien />} /> {/* Adjusted path */}
      <Route path="/modify-candidature" exact element={<ModifyCandidature />} /> {/* Adjusted path */}
      <Route path="/modify-enretien/:id" exact element={<ModifyEnretien />} /> {/* Adjusted path */}
      <Route path="/list-entretien" exact element={<GetEntretien />} />
      <Route path="/Formuser-page" exact element={<Formuser/>} />
      <Route path="/edituser/:userId" element={<EditUser />} />
      <Route path="/UserProfile-page" exact element={<UserProfile/>} />
      <Route path="/add-task" exact element={<AddTaskForm />}/>
      <Route path="/modify-task/:id" exact element={<ModifyTaskForm />}/>
      <Route path="/list-task" exact element={<TodoList />}/>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>
);
