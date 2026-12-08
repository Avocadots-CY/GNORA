// GNORA feed scope: exclude only the three legacy demo posts, so new dashboard posts/categories work normally.
// Canonical contracts: templates/blog/rest/posts.ts and posts-core.ts (id $ne, categoryIds $hasSome, cursor paging).
import { wixRequest } from './client.js';
import { imgSrc } from './media.js';
import { fetchPosts } from './posts.js';
import { fetchAuthorsByIds } from './authors.js';
import { CARD_FIELDSETS, feedQuery, toSummary, withAuthors } from './posts-core.js';
export const GNORA_LEGACY_POST_IDS=['0d2f4534-d0e1-4d6c-8c87-035ffadcb150','4c2dff08-a94d-4d7d-89e2-296a9620b99b','31fb55de-3679-469a-a447-fcefdcd05003','38ad7502-b86e-45c5-8bef-e0f3f44d0add','d348200f-24b0-402e-8991-f96b772341a3','c55b9572-2218-4885-b036-7b501eeb4221','db1a1542-60db-41be-b6f9-9ef160bac1b4'];
export async function fetchApprovedPosts(options={}){
 if(options.cursor)return fetchPosts(options);
 const query=feedQuery(options),conditions=GNORA_LEGACY_POST_IDS.map(id=>({id:{$ne:id}}));
 if(query.filter&&Object.keys(query.filter).length)conditions.unshift(query.filter);
 query.filter={$and:conditions};
 const res=await wixRequest('/blog/v3/posts/query',{body:{fieldsets:CARD_FIELDSETS,query}});
 const summaries=(res.posts||[]).map(p=>toSummary(p,imgSrc)),authors=await fetchAuthorsByIds(summaries.map(p=>p.authorId));
 return {posts:withAuthors(summaries,authors),nextCursor:res.pagingMetadata?.hasNext?(res.pagingMetadata.cursors?.next||null):null};
}
