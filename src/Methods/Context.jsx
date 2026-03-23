import React, {createContext, useContext} from "react";
const NameContext = createContext();

function GrandChild(){

const name = useContext (NameContext);


return <h3> Hello, {name} </h3>

}

function Child (){

return <GrandChild />

}

function Parent (){

return (

<NameContext.Provider value="surbhi">

<Child/>

</NameContext.Provider>
)
}

export default Parent;