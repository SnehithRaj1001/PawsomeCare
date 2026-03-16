import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Dashboard from './pages/Dashboard'
import PetProfile from './pages/PetProfile'
import Booking from './pages/Booking'
import Visits from './pages/Visits'
import Boarding from './pages/Boarding'
import Sitting from './pages/Sitting'
import Walking from './pages/Walking'
import ExternalServices from './pages/ExternalServices'

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/petprofile" element={<PetProfile />} />
                <Route path="/booking" element={<Booking />} />
                <Route path="/visits" element={<Visits />} />
                <Route path="/boarding" element={<Boarding />} />
                <Route path="/sitting" element={<Sitting />} />
                <Route path="/walking" element={<Walking />} />
                <Route path="/eservices" element={<ExternalServices />} />
            </Routes>
        </Router>
    )
}

export default App
