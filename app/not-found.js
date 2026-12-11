export const metadata = { title: 'Page not found | Pranasanti' };

export default function NotFound() {
  return (
    <main className="notfound">
      <div>
        <span className="logo__mark notfound__mark" aria-hidden="true" />
        <h1>This path leads nowhere</h1>
        <p>The page you were looking for has moved. Everything Pranasanti offers now lives on one page.</p>
        <a className="btn btn--dawn" href="/">Back to Pranasanti</a>
      </div>
    </main>
  );
}
