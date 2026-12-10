import Player from '../models/Player.js'

// Plugin funktion
async function playerRoutes(fastify, options) {

  //Hämta alla spelare
  fastify.get('/players', async (request, reply) => {
    const players = await Player.find()
    return players
  })

  // Lägg till spelare
  fastify.post('/players', async (request, reply) => {
    const player = await Player.create(request.body)
    reply.code(201)
    return player
  })
}

export default playerRoutes
