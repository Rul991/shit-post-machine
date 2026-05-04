import { BOY_RIGHTS_DICT } from "../consts/promotes"
import Boy from "../db/entities/Boy"
import BoyService from "../db/services/BoyService"
import type { BotHandler } from "../types/bot"
import ContextUtils from "../utils/bot/ContextUtils"
import MessageUtils from "../utils/bot/MessageUtils"

export const newSubHandler: BotHandler = bot => {
    bot.on(
        'chat_join_request',
        async ctx => {
            const id = ctx.from.id
            const user = ContextUtils.getUser(ctx)

            const state = await BoyService.getState(id)
            const isBad = state === Boy.badState

            await ContextUtils.reviewJoinRequest(
                ctx,
                id,
            )

            const rights = BOY_RIGHTS_DICT[state]
            await ContextUtils.promote(
                ctx,
                rights
            )

            if (isBad) {
                return
            }

            await MessageUtils.replyWithPug(
                ctx,
                'new-sub/join',
                {
                    changeValues: {
                        user
                    }
                }
            )
        }
    )
}