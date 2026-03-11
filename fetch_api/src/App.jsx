import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const fetch_user = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!res.ok) {
          throw new Error("API Error");
        }

        const data = await res.json();
        setData(data);
        console.log(data);

      } catch (error) {
        setError(error.message);

      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 1000);
      }
    };

    fetch_user();
  }, []);

  if(loading){
    return(
      <div><p>Loading...</p></div>
    )
  }

  if(error){
    return(
      <div>{error}</div>
    )
  }
  return (
    <>
      {data.map((item) => {
        return (<div key={item.id}>
          {item.name}
          <br />
          {item.email}
        </div>)
      })}
    </>
  )
}

export default App
