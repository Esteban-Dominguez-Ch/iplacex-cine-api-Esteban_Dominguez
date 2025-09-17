import express from 'express';
import actorCollection from './actorCollection.js';

const routes = express.Router();

routes.post('/actor', actorCollection.handleInsertActorRequest);
routes.get('/actores', actorCollection.handleGetActoresRequest);
routes.get('/actor/:id', actorCollection.handleGetActorByIdRequest);
routes.get('/actor/:pelicula', actorCollection.handleGetActoresByPeliculaIdRequest);

export default routes;