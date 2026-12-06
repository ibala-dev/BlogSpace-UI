import { useParams } from 'react-router-dom';

function PostDetail() {
  const { id } = useParams<{ id: string }>();

  return <h1>Post ID: {id}</h1>;
}

export default PostDetail;