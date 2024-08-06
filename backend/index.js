const db = require('./Config/db');
const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

require('./Models/Offre'); // Ensure the path to the Offre model is correct
require('./Models/Candidature'); // Ensure the path to the Candidature model is correct

const offrerouter = require('./Routes/OffreRoute'); // Ensure the path to the OffreRoute is correct
const candidaturerouter = require('./Routes/CandidatureRouter'); // Ensure the path to the CandidatureRoute is correct

app.use('/offres', offrerouter);
app.use('/candidatures', candidaturerouter);

app.listen(5000, () => {
  console.log('Server is running on port 5000');
});
