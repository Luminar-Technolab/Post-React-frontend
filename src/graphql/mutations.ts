import { gql, type TypedDocumentNode } from "@apollo/client";
import type { LikePostResponse, LikePostVariables } from "../types/post.type";

export const LIKE_POST:TypedDocumentNode<LikePostResponse,LikePostVariables>=gql`
    mutation LikePost($id:String!,$likeCount:Float!){
  	updatePost(id:$id,data:{likeCount:$likeCount}){
    id
    title
    likeCount
  }
}
`