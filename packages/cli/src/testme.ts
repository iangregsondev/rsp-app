import { DevTools } from "@effect/experimental"
import { NodeRuntime, NodeSocket } from "@effect/platform-node"
import { Effect, Layer } from "effect"

const program = Effect.gen(function*() {
  const result = yield Effect.succeed("Hello, world!")

  return result
})

const DevToolsLive = DevTools.layerWebSocket().pipe(
  Layer.provide(NodeSocket.layerWebSocketConstructor)
)

program.pipe(Effect.provide(DevToolsLive), NodeRuntime.runMain)
