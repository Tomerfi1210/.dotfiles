/** @jsxImportSource @opentui/solid */
import { Plugin } from "@opencode/plugin/tui"
import { Show } from "solid-js"

export default Plugin.define({
    id: "local.session-title",
    setup(api) {
        return api.ui.slot({
            append: "prompt.footer.status",
            render: () => {
                const title = () => {
                    const route = api.ui.router.current()
                    if (route.type === "session") return api.data.session.get(route.sessionID)?.title
                }
                return (
                    <Show when={title()}>
                        <text fg={api.theme.text.muted} wrapMode="none" truncate flexShrink={1} minWidth={0}>{title()}</text>
                    </Show>
                )
            },
        })
    },
})
