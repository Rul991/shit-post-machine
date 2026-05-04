import type { Context } from "grammy"

export type PromoteOther = Parameters<Context['promoteAuthor']>[0] & {
    id?: number
}