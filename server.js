import fastify from 'fastify';

const servidor = fastify();

servidor.get('/usuarios', () => {
    return 'Grêmio FBPA'
})

servidor.post('/usuarios', (request, reply) => {
    return 'Grêmio FBPA'
})

servidor.listen({
    port:3000
})