import { getArticlesMock } from '@Evolui/api/query/articles/articles.msw'
import { getAuthMock } from '@Evolui/api/query/auth/auth.msw'
import { getAuthSocialMock } from '@Evolui/api/query/auth-social/auth-social.msw'
import { getFilesMock } from '@Evolui/api/query/files/files.msw'
import { getUsersMock } from '@Evolui/api/query/users/users.msw'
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
