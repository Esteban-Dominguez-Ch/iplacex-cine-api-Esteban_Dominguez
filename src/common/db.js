import { MongoClient, ServerApiVersion } from "mongodb";

const uri = 'mongodb+srv://estebandominguez00_db_user:ppwIhVhxumlZOgiv@cluster-express.jmcwh90.mongodb.net/?retryWrites=true&w=majority&appName=Cluster-express'

const client = new MongoClient(uri,{
    serverApi: {
        version : ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true
    }
})

export default client 