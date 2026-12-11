import { getPlayers, createPlayer, getPlayerById } from '../controllers/playerController.js'

// Plugin funktion
async function playerRoutes(fastify, options) {

  //Hämta alla spelare
  fastify.get('/players', getPlayers)

  // Lägg till spelare
  fastify.post('/players', createPlayer)

  // Hämta spelare via Id
  fastify.get('/players/:id', getPlayerById)
}


export default playerRoutes
