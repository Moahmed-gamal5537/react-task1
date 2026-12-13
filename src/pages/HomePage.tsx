
import PostCard  from '../components/PostsCard'
import type { Posts } from '../types/PostsType';

  const HomePage = () => {

  const dataPosts: Posts[] = [
    {
      id: 1,
      title: "His mother had always taught him",
      body: "His mother had always taught him not to ever think of himself as better than others.",
      tags: ["history", "american", "crime"]
    },
    {
      id: 2,
      title: "He was an expert but not in a discipline",
      body: "He was an expert but not in a discipline that anyone could fully appreciate.",
      tags: ["french", "fiction", "english"]
    },
    {
      id: 3,
      title: "Dave watched as the forest burned up on the hill.",
      body: "Dave watched as the forest burned up on the hill.",
      tags: ["magical", "history", "french"]
    },
    {
      id: 4,
      title: "Dave watched as the forest burned up on the hill.",
      body: "Dave watched as the forest burned up on the hill.",
      tags: ["magical", "history", "french"]
    },
    {
      id: 5,
      title: "Dave watched as the forest burned up on the hill.",
      body: "Dave watched as the forest burned up on the hill.",
      tags: ["magical", "history", "french"]
    },
    {
      id: 6,
      title: "Dave watched as the forest burned up on the hill.",
      body: "Dave watched as the forest burned up on the hill.",
      tags: ["magical", "history", "french"]
    },
  ];

  return (
    <section className='py-20 '>
        <div className='mx-auto  container grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 lg:gap-4 md:gap-3 gap-2'>
            {dataPosts.map((post)=><PostCard  title={post.title} body={post.body} tags={post.tags}/>)}
            
        </div>
    </section>
  );
};

export default HomePage;