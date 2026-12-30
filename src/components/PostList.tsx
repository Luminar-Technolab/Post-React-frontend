import { useState } from "react"
import LikeButton from "./LikeButton"
import { useQuery } from "@apollo/client/react"
import { GET_POSTS } from "../graphql/queries";

type PostStatus = 'published' | 'draft'

interface Post {
    id:string
    title:string
    status:PostStatus
    likeCount:number
}

interface PostsData{
    Posts : {
        docs:Post[]
        totalDocs:number
        totalPages:number
        page:number
        hasNextPage:boolean
        hasPrevPage:boolean
    }
}

interface PostsVariables {
    page:number
    limit:number
}

function PostList() {
    const [page,setPage] = useState(1)
    const [status,setStatus] = useState<PostStatus>('published')
    const {data,loading,error} = useQuery<PostsData,PostsVariables>(
        GET_POSTS,{
            variables:{
                page,
                limit:5,
                where:{
                    status:{
                        equals:status
                    }
                }
            }
        }
    )

    if (loading) return <p>Loding Posts...</p>
    if(error) return <p>Graphql Error: {error.message} </p>
    const posts = data?.Posts?.docs ?? []

  return (
    <div className="container my-5">
        <div className="d-flex justify-content-between">
            <h2>Posts Management</h2>
            <select value={status} onChange={e=>setStatus(e.target.value as PostStatus)} className="form-control w-25">
                <option value="published">Published</option>
                <option value="draft">Draft</option>
            </select>
        </div>
        {
            posts.length===0 && (
            <p>No Posts found.</p>
        )}
       {
        posts.map(post=>(
            <div key={post.id} className="card m-2 p-5 w-50 rounded">
                    <h3>{post.title}</h3>
                    <p>Status : {post.status} </p>
                    <LikeButton id={post.id} likeCount={post.likeCount} />
            </div> 
        ))
       }
        {/* pagination */}
        <div className="d-flex justify-content-center mt-5 align-items-center">
            <button className="btn">Previous</button>
            <span className="mx-3"> {data?.Posts?.page} of {data?.Posts?.totalPages}</span>
            <button className="btn">Next</button>
        </div>
    </div>
  )
}

export default PostList