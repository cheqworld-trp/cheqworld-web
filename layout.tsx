export const metadata = { title: 'CheqWorld' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{fontFamily:'Arial', margin:0}}>
        <div style={{padding:16, borderBottom:'1px solid #ddd'}}>
          <strong>CheqWorld</strong> — MVP v0.1 (Investor Demo)
        </div>
        <div style={{padding:16}}>{children}</div>
      </body>
    </html>
  );
}
