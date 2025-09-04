import React from 'react'
import { Navigate } from 'react-router-dom'

const Privetpag = ({children}) => {
    const token =localStorage.getItem("token")

console.log()
    if(!token){
        return<Navigate to="/Login"/>

    }
     return children;
}

export default Privetpag