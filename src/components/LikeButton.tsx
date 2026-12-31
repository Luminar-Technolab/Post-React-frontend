import { useState } from "react"
import { postService } from "../services/postService"

interface LikeButtonProps {
  id:string
  likeCount:number
}

function LikeButton({id,likeCount}:LikeButtonProps) {
  const [count,setCount] = useState(likeCount)
  const [loading,setLoading] = useState(false)
  const [error,setError] = useState('')

  const handleLike = async ()=>{

    const previouseCount = count
    const newCount = count + 1
    try{
      setLoading(true)
      setError('')
      //optimisitic UI
      setCount(newCount)
      //api throught service
      const result = await postService.likePost(
        id,
        newCount
      )
      //Actual server response
      setCount(result.likeCount)
    }catch{
      //rollback
      setCount(previouseCount)
      setError("Failed to update like")
    }finally{
      setLoading(false)
    }
  }

  return (
    <div>
        <button disabled={loading} onClick={handleLike} className="btn"> Like ({count}) </button>
        {
          error &&
          <p className="text-danger">
            {error}
          </p>
        }
    </div>
  )
}

export default LikeButton