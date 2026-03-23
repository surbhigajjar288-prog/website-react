 import React from 'react'

const PropsDrilling = () => {
    function XXX({name}){
        return <h3> hii i am {name}</h3>
    }
    function GrandChild ({name}){
return <XXX name={name} />
    }
    function Child ({name}){
return <GrandChild name={name} />
    }

    function Parent (){
        return <Child name={"sonika gajjar"} />
    }
  return (
    <div>
      <h4> it is  PropsDrilling</h4>
      <Parent />
    </div>
  )
}

export default PropsDrilling
