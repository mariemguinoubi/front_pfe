const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const OffreSchema = new Schema({
    titre: {
        type: String,
    },
    description: {
        type: String,
    },
    dateexp: {
        type: Date,
    },
    date_creation: {
        type: Date,
        default: Date.now
    },
    type: {
        type: String,
    },
    // candidats: [{
    //     type: Schema.Types.ObjectId,
    //     ref: 'Candidat'
    // }]
});

const Offre = mongoose.model('Offre', OffreSchema);

module.exports = Offre;
