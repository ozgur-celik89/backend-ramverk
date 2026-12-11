import Player from '../models/Player.js'

export async function getPlayers(request, reply) {
  const players = await Player.find()
  return players
}

export async function createPlayer(request, reply) {
  const player = await Player.create(request.body)
  reply.code(201)
  return player

}

// hämta fotbollsspelare genom id
export async function getPlayerById(request, reply) {
  const id = request.params.id
  const player = await Player.findById(id)

  // Om inte spelare finns vid id
  if (!player) {
    reply.code(404)
    return { message: 'Fotbollsspelaren hittades inte' }
  }

  return player
}



