const express = require('express');
const router = express.Router();
router.get('/', (req,res)=>{ res.render('home',{ title:'Home', active:'home', judah:{
  name:'Judah Odoom', tagline:'IT & Network Security Student • Ontario Tech University',
  email:'judah.odoom@ontariotechu.net', github:'https://github.com/LabubuMan',
  linkedin:'https://www.linkedin.com/in/your-link-here/'
}});});
router.get('/about', (req,res)=>{ res.render('about',{ title:'About', active:'about', judah:{
  name:'Judah Odoom', bio1:'I am a student at Ontario Tech University studying IT and Network Security.',
  bio2:'I am 18 years old and in my second year of study.'
}});});
// Projects
router.get('/projects', (req, res) => {
  res.render('projects', {
    title: 'Projects',
    active: 'projects',
    projects: [
      {
        name: "Personal Portfolio Website (Assignment 1)",
        desc: "A responsive HTML and CSS portfolio website featuring a home page, about section with video, projects list, and a validated contact form. Includes gradients, color scheme, and multiple viewports.",
        url: "https://github.com/LabubuMan/Assignment01"
      }
    ]
  });
});
router.get('/contact', (req,res)=>{ res.render('contact',{ title:'Contact', active:'contact', contact:{
  email:'judah.odoom@ontariotechu.net', phone:'(647) 890 3643'
}});});
module.exports = router;