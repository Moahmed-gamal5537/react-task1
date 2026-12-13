
import type { Posts } from '../types/PostsType';


const PostCard = ({title , body , tags}:Posts) => {
  return (
     <div className=' bg-gray-200 p-4 rounded-2xl border border-gray-100 shadow-sm'>
        <h1 className="font-bold text-xl ">{title} </h1>
        <p className="text-gray-400">{body}</p>
        <div className="tags flex gap-1.5 mt-4 items-center">
            {tags.map((tag ,index)=><span key={index} className="bg-sky-100 border border-sky-500 rounded-full px-4 py-1">{tag}</span>
)}
        </div>
     </div>
  )
}

export default PostCard 