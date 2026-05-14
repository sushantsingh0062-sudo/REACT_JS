import React from 'react'

const card = (props) => {

    

  return (
    <div>
      <div className="card">
        <img src={props.img} alt="" />
        <h1> {props.user} {props.age}</h1>
        <p> Hlo baccha party kasa ho aap sab </p>
        <button>view profile  </button>
        </div>
    </div>
  )
}

export default card
