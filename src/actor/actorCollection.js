
import { ObjectId } from "mongodb";
import client from "../common/db.js";
import { Actor } from "./actor.js"; 

const actorCollection = client.db("cine-db").collection("actores"); 
const peliculaCollection = client.db("cine-db").collection("peliculas");

async function handleInsertActorRequest(req, res) {
  try {
    const data = req.body;
    const actor = new Actor();

    actor.nombre = data.nombre;
    actor.apellido = data.apellido;
    actor.idPelicula = data.idPelicula; 

   
    if (!ObjectId.isValid(actor.idPelicula)) {
      return res.status(400).send({ error: "id Pelicula mal formado" });
    }

    await peliculaCollection.findOne({ _id: (actor.idPelicula) });

    if (!pelicula) {
      return res.status(400).send({ error: "La película con id Pelicula proporcionado no existe" });
    }

    await actorCollection.insertOne(actor);

    if (!result.acknowledged) {
      return res.status(400).send({ error: "Error al guardar el registro del actor" });
    }

    return res.status(201).send({ message: "Actor creado con éxito", data: result });
  } catch (e) {
    return res.status(500).send({ error: e.message });
  }
}

async function handleGetActoresRequest(req, res) {
  try {
    await actorCollection.find({}).toArray();
    return res.status(200).send(data);
  } catch (e) {
    return res.status(500).send({ error: e.message });
  }
}

async function handleGetActorByIdRequest(req, res) {
  let id = req.params.id;

  try {
    if (!ObjectId.isValid(id)) {
      return res.status(400).send({ error: "ID mal formado" });
    }
    
    let oid = ObjectId.createFromHexString(id)

    await actorCollection.findOne({ _id: oid });

    if (!data) {
      return res.status(404).send({ error: "Actor no encontrado" });
    }

    return res.status(200).send(data);
  } catch (e) {
    return res.status(500).send({ error: e.message });
  }
}

async function handleGetActoresByPeliculaIdRequest(req, res) {
  let idPelicula = req.params.idPelicula;

  try {
    if (!ObjectId.isValid(idPelicula)) {
      return res.status(400).send({ error: "idPelicula mal formado" });
    }

    let oid = ObjectId.createFromHexString(id)

    await actorCollection.find({ idPelicula: oid }).toArray();

    if (!data || data.length === 0) {
      return res.status(404).send({ error: "No se encontraron actores para la película con el ID proporcionado" });
    }

    return res.status(200).send(data);
  } catch (e) {
    return res.status(500).send({ error: e.message });
  }
}

export default {
  handleInsertActorRequest,
  handleGetActoresRequest,
  handleGetActorByIdRequest,
  handleGetActoresByPeliculaIdRequest,
};