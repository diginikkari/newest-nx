import { buildable } from '@newest-nx/buildable';
import { FastifyInstance } from 'fastify';

export default async function (fastify: FastifyInstance) {
  fastify.get('/', async function () {
    return { message: 'Hello API', buildable: buildable() };
  });
}
