
import { useState } from 'react';
import { FaThumbsUp, FaThumbsDown } from 'react-icons/fa';
import photo2 from '../assets/img116.jpg';

function Card2() {
  const [like, setLike] = useState(false);
const [dislike, setDislike] = useState(false);
const [likeCount, setLikeCount] = useState(0);
const [dislikeCount, setDislikeCount] = useState(0);

  const handleLike = () => {
  setLike(!like);
  setLikeCount(prev => prev + 1);
  setDislike(false);
};

const handleDislike = () => {
  setDislike(!dislike);
  setDislikeCount(prev => prev + 1);
  setLike(false);
};

  return (
    <div className="profile-card">
      <img
        src={photo2}
        className="profile-img"
        alt="Malak"
      />

      <h3>Malak Bouhaddane</h3>
      <p>Software engineer</p>

      <p>Count: {like ? 1 : 0}</p>
      <p>Discount: {dislike ? 1 : 0}</p>

      <div className="reaction-buttons">
        <button onClick={handleLike}>
          <FaThumbsUp
            size={30}
            color={like ? 'blue' : 'gray'}
          />
        </button>

        <button onClick={handleDislike}>
          <FaThumbsDown
            size={30}
            color={dislike ? 'red' : 'gray'}
          />
        </button>
      </div>
    </div>
  );
}

export default Card2;
