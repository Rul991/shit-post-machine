import type { Menu } from "@grammyjs/menu"
import type { BotContext } from "./bot"

export type ReplyOptions = {
    menu?: Menu<BotContext>
    chatId?: number
}

export type ReplyWithPugOptions = ReplyOptions & {
    changeValues?: Record<string, any>
}