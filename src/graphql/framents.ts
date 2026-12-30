import { gql } from "@apollo/client";

export const POST_SUMMARY_FEILDS = gql`
fragment PostSummaryFiels on Post {
  id
  title
  status
  likeCount
}
`