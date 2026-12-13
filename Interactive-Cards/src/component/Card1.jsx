
import { useState } from 'react';
import { FaThumbsUp, FaThumbsDown } from 'react-icons/fa';
import photo1 from '../assets/img114.jpg';

function Card1() {
  const [like, setLike] = useState(false);
  const [dislike, setDislike] = useState(false);

  const handleLike = () => {
    setLike(!like);
    setDislike(false);
  };

  const handleDislike = () => {
    setDislike(!dislike);
    setLike(false);
  };

  return (
    <div className="profile-card">
      <img src={photo1} className="profile-img" alt="Hajar" />

      <h3>Hajar Aqabbou</h3>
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

export default Card1;
