export async function wait(timeMs: number): Promise<boolean> {
  return await new Promise((resolve) => {
    setTimeout(() => resolve(true), timeMs)
  })
}
