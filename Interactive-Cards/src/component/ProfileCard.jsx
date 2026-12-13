
import { useState } from 'react';
import { FaThumbsUp, FaThumbsDown } from 'react-icons/fa';

function ProfileCard({ name, job, photo }) {
  const [reaction, setReaction] = useState(null);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);

  function addComment() {
    if (!comment.trim()) return;

    setComments([...comments, comment.trim()]);
    setComment('');
  }

  return (
    <div className="profile-card">
      <img src={photo} className="profile-img" alt={name} />

      <h3>{name}</h3>
      <p className="job">{job}</p>

      <div className="reaction-buttons">
        <button
          onClick={() =>
            setReaction(reaction === 'like' ? null : 'like')
          }
        >
          <FaThumbsUp
            size={26}
            color={reaction === 'like' ? '#16a34a' : 'gray'}
          />
          <span>{reaction === 'like' ? 1 : 0}</span>
          J'aime
        </button>

        <button
          onClick={() =>
            setReaction(reaction === 'dislike' ? null : 'dislike')
          }
        >
          <FaThumbsDown
            size={26}
            color={reaction === 'dislike' ? '#dc2626' : 'gray'}
          />
          <span>{reaction === 'dislike' ? 1 : 0}</span>
          Je n'aime pas
        </button>
      </div>

      <textarea
        placeholder="Votre commentaire..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button className="comment-button" onClick={addComment}>
        Commenter
      </button>

      <div className="comments">
        {comments.map((text, index) => (
          <div className="comment" key={index}>
            <strong>Vous</strong>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProfileCard;
