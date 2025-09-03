import React from 'react'

export default function Employee({emp}) {
  return (
    <div>
        <h3>6. Employee Salary Component...</h3>
        {
            emp.map((e)=>(
            <div >
                <p>Name: {e.name}</p>
                <p>Department: {e.department}</p>
                <p>Salary: ₹{e.salary}</p>
                <hr />
            </div>) )       
        }
//===============================================================================================================      
    </div>
  )
}
