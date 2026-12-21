import { createAgent, registerTools } from '@ui-sdk/react/agent'

const agent = createAgent({
  allow: (step) =>
    step.confirm
      ? typeof window !== 'undefined' && typeof window.confirm === 'function'
        ? window.confirm(step.confirm)
        : false
      : true,
})

if (typeof window !== 'undefined') {
  Object.assign(window, { agent })

  const unregister = registerTools(agent, {
    allow: () => true,
  })

  if (import.meta.hot) {
    import.meta.hot.dispose(unregister)
  }
}

export { agent }
