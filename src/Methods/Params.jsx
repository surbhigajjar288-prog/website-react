import React from "react";
import { useParams } from "react-router-dom";

const Params = ()  =>  {
    const {id} = useParams();
    return (
        <div>
            <h3> user Id = {id} </h3>

        </div>
    )  
}
export default Params;