import express from 'express'
import peliculaCollection from './peliculaCollection.js'

const routes = express.Router()

routes.post('/pelicula', peliculaCollection.handleInsertPeliculaRequest)

routes.get('/pelicula', peliculaCollection.handleGetPeliculasRequest)

routes.get('/pelicula/:id', peliculaCollection.handleGetPeliculaByIdRequest)

routes.put('/pelicula/:id', peliculaCollection.handleUpdatePeliculaByIdRequest)

routes.delete('/pelicula/:id', peliculaCollection.handleDeletePeliculaByIdRequest)

export default routes