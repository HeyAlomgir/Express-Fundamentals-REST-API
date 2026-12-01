
import app from "./app.js"
import config from "./config/index.js"
import { intDB } from "./db/index.js"

const main = async () => {
    intDB()
    app.listen(config.port, () => {
        console.log(`Server running on the port ${config.port}`)
    })
}

main();