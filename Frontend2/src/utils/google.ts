export const initGoogle = (callback: (token: string) => void) => {
  if (!window.google) {
    console.error("Google SDK not loaded yet");
    return;
  }

  window.google.accounts.id.initialize({
    client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
    callback: (res: any) => callback(res.credential),
  });

  window.google.accounts.id.renderButton(
    document.getElementById("googleBtn")!,
    {
      theme: "outline",
      size: "large",
    }
  );
};