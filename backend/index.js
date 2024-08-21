const express = require('express');
const cors = require('cors');  // Import CORS
const db = require('./Config/db');
const morgan = require("morgan")
const bodyParser = require("body-parser")

const app = express();
app.use(morgan('dev'))
app.use(bodyParser.urlencoded({extended : true}))
app.use(bodyParser.json())
app.use(cors({ // Use CORS
  origin: 'http://localhost:3000', // Your React app's URL
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

require('./models/Offre'); // Ensure the path to the Offre model is correct
require('./models/Candidature');// Ensure the path to the Candidature model is correct
const UserRoute = require('./routes/Userroute')
const tachesRoute = require('./routes/taches.route')
const offrerouter = require('./routes/OffreRoute'); // Ensure the path to the OffreRoute is correct
const candidaturerouter = require('./routes/CandidatureRouter'); // Ensure the path to the CandidatureRoute is correct
const entretienRouter = require('./routes/entretien_router'); // Ensure the path to the CandidatureRoute is correct
const chatRouter = require('./routes/chatRoute'); // Ensure the path to the CandidatureRoute is correct
const messageRoute = require('./routes/messageRoute'); // Ensure the path to the CandidatureRoute is correct



app.use('/offres', offrerouter);
app.use('/candidatures', candidaturerouter);
app.use('/user' , UserRoute)
app.use('/entretiens', entretienRouter);
app.use('/taches', tachesRoute);
app.use('/chats', chatRouter);
app.use('/messages', messageRoute);
app.listen(5000, () => {
  console.log('Server is running on port 5000');
});
