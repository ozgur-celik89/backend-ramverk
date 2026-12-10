import mongoose from 'mongoose';
const { Schema } = mongoose;

// skapa Schema

const playerSchema = new Schema({
  name: String, //Spelarens namn
  age: Number, // Spelarens ålder
  isHealthy: Boolean // Är spelaren skadefri
});

// Skapa modell
const Player = mongoose.model('Player', playerSchema);

// Exportera modell
export default Player;
