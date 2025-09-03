import React from 'react'

export default function Student({ std }) {
    return (
        <div>
            <h3>5. Student Marks Component...</h3>

            {
                std.map((s) => (
                    <div key={s.rollno}>
                        <p>Name: {s.name}</p>
                        <p>Marks: {s.marks}</p>
                        <p>Roll No: {s.rollno}</p>
                      
                        <p >Grade: {s.marks >= 40 ? 'Pass' : 'Fail'}</p>
                        <hr />
                    </div>
                ))
            }
//================================================================================================
        </div>
    )
}
