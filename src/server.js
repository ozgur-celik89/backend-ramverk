import 'dotenv/config'
import Fastify from 'fastify'
import mongoose from 'mongoose'
import playerRoutes from './routes/playerRoutes.js'
import cors from '@fastify/cors'


const fastify = Fastify({
  logger: true
})

// Felhantering och valideringsfel
fastify.setErrorHandler((error, request, reply) => {

  if (error.name === 'ValidationError') {
    const errors = []
    for (const field in error.errors) {
      errors.push(error.errors[field].message)
    }
    return reply.code(400).send({ message: 'Felaktig data', errors })
  }

  if (error.name === 'CastError') {
    return reply.code(400).send({ message: 'Ogiltigt värde för ' + error.path })
  }

  reply.code(error.statusCode || 500).send({ message: error.message })
})

fastify.register(cors)  
fastify.register(playerRoutes)

const start = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    fastify.log.info('Ansluten till MongoDB')
    await fastify.listen({ port: 3030 })
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}
start()

