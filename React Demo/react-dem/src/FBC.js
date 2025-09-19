import React, { useState } from 'react'

export default function FBC(props) {
    let [State, changestate]=useState();
  return (
    <div>
      <p> I'm Function based component!{props.topic}</p>
    </div>
  )
}
