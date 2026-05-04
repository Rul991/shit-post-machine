import type { CommandsFlavor } from "@grammyjs/commands"
import type { MenuFlavor } from "@grammyjs/menu"
import type { Bot, Context, SessionFlavor } from "grammy"
import type { PugFlavor } from "grammy-pug"

export type SessionData = {}
export type BotContext = Context & PugFlavor & MenuFlavor & CommandsFlavor & SessionFlavor<SessionData>
export type BotWithContext = Bot<BotContext>
export type BotHandler = (bot: BotWithContext) => void | Promise<void>