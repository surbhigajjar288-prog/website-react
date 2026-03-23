import {useMemo, useState} from "react"
function memorize (){
    const [count, setcount] = useState(0);
    const result = useMemo (()=> {
        console.log("heavy task running in browser......")

        let sum = 0;
        for(let i = 0; i<1000000 ; i++)  {
            sum+= i;

        }
        return sum ;
    }, []);

    return (
        <div>
            <h2> Counter : {count} </h2>
            <button onClick={() => setcount(count+1)}> INCREMENT</button>
            <h3> heavy Calculation Result :{result}</h3>
        </div>
    )
}
export default memorize;