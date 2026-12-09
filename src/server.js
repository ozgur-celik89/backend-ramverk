import 'dotenv/config'
import Fastify from 'fastify'
import mongoose from 'mongoose'


const fastify = Fastify({
  logger: true
})


fastify.get('/', async (request, reply) => {
  return { hello: 'world' }
})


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
