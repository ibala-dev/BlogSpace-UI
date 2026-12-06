import { useParams } from 'react-router-dom';

function PostForm() {
  const { id } = useParams<{ id: string }>();

  const isEditing = Boolean(id);

  return (
    <div>
      <h1>{isEditing ? 'Edit Post' : 'Create Post'}</h1>
    </div>
  );
}

export default PostForm;