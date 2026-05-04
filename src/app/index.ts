import { connect } from "mongoose"
import defaultCommands from "../commands/defaultCommands"
import { MONGODB_URL, TOKEN } from "../consts/env"
import { newSubHandler } from "../handlers/newSubHandlers"
import MyBot from "./Bot"

const setupDb = async () => {
    await connect(MONGODB_URL)
}

const startBot = async () => {
    const bot = new MyBot(TOKEN)

    // handlers
    await bot.addHandler(newSubHandler)

    // commands
    await bot.addCommands(defaultCommands)

    await bot.listen()
}

const main = async () => {
    await setupDb()
    await startBot()
}

main()