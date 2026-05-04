import { Bot, session } from "grammy"
import { pug } from "grammy-pug"
import PQueue from "p-queue"
import type { BotContext, BotHandler, BotWithContext } from "../types/bot"
import { CHANNEL_ID, IS_PROD } from "../consts/env"
import { CommandGroup, commands } from "@grammyjs/commands"

export default class MyBot {
    private _bot: BotWithContext
    private _queue: PQueue

    private _concurrency: number = 3
    private _interval: number = 1000

    constructor(token: string) {
        this._queue = new PQueue({
            autoStart: true,
            concurrency: this._concurrency,
            interval: this._interval
        })

        this._bot = new Bot(
            token,
        )
        this._initialize()
    }

    get bot() {
        return this._bot
    }

    async addCommands(group: CommandGroup<BotContext>): Promise<void> {
        this._bot.use(group)
        await group.setCommands(this._bot)
    }

    addHandler(callback: BotHandler) {
        return callback(this._bot)
    }

    private _initialize() {
        this._bot.use(
            async (ctx, next) => {
                if(ctx.chat?.type == 'channel') {
                    const chatId = ctx.chat.id
                    if(chatId != CHANNEL_ID) return
                }

                await next()
            }
        )

        this._bot.use(session({

        }))
        this._bot.use(commands())

        this._bot.use(pug({
            defaultLocale: 'ru',
            folder: 'locales',
            cache: IS_PROD,
            debug: 'all'
        }))
        
        this._bot.use(
            async (_ctx, next) => {
                return await this._queue.add(
                    next
                )
            }
        )
    }

    async listen() {
        await this._bot.start({
            drop_pending_updates: true,
            onStart: (botInfo) => {
                console.log(`Listened at t.me/${botInfo.username}`)
            },
        })
    }
}