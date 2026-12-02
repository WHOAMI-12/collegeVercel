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
    <>
      <div className="container">
        <h1>Github Profile Viewer</h1>
        <form action="" onSubmit={searchUser}>
          <input type="search" value={username} 
            onChange= {(e)=>setUsername(e.target.value)}/>

        <button>Search</button>
        </form>  

        <div className="profile">
          {user && (
          <div className = "profile-data"> 
            <br /> <br />
            <img src={user.avatar_url} alt="" />
            <h2>{user.login}</h2>
            <h2>{user.name}</h2>
            <a href={user.html_url} target="_blank">View Complete Profile</a>
          </div>)
          }
        </div>
      
        <div className="repo">
          {
            repo.length>0 && (
              <div>
                <h1>Repository Details</h1>

                {
                  repo.map((val)=>{
                    
                   
                   return (
                     <h2><a href={val.html_url} target="_blank">{val.name}</a></h2>
                    
                   )
                    console.log(val.name);
                  })
                }

                
              </div>
            )
          }
        </div>
      
      </div> 
    </>
  )
}

export default App;

