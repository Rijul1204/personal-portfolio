export default function NotFound() {
  return (
    <>
      <div className="ground" />
      <main className="article">
        <h1>This page does not exist</h1>
        <p>Maybe it moved when the site was built new.</p>
        <p className="buttons"><a href="/">Go to the start</a></p>
      </main>
    </>
  );
}
