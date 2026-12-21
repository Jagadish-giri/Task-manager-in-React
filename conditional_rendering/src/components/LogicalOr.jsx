import React from 'react'

const LogicalOr = () => {
    let users=[
        {id:1,name:"suesh",image:"https://img.magnific.com/premium-photo/3d-avatar-cartoon-character_113255-91373.jpg?semt=ais_hybrid&w=740&q=80"},
        {id:2,name:"Priya",image:null},
        {id:3,name:"Pavan",image:"https://img.magnific.com/premium-photo/3d-cartoon-avatar-man-minimal-3d-character-avatar-profile_652053-2078.jpg?semt=ais_hybrid&w=740&q=80"}
    ]
  return (
    <>
        <center><h1>Users</h1></center>
        {users.map((X)=>{
            return <div>
                <h1>ID: {X.id}</h1>
                <h2>Name: {X.name}</h2>
                <img src={X.image || "https://thumbs.dreamstime.com/b/default-avatar-profile-icon-vector-social-media-user-portrait-176256935.jpg"} height={"200px"} width={"200px"} alt="" />
            </div>
        })}
    </>
  )
}

export default LogicalOr
