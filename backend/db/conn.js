const mongoose = require("mongoose")

async function main() {
    try {

        mongoose.set("strictQuery",true)

        const dns = require("dns"); dns.setServers(["1.1.1.1", "8.8.8.8"])

        await mongoose.connect("mongodb+srv://samueldantas_db_user:poLr1veSW3YxMR71@cluster0.a2d6rtk.mongodb.net/?appName=Cluster0")

        console.log("conectado ao banco!")

    } catch (error) {
        console.log(`Erro: ${error}`)
    }
}

//poLr1veSW3YxMR71


module.exports = main
