import { prop } from "@typegoose/typegoose"
import { type BoyStates } from "../../types/boy"

export default class Boy {
    static readonly defaultState: BoyStates = 'default'
    static readonly coolState: BoyStates = 'cool'
    static readonly badState: BoyStates = 'bad'
    static readonly states: BoyStates[] = [
        this.badState,
        this.defaultState,
        this.coolState,
    ]

    @prop({
        unique: true
    })
    userId!: number

    @prop({
        enum: Boy.states,
        default: Boy.defaultState,
        type: () => String
    })
    state!: BoyStates
}