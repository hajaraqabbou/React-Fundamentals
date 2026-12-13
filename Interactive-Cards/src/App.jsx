
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import ProfileCard from './component/ProfileCard.jsx';

import photo1 from './assets/img114.jpg';
import photo2 from './assets/img116.jpg';

function App() {
  return (
    <div className="profiles-page">
      <h1>Interactive Profiles</h1>
      <p>Explore, react and share your thoughts.</p>

      <div className="profiles-grid">
        <ProfileCard
          name="Hajar Aqabbou"
          job="Software engineer"
          photo={photo1}
        />

        <ProfileCard
          name="Alex Morgan"
          job="Software engineer"
          photo={photo2}
        />
      </div>
    </div>
  );
}

export default App;
