import { useState } from "react"
import LikeButton from "./LikeButton"
import type {  PostFilter } from "../types/post.type";
import { postService } from "../services/postService";
import { useQuery } from "@tanstack/react-query";

function PostList() {

    const [page,setPage] = useState(1)
    const [status,setStatus] = useState<PostFilter>('all')
    
   const {data,isLoading,isFetching,error} = useQuery({
    queryKey:['posts',page,status],
    queryFn:()=>postService.getPosts({
        page,
        limit:5,
        status:
        status==='all' ?
        undefined
        : status
    })
   })

    if (isLoading) return <p>Loding Posts...</p>
    if(error) return <p>Failed to fetch posts. </p>
   const posts = data?.docs ?? []

  return (
    <div className="container my-5">
        <div className="d-flex justify-content-between">
            <h2>Posts Management</h2>
            <select value={status} onChange={e=>{
                setStatus(e.target.value as PostFilter)
                setPage(1)
                }} className="form-control w-25">
                <option value="all">All Posts</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
            </select>
        </div>
        {
            isFetching && <p>Refreshing...</p>
        }
        <p>Total Posts : {data?.totalDocs ?? 0} </p>
        {
            posts.length===0 && (
            <p>No Posts found.</p>
        )}
       {
        posts.map((post)=>(
            <div key={post.id} className="card m-2 p-5 w-50 rounded">
                    <h3>{post.title}</h3>
                    <p>Status : {post.status} </p>
                    <LikeButton id={post.id} likeCount={post.likeCount} />
            </div> 
        ))
       }
        {/* pagination */}
        <div className="d-flex justify-content-center mt-5 align-items-center">
            <button disabled={page=== 1} onClick={()=>setPage(p=>p-1)} className="btn">Previous</button>
            <span className="mx-3">Page {page} of {data?.totalPages ?? 1}</span>
            <button disabled={page >= (data?.totalPages ?? 1)}  onClick={()=>setPage(p=>p+1)} className="btn">Next</button>
        </div>
    </div>
  )
}

export default PostList