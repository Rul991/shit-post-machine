export default class ExceptionUtils {
    static async handle<T, K = undefined>(callback: () => T | Promise<T>, defaultValue: K = undefined as K): Promise<T | K> {
        try {
            return await callback()
        }
        catch(e) {
            console.error(e)
            return defaultValue
        }
    }
}