import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config()

mongoose.Promise = global.Promise

const DATABASE_NAME = process.env.DATABASE_NAME
const DATABASE_HOST = process.env.DATABASE_HOST
const DATABASE_USER = process.env.DATABASE_USER
const DATABASE_PASSWORD = process.env.DATABASE_PASSWORD

// const connectionUri = `mongodb://${DATABASE_USER}:${DATABASE_PASSWORD}@${DATABASE_HOST}/${DATABASE_NAME}`
const connectionUri = `mongodb+srv://trendy_dev:S45seDNSBtdeNjt@cluster0.ub7dv.mongodb.net/<trendy_dev>?retryWrites=true&w=majority`

console.log("connectionUri......", connectionUri)
const connection = mongoose.connect(connectionUri, {
  autoIndex: true,
  poolSize: 50,
  bufferMaxEntries: 0,
  keepAlive: 120,
  useNewUrlParser: true,
  useUnifiedTopology: true,
})

mongoose.set("useCreateIndex", true)
// show logging
mongoose.set("debug", true)

connection
  .then((db) => {
    console.log("connected.....")
    return db
  })
  .catch((err) => {
    console.log("connect fail....")
    console.log(err)
  })

export default connection
