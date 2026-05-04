import { CommandGroup } from "@grammyjs/commands"
import { BotContext } from "../types/bot"
import MessageUtils from "../utils/bot/MessageUtils"
import BoyService from "../db/services/BoyService"
import ContextUtils from "../utils/bot/ContextUtils"
import { DEV_ID } from "../consts/env"
import Boy from "../db/entities/Boy"
import { CommandContext, Middleware } from "grammy"
import { BoyStates } from "../types/boy"
import { BOY_RIGHTS_DICT } from "../consts/promotes"

const defaultCommands = new CommandGroup<BotContext>()

defaultCommands.command(
    'start',
    '🚀 Start',
    async ctx => {
        await MessageUtils.replyWithPug(
            ctx,
            'start/start',
            {

            }
        )
    }
)

const changeStateHandler = (
    folder: string,
    state: BoyStates,
    isCoolCallback: (id: number) => boolean | Promise<boolean>,
    isDeleteMessage = false,
): Middleware<CommandContext<BotContext>> => {
    return async ctx => {
        const id = ctx.from?.id
        const user = ContextUtils.getUser(ctx)

        if (!id) {
            await MessageUtils.replyWithPug(
                ctx,
                'default/no-id'
            )
            return
        }

        const replyMessage = MessageUtils.getReply(ctx)
        const replyFrom = replyMessage?.from

        if (!replyFrom || !replyMessage) {
            await MessageUtils.replyWithPug(
                ctx,
                'default/no-reply'
            )
            return
        }

        const replyId = replyFrom.id
        const replyMessageId = replyMessage.message_id
        const reply = ContextUtils.getUser(replyFrom)
        const isReplyCool = await BoyService.isCool(replyId)

        const isAdmin = DEV_ID == id
        const isCool = isAdmin || await isCoolCallback(id)
        const promoteRights = BOY_RIGHTS_DICT[state]

        if (isAdmin || (isCool && !isReplyCool)) {
            await MessageUtils.replyWithPug(
                ctx,
                `${folder}/done`,
                {
                    changeValues: {
                        reply
                    }
                }
            )

            await BoyService.setState(
                replyId,
                state
            )

            if (isDeleteMessage) {
                await MessageUtils.deleteMessage(
                    ctx,
                    replyMessageId
                )
            }

            await ContextUtils.promote(
                ctx,
                {
                    ...promoteRights,
                    id: replyId,
                }
            )
        }
        else {
            await MessageUtils.replyWithPug(
                ctx,
                `${folder}/no-admin`,
                {
                    changeValues: {
                        user
                    }
                }
            )
        }
    }
}

defaultCommands.command(
    'cool_boy',
    '🐕 Upgrade to older admin',
    changeStateHandler(
        'cool',
        Boy.coolState,
        () => false,
    )
)

defaultCommands.command(
    'bad_boy',
    '🐈 Downgrade to default user',
    changeStateHandler(
        'bad',
        Boy.badState,
        async id => await BoyService.isCool(id),
        true
    )
)

export default defaultCommands