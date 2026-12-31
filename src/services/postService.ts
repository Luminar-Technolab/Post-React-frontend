import type { LikePostResponse, LikePostVariables, PostsData,  PostsQueryVariables,  PostsVariables } from "../types/post.type";
import client from "../apollo";
import { GET_POSTS } from "../graphql/queries";
import {LIKE_POST} from '../graphql/mutations';

export const postService = {
    //Get all Posts
    getPosts: async ({
        page,
        limit,
        status
    }:PostsVariables)=>{
        const where = status ?
        {
            status:{
                        equals:status
                    }
        }
        :
        undefined
     const response = await client.query<PostsData,PostsQueryVariables>({
        query:GET_POSTS,
        variables:{
            page,
            limit,
            where
        },
        fetchPolicy:'network-only'
     })
     return response.data!.Posts
    },
    //update post like count
    likePost: async (
        id:string,
        likeCount:number
    )=>{
        const response = await client.mutate<LikePostResponse,LikePostVariables>({
            mutation:LIKE_POST,
            variables:{
                id,
                likeCount
            },
            fetchPolicy:'network-only'
        })
        return response.data!.updatePost
    }
}