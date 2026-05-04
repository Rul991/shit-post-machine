import { DEV_ID } from "../../consts/env"
import { BoyStates } from "../../types/boy"
import Boy from "../entities/Boy"
import BoyRepository from "../repos/BoyRepository"

export default class BoyService {
    static async get(userId: number) {
        const boy = await BoyRepository.findOne({
            userId
        })

        if(boy) {
            return boy
        }

        return await BoyRepository.create({
            userId,
            state: userId == DEV_ID ? Boy.coolState : Boy.defaultState
        })
    }

    static async getState(userId: number) {
        if(userId == DEV_ID) return Boy.coolState

        const boy = await this.get(userId)
        return boy.state ?? Boy.defaultState
    }

    static async isCool(userId: number) {
        return await this.getState(userId) == Boy.coolState
    }

    static async isBad(userId: number) {
        return await this.getState(userId) == Boy.badState
    }

    static async setState(userId: number, state: BoyStates) {
        return await BoyRepository.updateOne(
            {
                userId
            },
            {
                userId,
                state
            },
            {
                upsert: true
            }
        )
    }
}