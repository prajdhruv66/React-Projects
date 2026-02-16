
/* const router= createBrowserRouter([
  {
    path: '/',
    element: <Layout/>,
    children:[
      {
        path:'',
        element:<Home/>
      },
      {
        path:'about',
        element:<About/>
      },
      {
        path:'contact',
        element:<Contact/>
      }
    ]
  }
])
*/

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { 
  createBrowserRouter, 
  createRoutesFromElements, 
  RouterProvider, 
  Route
} from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Contact from './components/Contact/Contact.jsx'
import Github,{githubInfoLoader} from './components/Github/Github.jsx'
import User from './components/User/User.jsx'

/**
 * 1. THE ROUTER DEFINITION
 * createBrowserRouter is the main function that enables all the new v6.4 features.
 * createRoutesFromElements allows us to write our routes in a JSX-like structure 
 * instead of a plain JavaScript object.
 */
const router = createBrowserRouter(
  createRoutesFromElements(
    /* PARENT ROUTE: '/'
       The Layout component acts as a wrapper. It usually contains your 
       Header and Footer. The <Outlet /> inside Layout is where the 
       child components (Home, About, etc.) will be injected.
    */
    <Route path='/' element={<Layout />}>
      
      {/* CHILD ROUTES (Nesting):
         - path='' means this is the "Index" route. It shows up by default at '/' 
         - path='about' matches 'yoursite.com/about'
         - path='contact' matches 'yoursite.com/contact'
      */}
      <Route path='' element={<Home />} />
      <Route path='about' element={<About />} />
      <Route path='contact' element={<Contact />} />
      <Route
      loader={githubInfoLoader}
      path='github' 
      element={<Github/>}
      />
      <Route path='user/:userid' element= {<User/>}/>
    </Route>
  )
)

/**
 * 2. THE PROVIDER
 * Instead of wrapping <App />, we use <RouterProvider>.
 * This passes our 'router' configuration into the React component tree.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* This component manages the current URL and renders the correct Route */}
    <RouterProvider router={router} />
  </StrictMode>,
)

