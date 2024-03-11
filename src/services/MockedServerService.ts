import { getArticlesMock } from '@app/api/query/articles/articles.msw'
import { getAuthMock } from '@app/api/query/auth/auth.msw'
import { getAuthSocialMock } from '@app/api/query/auth-social/auth-social.msw'
import { getFilesMock } from '@app/api/query/files/files.msw'
import { getUsersMock } from '@app/api/query/users/users.msw'
import { setupServer } from 'msw/native'

export const startMockedServer = (): void => {
  const server = setupServer(
    ...getAuthMock(),
    ...getUsersMock(),
    ...getFilesMock(),
    ...getAuthSocialMock(),
    ...getArticlesMock()
  )

  server.listen({ onUnhandledRequest: 'bypass' })
}
