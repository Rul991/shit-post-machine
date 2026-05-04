import { BoyStates } from "../types/boy"
import { PromoteOther } from "../types/others"

export const ADMIN_RIGHTS: PromoteOther = {
    can_post_messages: true,
    can_edit_messages: true,
    can_manage_direct_messages: true,
    can_change_info: true
}

export const COOL_ADMIN_RIGHTS: PromoteOther = {
    ...ADMIN_RIGHTS,
    can_delete_messages: true,
    can_invite_users: true,
    can_pin_messages: true,
    can_restrict_members: true,
}

export const USER_RIGHTS: PromoteOther = {
    can_change_info: false,
    can_delete_messages: false,
    can_delete_stories: false,
    can_edit_messages: false,
    can_edit_stories: false,
    can_invite_users: false,
    can_manage_chat: false,
    can_manage_direct_messages: false,
    can_manage_tags: false,
    can_manage_topics: false,
    can_manage_video_chats: false,
    can_pin_messages: false,
    can_post_messages: false,
    can_post_stories: false,
    can_promote_members: false,
    can_restrict_members: false,
    is_anonymous: false,
}

export const BOY_RIGHTS_DICT: Record<BoyStates, PromoteOther> = {
    default: ADMIN_RIGHTS,
    cool: COOL_ADMIN_RIGHTS,
    bad: USER_RIGHTS
}