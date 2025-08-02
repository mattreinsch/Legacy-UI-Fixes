import React from 'react';

const Comment = ({ comment }) => (
  <div dangerouslySetInnerHTML={{ __html: comment.text }} />
);

export default Comment;
