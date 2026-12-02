import './App.css'
import {useState} from 'react'

const App = ()=>{

  const [username, setUsername] = useState("")
  const [user, setUser] = useState(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)  
  const [repo, setRepo] = useState([])  

  async function searchUser(e){
    e.preventDefault();
    try{
        setLoading(true)
        
        const url = `https://api.github.com/users/${encodeURIComponent(username)}`

          const res = await fetch(url)
          if(!res.ok) throw new Error("User not Found");
          const data = await res.json()
          setUser(data)
          console.log(data);

        const url2 = `https://api.github.com/users/${encodeURIComponent(username)}/repos`
        const res2 = await fetch(url2)
        const data2 = await res2.json()
        setRepo(data2)
        console.log(data2);
        
          
    }
    catch(err){
      setError(err.message)
      
    }
    finally{
      setLoading(false)
    }

  }


return (
  <div className="min-h-screen bg-gray-100 px-4 py-12">

    <div className="mx-auto max-w-3xl">

      {/* Heading */}
      <h1 className="mb-8 text-center text-3xl font-semibold text-gray-800">
        Github Profile Viewer
      </h1>

      {/* Search Form */}
      <form
        onSubmit={searchUser}
        className="mb-10 flex gap-3"
      >
        <input
          type="search"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter GitHub username..."
          className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-gray-500"
        />

        <button
          type="submit"
          className="rounded-lg bg-gray-800 px-6 py-3 text-white hover:bg-gray-700"
        >
          Search
        </button>
      </form>

      {/* Loading */}
      {loading && (
        <p className="mb-6 text-center text-gray-600">
          Loading...
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="mb-6 text-center text-red-500">
          {error}
        </p>
      )}

      {/* User Profile */}
      {user && (
        <div className="mb-10 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

          <div className="flex flex-col items-center gap-4 sm:flex-row">

            <img
              src={user.avatar_url}
              alt="Profile"
              className="h-28 w-28 rounded-full object-cover"
            />

            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-semibold text-gray-800">
                {user.name || user.login}
              </h2>

              <p className="mt-1 text-gray-500">
                @{user.login}
              </p>

              <a
                href={user.html_url}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-sm text-blue-600 hover:underline"
              >
                View Complete Profile →
              </a>
            </div>

          </div>
        </div>
      )}

      {/* Repositories */}
      {repo.length > 0 && (
        <div>

          <h2 className="mb-4 text-xl font-semibold text-gray-800">
            Repositories ({repo.length})
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">

            {repo.map((val) => (
              <div
                key={val.id}
                className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
              >
                <a
                  href={val.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  {val.name}
                </a>

                <p className="mt-2 text-sm text-gray-500">
                  {val.description || "No description available"}
                </p>

                <div className="mt-4 flex gap-4 text-xs text-gray-500">
                  <span>⭐ {val.stargazers_count}</span>
                  <span>{val.language || "No language"}</span>
                </div>
              </div>
            ))}

          </div>
        </div>
      )}

    </div>
  </div>
)
}

export default App;

