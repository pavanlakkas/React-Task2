import React from 'react'

function Post({post}) {
  return (
    <div>
        <h3>4. Blog Post Component...</h3>
    {post.map((p) => 
      <>
        <p>Title: {p.title}</p>
        <p>Author : {p.Author}</p>
        <p>Contenet: {p.Content}</p>
        <hr />
      </>
    )}
//======================================================================================
    </div>
  )
}


export default Post