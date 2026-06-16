import React from 'react'
import {Bookmark} from 'lucide-react'

const App = () => {
  return (
    <div className='parent'>
      <div className='card'>
        <div className="top">
          <img src="https://westernkarate.com/wp-content/uploads/2015/05/Amazon_logo2.png" alt="" />
          <button>Save<Bookmark /> </button>
        </div>
        <div className="center">
          <h3>Amazon<span>5 days ago</span></h3>
          <h2>Senior UI/UX Designer</h2>
          <div>
            <h4>Part time</h4>
            <h4>Higher level</h4>
          </div>


        </div>
        <div className="bottom">
            <div>
              <h3>$120/hr</h3>
              <p>Mumbai,India</p>
            </div>
            <button>Apply Now</button>
        </div>
      </div>
      
    </div>
  )
}

export default App
