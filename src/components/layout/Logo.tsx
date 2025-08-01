import { Link } from "react-router-dom"
import { Brain, Zap } from "lucide-react"

const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
      <div className="relative">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg">
          <Brain className="w-6 h-6 text-white" />
        </div>
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
          <Zap className="w-2.5 h-2.5 text-white" />
        </div>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-1">
          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
            GPO
          </span>
          <span className="text-xs bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-2 py-0.5 rounded-full font-semibold">
            2025
          </span>
        </div>
        <span className="text-xs text-gray-500 font-medium -mt-1">Smart Platform</span>
      </div>
    </Link>
  )
}

export default Logo
