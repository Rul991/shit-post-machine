import type { BotContext } from "../../types/bot"
import type { ReplyOptions, ReplyWithPugOptions } from "../../types/options"
import ExceptionUtils from "../exception/ExceptionUtils"

export default class MessageUtils {
    static async reply(ctx: BotContext, text: string, options?: ReplyOptions) {
        const {
            menu,
            chatId
        } = options ?? {}

        const messageId = ctx.message?.message_id

        return await ExceptionUtils.handle(
            async () => {
                return await ctx.api.sendMessage(
                    chatId || ctx.chat!.id,
                    text,
                    {
                        parse_mode: 'HTML',
                        reply_markup: menu,
                        reply_parameters: messageId ? {
                            allow_sending_without_reply: true,
                            message_id: ctx.message?.message_id,
                        } : undefined
                    }
                )
            }
        )
    }

    static async replyWithPug(ctx: BotContext, key: string, options?: ReplyWithPugOptions) {
        const {
            changeValues = {}
        } = options ?? {}

        const text = ctx.t(
            key,
            changeValues
        )

        return await this.reply(
            ctx,
            text,
            options
        )
    }

    static async deleteMessage(ctx: BotContext, messageId?: number) {
        return await ExceptionUtils.handle(
            async () => {
                if(!messageId) {
                    return await ctx.deleteMessage()
                }
                else {
                    return await ctx.deleteMessages([messageId])
                }
            },
            false
        )
    }

    static getReply(ctx: BotContext) {
        return (ctx.channelPost ?? ctx.message ?? ctx.businessMessage)?.reply_to_message
    }
}