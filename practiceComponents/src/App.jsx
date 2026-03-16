import React from 'react'
import Card from './components/card'

const App = () => {
  return (
    <div className='parent'>
     <Card user="Proxy" age="18" img="https://plus.unsplash.com/premium_photo-1703341025027-f048f07ba0a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxjb2xsZWN0aW9uLXBhZ2V8MXx2M0hUenFMQ1pSWXx8ZW58MHx8fHx8"/>
    <Card user="Alpha" age="10" img="https://images.unsplash.com/photo-1770954179401-c069cf539be2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxOHx8fGVufDB8fHx8fA%3D%3D"/>
    <Card user="Yellow Flash" age="28" img="https://images.unsplash.com/photo-1769097137026-c482044ca0fb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0MHx8fGVufDB8fHx8fA%3D%3D"/>
    </div>
  )
}

export default App
