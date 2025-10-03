import { useState, createContext } from 'react'

export const UserContext = createContext(null); // { Provider, Consumer }

const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [input, setInput] = useState("");

  const handleLogin = (userData) => {
    setUser({ name: "John Doe", age: 30, isLoggedIn: true });
  }

  const handleLogout = () => {
    setUser(null);
  }

  //Added handleChange and onSubmit functions as passed them to App component using context hook
  
  function handleChange(event){
    setInput(event.target.value);
    console.log(input);
  }

  function onSubmit(){
    setUser((prev) => {
      return {
        ...prev,
        name: input,
      }
    })
  }


  return ( 
    <UserContext.Provider value={{ user, handleLogin, handleLogout, handleChange, onSubmit }}> 
      {children}
    </UserContext.Provider>
  )
}

//random comment
export default UserProvider