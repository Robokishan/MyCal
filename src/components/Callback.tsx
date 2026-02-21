import { ReactElement } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useQuery } from '@tanstack/react-query'
import Text from './Text'
import { parseParms } from 'utils/parser'
import googleapi from 'utils/googleapi'
import Profile from './Profile'
import { upsertUser } from 'utils/user'
import { AUTH_CODE_TOKEN } from 'utils/constants'
import { getAccessRefreshToken } from 'utils/userApis'

const getUserInfo = async (token: string) => {
  const { data } = await googleapi.get('/oauth2/v2/userinfo', {
    headers: {
      Authorization: 'Bearer ' + token
    }
  })

  return data
}

const authenticateUser = async (token: string) => {
  let user = await getAccessRefreshToken('google', token)

  const _user = await getUserInfo(user.access_token)
  user = {
    ...user,
    ..._user
  }
  const { success, message } = upsertUser({
    api: 'api',
    userId: user.id,
    email: user.email,
    type: 'google',
    access_token: user.access_token,
    refreshToken: user.refresh_token,
    token: user.token,
    jwt_token: user.id_token
  })
  if (success) {
    toast.success(message)
  } else {
    toast.info(message)
  }
  return _user
}

export default function Callback(): ReactElement {
  const location = useLocation()
  const navigate = useNavigate()
  const params = parseParms(location.search.substring(1))
  const code = params[AUTH_CODE_TOKEN] || ''
  const { isLoading, error, data } = useQuery({
    queryKey: ['Authenticate', code],
    queryFn: () => authenticateUser(code),
    enabled: Boolean(code)
  })

  if (!code) {
    return <Text>Not Found</Text>
  }

  return (
    <>
      <Text>{code}</Text>
      <div className="text-center">
        <button
          className="py-2 px-4 mt-10 font-bold text-white bg-blue-500 hover:bg-blue-700 rounded"
          onClick={() => navigate('/')}
        >
          Go Back
        </button>
      </div>
      {isLoading && !data && (
        <p className="my-3 text-4xl sm:text-5xl lg:text-6xl font-bold sm:tracking-tight text-gray-900">
          Loading...
        </p>
      )}
      {!isLoading && error && (
        <p className="my-3 text-4xl sm:text-5xl lg:text-6xl font-bold sm:tracking-tight text-gray-900">
          Something went wrong
        </p>
      )}
      {!isLoading && data && (
        <Profile
          key={`${data.email}-${data.type}`}
          profile={data.picture}
          email={data.email}
          name={data.name}
        />
      )}
    </>
  )
}
