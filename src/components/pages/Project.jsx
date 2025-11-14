import React from 'react'
import './Project.css';
import project_img from '../../components/pages/proj1.jpg';

const Project = () => {
  return (
    <div className='project'>
        <div className='project-content'>    
            <div className='project-left'>
                <img src={project_img} alt="" />
                <div className='project-button'>
                    <a href="https://github.com/Ajaykumar6102/Gym_Management.git" target='blank'>Source code</a>
                
                    <a href="https://steady-basbousa-187c78.netlify.app" target='blank'>Output</a>
                
                </div>
            </div>
            <div className='project-right'>
                <h1>Fitness Management System</h1>
                <h3>Description</h3>
                <p>Designed and developed a business management system for users to browse and select fitness packages</p>
                <h1>Tools</h1>
                <ol>
                    <li>React JS</li>
                    <li>Mongo DB</li>
                    <li>Express JS</li>
                    <li>Node JS</li>
                </ol>
            </div>
        </div>
        
    </div>
  )
}

export default Project