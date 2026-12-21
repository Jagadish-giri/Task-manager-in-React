import React from "react";
const UserProfile=(props)=>{
    console.log(props)

    return(
        <>
            <h1>{props.a}</h1>
            <h2>{props.b}</h2>
            <h1>{props.skills}</h1>
            <h1>{props.address.city},{props.address.state}</h1>
            <h1>{props.abc()}</h1>
        </>
    )
}
export default UserProfile