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