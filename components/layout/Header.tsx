import Container from './Container';
import Nav from './Nav';
import SubNav from './SubNav';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-white/95 backdrop-blur-sm">
      <Container className="py-4">
        <Nav />
      </Container>
      <SubNav />
    </header>
  );
}
