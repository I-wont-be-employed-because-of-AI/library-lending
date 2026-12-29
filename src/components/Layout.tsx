import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import LoadingSpinner from './LoadingSpinner';

export default function Layout() {

  const skipToContent = () => {
    document.getElementById('main-content')?.focus();
  };

  return (
    <>
      <button type="button" className="skip-link" onClick={skipToContent}>
        Skip to main content
      </button>
      <Navbar />
      <p className="notice-bar" role="note">
        Demo app: changes you make (add, edit, delete) are only kept until you refresh the page.
      </p>
      <main id="main-content" tabIndex={-1} className="container">
        <Suspense fallback={<LoadingSpinner message="Loading page…" />}>
          <Outlet />
        </Suspense>
      </main>
      <footer className="site-footer">
        <p>Library Book Lending : ACSD coursework project</p>
      </footer>
    </>
  );
}