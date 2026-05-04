import { UserCircleIcon } from '@heroicons/react/24/outline'

const LoginButton = () => {
  return (
    <button
      className="p-2 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 dark:from-gray-700 dark:to-gray-600 text-gray-800 dark:text-white transition-all duration-300 hover:scale-110 hover:shadow-md"
      aria-label="Login"
    >
      <UserCircleIcon className="h-5 w-5" />
    </button>
  )
}

export default LoginButton