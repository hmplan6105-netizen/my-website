import { Route, Routes } from 'react-router-dom'
import BackToTop from './components/BackToTop'
import Footer from './components/Footer'
import Header from './components/Header'
import ScrollToTopOnNavigate from './components/ScrollToTopOnNavigate'
import Chocolate from './pages/Chocolate'
import Bakery from './pages/Bakery'
import Coffee from './pages/Coffee'
import Contact from './pages/Contact'
import Franchise from './pages/Franchise'
import Home from './pages/Home'
import Locations from './pages/Locations'
import NotFound from './pages/NotFound'
import OurStory from './pages/OurStory'

/**
 * 应用路由与整体布局。
 * 全站为前台展示型站点，不设置任何表单 / 后台 / 数据收集功能。
 */
export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <ScrollToTopOnNavigate />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/bakery" element={<Bakery />} />
          <Route path="/coffee" element={<Coffee />} />
          <Route path="/chocolate" element={<Chocolate />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/franchise" element={<Franchise />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
