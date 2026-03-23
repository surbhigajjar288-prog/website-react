import React from "react";
function student (props) {
    return (
        <>
        <h2>Name: {props.name}</h2>
        <h4> Course: {props .course}</h4>
        </>
    )
}
function parent(){
    return (
        <>
        <student name="surbhi"  course="Full stack  development" />
        <student name="soni" course="DevOps" />
        </>
    )



    
}
export default parent;

