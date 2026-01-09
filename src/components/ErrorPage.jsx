import React from 'react'
import { useRouteError } from 'react-router-dom'

const ErrorPage = () => {
    const errors =useRouteError()
    console.log(errors)
  return (
    <div>
        <h1>Oops! This is a wrong URL</h1>
        <h4>{errors.status}-{errors.statusText}</h4>
    </div>
  )
}

export default ErrorPage