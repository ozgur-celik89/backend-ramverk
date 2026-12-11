import { getPlayers, createPlayer, getPlayerById, deletePlayerById, updatePlayerById } from '../controllers/playerController.js'

// Plugin funktion
async function playerRoutes(fastify, options) {

  //Hämta alla spelare
  fastify.get('/players', getPlayers)

  // Lägg till spelare
  fastify.post('/players', createPlayer)

  // Hämta spelare via Id
  fastify.get('/players/:id', getPlayerById)

  // Radera spelare via Id
  fastify.delete('/players/:id', deletePlayerById)

  // Uppdatera spelare via id
  fastify.put('/players/:id', updatePlayerById)

}


export default playerRoutes
