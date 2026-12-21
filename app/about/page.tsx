export const metadata = { title: "Mega Glass LLC", robots: { index: false } };

export default function AboutRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/" />
      <p style={{ padding: 24 }}>
        This page has moved. <a href="/">Go to the home page</a>.
      </p>
    </>
  );
}
