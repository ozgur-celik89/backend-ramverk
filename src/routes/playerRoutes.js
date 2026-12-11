import { getPlayers, createPlayer } from '../controllers/playerController.js'

// Plugin funktion
async function playerRoutes(fastify, options) {

  //Hämta alla spelare
  fastify.get('/players', getPlayers)

  // Lägg till spelare
  fastify.post('/players', createPlayer)
}
export default playerRoutes
