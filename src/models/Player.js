import mongoose from 'mongoose';
const { Schema } = mongoose;

// skapa Schema

const playerSchema = new Schema({
  // Namn med validering
  name: {
    type: String,
    required: [true, 'Namn måste anges'],
    trim: true,
    minlength: [2, 'Namnet måste vara minst 2 tecken'],
    maxlength: [45, 'namnet får max vara 45 tecken']
  },
  //ålder med validering
  age: {
    type: Number,
    required: [true, 'Ålder måste anges'],
    min: [14, 'Åldern måste vara minst 14 år gammal'],
    max: [45, 'Åldern får max vara 45 år']
  },
  //Skadefri eller inte med validering
  isHealthy: {
    type: Boolean,
    required: [true, 'Skadeläget måste anges']
  }
});

// Skapa modell
const Player = mongoose.model('Player', playerSchema);

// Exportera modell
export default Player;
