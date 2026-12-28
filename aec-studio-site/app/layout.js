import './globals.css';
import Shell from './components/Shell';
export const metadata={title:{default:'AEC Technical Studio | Tile & Stone Documentation',template:'%s | AEC Technical Studio'},description:'Specialist tile and stone shop drawings, technical detailing and coordinated project documentation.'};
export default function RootLayout({children}){return <html lang="en"><body><Shell>{children}</Shell></body></html>}
