import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/NavBar';
import Home from './pages/Home';
import Login from './pages/Login';
import PostForm from './pages/PostForm';
import PostDetail from './pages/PostDetail';
import Register from './pages/Register';
function App() {
  return (
    <>
      <Navbar />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
          <Route
            path="/posts/new"
            element={
              <ProtectedRoute>
                <PostForm />
              </ProtectedRoute>
            }
          />

          <Route path="/posts/:id" element={<PostDetail />} />

          <Route
            path="/posts/:id/edit"
            element={
              <ProtectedRoute>
                <PostForm />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </>
  );
}

export default App;