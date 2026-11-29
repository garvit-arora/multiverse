import { useEffect } from "react";

export function DocsRedirect() {
  const docsUrl = import.meta.env.VITE_DOCS_URL || (import.meta.env.DEV ? "http://localhost:3000" : "https://github.com/garvit-arora/multiverse/tree/main/docs");
  useEffect(() => {
    window.location.replace(docsUrl);
  }, [docsUrl]);

  return <main className="grid min-h-screen place-items-center bg-black p-6 text-white">
    <p>Opening the Multiverse docs… <a className="underline" href={docsUrl}>Continue</a></p>
  </main>;
}
