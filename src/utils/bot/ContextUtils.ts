import { User } from "grammy/types"
import type { BotContext } from "../../types/bot"
import type { PromoteOther } from "../../types/others"
import type { Link } from "../../types/utils"
import ExceptionUtils from "../exception/ExceptionUtils"

export default class ContextUtils {
    static async promote(ctx: BotContext, other?: PromoteOther) {
        return await ExceptionUtils.handle(
            async () => {
                const id = other?.id
                
                if(id) {
                    return await ctx.promoteChatMember(
                        id,
                        other
                    )
                }

                return await ctx.promoteAuthor(other)
            },
            false
        )
    }

    static async reviewJoinRequest(ctx: BotContext, id: number, approve = true) {
        return await ExceptionUtils.handle(
            async () => {
                if(approve) {
                    return await ctx.approveChatJoinRequest(id)
                }
                else {
                    return await ctx.declineChatJoinRequest(id)
                }
            },
            false
        )
    }

    static getUser(user: BotContext | User): Link {
        const {
            id = 0,
            first_name: name = ''
        } = ('from' in user ? user.from : user )?? {}

        return {
            id,
            name
        }
    }
}